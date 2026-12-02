import { bounds, integer, numberRow } from './engineTypes';
import type { Model, Operation, Trace, VisualRow } from './engineTypes';

export function moQueries(m: Model, op: Operation, trace: Trace) {
  const queries =
    op.kind === 'query' ? [[op.l, op.r]] : op.kind === 'batch' ? op.queries : undefined;
  if (!queries || queries.length < 1 || queries.length > 32)
    throw new Error('Enter 1–32 query pairs.');
  const width = Math.max(1, Math.floor(Math.sqrt(m.values.length)));
  const sorted = queries
    .map((q, id) => {
      const [l, r] = bounds(q[0], q[1], 0, m.upper);
      return { l, r, id, block: Math.floor(l / width) };
    })
    .sort((a, b) => a.block - b.block || a.r - b.r || a.id - b.id);
  const freq = new Map<number, number>();
  const answers: number[] = Array(queries.length);
  let left = 0,
    right = -1;
  const rows = (id = -1): VisualRow[] => {
    const row = numberRow('A', m.values);
    row.cells.forEach((c, i) => (c.state = i >= left && i <= right ? 'total' : 'out'));
    return [
      row,
      {
        label: 'Sorted queries',
        cells: sorted.map((q) => ({
          label: 'Q' + q.id,
          value: `[${q.l},${q.r}]`,
          state: q.id === id ? 'active' : undefined,
        })),
      },
      {
        label: 'Frequencies',
        cells: Array.from(freq, ([value, count]) => ({
          label: String(value),
          value: String(count),
        })),
      },
      {
        label: 'Answers',
        cells: queries.map((_, i) => ({
          label: 'Q' + i,
          value: answers[i] === undefined ? '—' : String(answers[i]),
        })),
      },
    ];
  };
  trace(
    'Order queries by left block, then right endpoint',
    'sort(queries, key=(L / B, R))',
    { width },
    undefined,
    rows(),
  );
  for (const q of sorted) {
    const move = (i: number, delta: number, code: string) => {
      const v = m.values[i],
        count = (freq.get(v) ?? 0) + delta;
      if (count === 0) freq.delete(v);
      else freq.set(v, count);
      trace(
        delta > 0 ? 'Expand the window' : 'Shrink the window',
        code,
        { curL: left, curR: right, index: i, value: v, frequency: count, distinct: freq.size },
        undefined,
        rows(q.id),
      );
    };
    while (left > q.l) {
      left--;
      move(left, 1, 'add(A[--curL])');
    }
    while (right < q.r) {
      right++;
      move(right, 1, 'add(A[++curR])');
    }
    while (left < q.l) {
      const i = left++;
      move(i, -1, 'remove(A[curL++])');
    }
    while (right > q.r) {
      const i = right--;
      move(i, -1, 'remove(A[curR--])');
    }
    answers[q.id] = freq.size;
    trace(
      'Save the distinct count in original query order',
      'answers[id] = distinct',
      { id: q.id, curL: left, curR: right, answer: freq.size },
      undefined,
      rows(q.id),
    );
  }
  return op.kind === 'query' ? answers[0] : answers;
}

function differenceRows(m: Model) {
  return [numberRow('Difference + sentinel', m.diff)];
}
function gridRows(m: Model): VisualRow[] {
  return [
    ...m.matrix.map((row, i) => numberRow('M[' + i + ']', row)),
    ...m.prefix.map((row, i) => numberRow('P[' + i + ']', row)),
  ];
}
export function buildDifference(m: Model, trace: Trace) {
  m.diff = m.values.map((v, i) => v - (i ? m.values[i - 1] : 0));
  m.diff.push(-m.values[m.upper]);
  trace(
    'Store adjacent differences and the end sentinel',
    'D[i] = A[i] - A[i-1]',
    { length: m.values.length },
    undefined,
    differenceRows(m),
  );
  const h = m.matrix.length,
    w = m.matrix[0].length;
  m.prefix = Array.from({ length: h + 1 }, () => Array<number>(w + 1).fill(0));
  for (let r = 1; r <= h; r++) {
    for (let c = 1; c <= w; c++)
      m.prefix[r][c] =
        m.matrix[r - 1][c - 1] + m.prefix[r - 1][c] + m.prefix[r][c - 1] - m.prefix[r - 1][c - 1];
    const rows = gridRows(m);
    rows[h + r].cells.forEach((cell) => (cell.state = 'active'));
    trace(
      'Build prefix sums across matrix row ' + (r - 1),
      'P[r][c] = M[r-1][c-1] + above + left - diagonal',
      { row: r - 1, columns: w },
      undefined,
      [...differenceRows(m), ...rows],
    );
  }
}
export function differenceOperation(m: Model, op: Operation, trace: Trace) {
  if (op.kind === 'rectangle') {
    const [top, bottom] = bounds(op.top, op.bottom, 0, m.matrix.length - 1);
    const [l, r] = bounds(op.l, op.r, 0, m.matrix[0].length - 1);
    const rows = gridRows(m);
    for (let i = top; i <= bottom; i++)
      for (let j = l; j <= r; j++) rows[i].cells[j].state = 'total';
    const p = m.prefix,
      h = m.matrix.length;
    let answer = 0;
    for (const [row, col, sign] of [
      [bottom + 1, r + 1, 1],
      [top, r + 1, -1],
      [bottom + 1, l, -1],
      [top, l, 1],
    ]) {
      const term = p[row][col];
      answer += sign * term;
      rows[h + row].cells[col].state = sign === 1 ? 'total' : 'partial';
      trace(
        sign === 1 ? 'Add the prefix rectangle' : 'Subtract the excess prefix rectangle',
        sign === 1 ? 'answer += P[row][col]' : 'answer -= P[row][col]',
        { row, col, term, sign, answer },
        undefined,
        rows,
      );
    }
    return answer;
  }
  if (op.kind === 'add') {
    const [l, r] = bounds(op.l, op.r, 0, m.upper),
      v = integer(op.value, -1e9, 1e9, 'Change');
    for (const [index, delta] of [
      [l, v],
      [r + 1, -v],
    ]) {
      m.diff[index] += delta;
      const rows = differenceRows(m);
      rows[0].cells[index].state = 'active';
      trace(
        index === l ? 'Start the range addition' : 'Cancel the addition after R',
        index === l ? 'D[L] += value' : 'D[R+1] -= value',
        { index, delta },
        undefined,
        rows,
      );
    }
    return;
  }
  if (op.kind !== 'reconstruct' && op.kind !== 'query')
    throw new Error('Select a difference or matrix operation.');
  const [l, r] = op.kind === 'query' ? bounds(op.l, op.r, 0, m.upper) : [0, m.upper];
  const result: number[] = [];
  let running = 0,
    answer = 0;
  for (let i = 0; i <= m.upper; i++) {
    running += m.diff[i];
    result.push(running);
    if (i >= l && i <= r) answer += running;
    const rows = [...differenceRows(m), numberRow('Reconstructed A', result)];
    rows[0].cells[i].state = 'active';
    rows[1].cells[i].state = 'total';
    trace(
      'Reconstruct index ' + i,
      'running += D[i]; A[i] = running',
      { i, running },
      undefined,
      rows,
    );
  }
  m.values = result;
  return op.kind === 'query' ? answer : result;
}
