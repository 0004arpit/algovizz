import { blockWidth, bounds, combine, integer, numberRow } from './engineTypes';
import type { Model, Operation, Trace, VisualRow } from './engineTypes';

function bitRows(m: Model, active = 0): VisualRow[] {
  const a = numberRow('A', m.values, 1);
  const bit = numberRow('BIT', m.bit.slice(1), 1);
  bit.cells.forEach((cell, j) => {
    const i = j + 1;
    cell.label = `${i} · [${i - (i & -i) + 1},${i}]`;
    if (i === active) cell.state = 'active';
    if (active && i >= active - (active & -active) + 1 && i <= active) a.cells[j].state = 'total';
  });
  const rows = [a, bit];
  if (active) {
    const binary = active.toString(2).split('');
    const lsb = binary.lastIndexOf('1');
    rows.push({
      label: 'Binary index',
      cells: binary.map((value, i) => ({
        value,
        label: '2^' + (binary.length - 1 - i),
        state: i === lsb ? 'active' : undefined,
      })),
    });
  }
  return rows;
}
export function buildBit(m: Model, trace: Trace) {
  m.bit = [0, ...m.values];
  for (let i = 1; i < m.bit.length; i++) {
    const parent = i + (i & -i);
    if (parent < m.bit.length) m.bit[parent] += m.bit[i];
    trace(
      'Pass the completed interval to its parent',
      'parent = i + lowbit(i); if parent <= n: BIT[parent] += BIT[i]',
      { i, parent, lowbit: i & -i },
      undefined,
      bitRows(m, i),
    );
  }
}
export function bitOperation(m: Model, op: Operation, trace: Trace) {
  const n = m.values.length;
  if (op.kind === 'add' || op.kind === 'set') {
    const index = integer(op.l, 1, n, 'Index');
    const v = integer(op.value, -1e9, 1e9, 'Value');
    const delta = op.kind === 'set' ? v - m.values[index - 1] : v;
    m.values[index - 1] += delta;
    for (let i = index; i <= n; i += i & -i) {
      m.bit[i] += delta;
      trace(
        'Add the change and jump to the next parent',
        'BIT[i] += delta; i += i & -i',
        { i, binary: i.toString(2), lowbit: i & -i, next: i + (i & -i), delta },
        undefined,
        bitRows(m, i),
      );
    }
    return;
  }
  const prefix = (index: number) => {
    let total = 0;
    for (let i = index; i > 0; i -= i & -i) {
      total += m.bit[i];
      trace(
        'Accumulate this interval and clear the lowest set bit',
        'sum += BIT[i]; i -= i & -i',
        { i, binary: i.toString(2), lowbit: i & -i, next: i - (i & -i), sum: total },
        undefined,
        bitRows(m, i),
      );
    }
    return total;
  };
  let answer: number;
  if (op.kind === 'prefix') answer = prefix(integer(op.r ?? op.l, 0, n, 'Prefix endpoint'));
  else if (op.kind === 'query') {
    const [l, r] = bounds(op.l, op.r, 1, n);
    answer = prefix(r) - prefix(l - 1);
  } else throw new Error('Select a Fenwick operation.');
  trace(
    'Prefix accumulation complete',
    op.kind === 'prefix' ? 'return prefix(r)' : 'return prefix(r) - prefix(l - 1)',
    { answer },
    undefined,
    bitRows(m),
  );
  return answer;
}

function sparseRows(m: Model): VisualRow[] {
  return [
    numberRow('A', m.values),
    ...m.table.map((row, k) => ({
      label: 'st[' + k + ']',
      cells: row.map((v, i) => ({ value: String(v), label: `[${i},${i + 2 ** k - 1}]` })),
    })),
  ];
}
export function buildSparse(m: Model, trace: Trace) {
  m.table = [m.values.map((v) => (m.mode === 'gcd' ? Math.abs(v) : v))];
  trace(
    'Initialize length-one intervals',
    'st[0][i] = A[i]',
    { length: 1 },
    undefined,
    sparseRows(m),
  );
  for (let k = 1; 2 ** k <= m.values.length; k++) {
    m.table[k] = [];
    const half = 2 ** (k - 1);
    for (let i = 0; i + 2 ** k <= m.values.length; i++) {
      m.table[k][i] = combine(m.table[k - 1][i], m.table[k - 1][i + half], m.mode);
      const rows = sparseRows(m);
      rows[k].cells[i].state = 'total';
      rows[k].cells[i + half].state = 'total';
      rows[k + 1].cells[i].state = 'active';
      trace(
        'Combine two adjacent half-width blocks',
        'st[k][i] = op(st[k-1][i], st[k-1][i+half])',
        { k, i, half, length: 2 ** k },
        undefined,
        rows,
      );
    }
  }
}
export function sparseQuery(m: Model, op: Operation, trace: Trace) {
  if (op.kind !== 'query') throw new Error('Rebuild the sparse table to change its values.');
  const [l, r] = bounds(op.l, op.r, 0, m.upper);
  const k = Math.floor(Math.log2(r - l + 1));
  const width = 2 ** k,
    second = r - width + 1;
  const rows = sparseRows(m);
  rows[k + 1].cells[l].state = 'active';
  rows[k + 1].cells[second].state = 'total';
  for (const [label, start] of [
    ['Left block', l],
    ['Right block', second],
  ] as const) {
    const row = numberRow(label, m.values);
    row.cells.forEach(
      (cell, i) => (cell.state = i >= start && i < start + width ? 'total' : 'out'),
    );
    rows.push(row);
  }
  trace(
    'Select the two covering blocks',
    'k = floor(log2(r - l + 1))',
    { l, r, k, width },
    undefined,
    rows,
  );
  const answer = combine(m.table[k][l], m.table[k][second], m.mode);
  trace(
    'Combine their overlapping aggregates',
    'return op(st[k][l], st[k][r-width+1])',
    { first: `[${l},${l + width - 1}]`, second: `[${second},${r}]`, answer },
    undefined,
    rows,
  );
  return answer;
}

function blockRows(m: Model, block = -1, index = -1): VisualRow[] {
  const width = blockWidth(m);
  return m.blocks.map((sum, b) => {
    const start = b * width;
    const row = numberRow(
      `Block ${b} · Σ ${sum} · add ${m.blockTags[b]}`,
      m.values.slice(start, start + width).map((v) => v + m.blockTags[b]),
      start,
    );
    row.cells.forEach(
      (c, i) => (c.state = index === start + i ? 'active' : block === b ? 'total' : undefined),
    );
    return row;
  });
}
export function buildBlocks(m: Model, trace: Trace) {
  const width = blockWidth(m);
  for (let start = 0; start < m.values.length; start += width) {
    const b = m.blocks.length;
    m.blocks.push(m.values.slice(start, start + width).reduce((s, v) => s + v, 0));
    m.blockTags.push(0);
    trace(
      'Store the next block sum',
      'block[b] = sum(A[start:end])',
      { block: b, width },
      undefined,
      blockRows(m, b),
    );
  }
}
export function blockOperation(m: Model, op: Operation, trace: Trace) {
  const width = blockWidth(m),
    n = m.values.length;
  if (op.kind === 'set') {
    const i = integer(op.l, 0, n - 1, 'Index'),
      value = integer(op.value, -1e9, 1e9, 'Value');
    const b = Math.floor(i / width),
      delta = value - m.values[i] - m.blockTags[b];
    m.values[i] += delta;
    m.blocks[b] += delta;
    trace(
      'Adjust the cell and its block sum',
      'A[i] += delta; block[b] += delta',
      { i, delta, b },
      undefined,
      blockRows(m, -1, i),
    );
    return;
  }
  if (op.kind === 'blockAdd') {
    const b = integer(op.l, 0, m.blocks.length - 1, 'Block'),
      value = integer(op.value, -1e9, 1e9, 'Value');
    const length = Math.min(width, n - b * width);
    m.blockTags[b] += value;
    m.blocks[b] += length * value;
    trace(
      'Apply an addition to the whole block',
      'tag[b] += value; block[b] += length * value',
      { block: b, length, value },
      undefined,
      blockRows(m, b),
    );
    return;
  }
  if (op.kind !== 'query') throw new Error('Select a block operation.');
  const [l, r] = bounds(op.l, op.r, 0, n - 1);
  let i = l,
    answer = 0;
  while (i <= r) {
    const b = Math.floor(i / width),
      end = Math.min((b + 1) * width, n);
    if (i === b * width && end - 1 <= r) {
      answer += m.blocks[b];
      trace(
        'Jump over a complete block',
        'sum += block[b]; i = end',
        { i, block: b, answer },
        undefined,
        blockRows(m, b),
      );
      i = end;
    } else {
      answer += m.values[i] + m.blockTags[b];
      trace(
        i < Math.ceil(l / width) * width ? 'Scan the left tail' : 'Scan the right tail',
        'sum += A[i] + tag[b]; ++i',
        { i, block: b, answer },
        undefined,
        blockRows(m, -1, i),
      );
      i++;
    }
  }
  return answer;
}
