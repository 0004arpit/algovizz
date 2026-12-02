import { bounds, combine, integer } from './engineTypes';
import type { Model, Operation, State, Trace, TreeNode } from './engineTypes';

function allocate(m: Model, l: number, r: number) {
  const node: TreeNode = { id: m.tree.length, l, r, value: 0, add: 0 };
  m.tree.push(node);
  return node;
}

function merged(a: number[], b: number[]) {
  const result: number[] = [];
  let i = 0,
    j = 0;
  while (i < a.length && j < b.length) result.push(a[i] <= b[j] ? a[i++] : b[j++]);
  return result.concat(a.slice(i), b.slice(j));
}

export function buildTree(m: Model, trace: Trace) {
  const root = allocate(m, 0, m.upper);
  m.roots.push(root.id);
  if (m.slug === 'dynamic-segment-tree') {
    trace(
      'Allocate the empty root',
      'root = Node(0, U)',
      { allocated: 1, domain: m.upper + 1 },
      new Map([[root.id, 'new']]),
    );
    return;
  }
  const build = (node: TreeNode) => {
    if (node.l === node.r) {
      node.value = m.values[node.l];
      if (m.slug === 'merge-sort-tree') node.sorted = [node.value];
      trace(
        'Store the leaf',
        'tree[v] = A[l]',
        { index: node.l, value: node.value },
        new Map([[node.id, 'new']]),
      );
      return;
    }
    const mid = Math.floor((node.l + node.r) / 2);
    const left = allocate(m, node.l, mid);
    node.left = left.id;
    build(left);
    const right = allocate(m, mid + 1, node.r);
    node.right = right.id;
    build(right);
    node.value = combine(left.value, right.value, m.mode);
    if (left.sorted && right.sorted) node.sorted = merged(left.sorted, right.sorted);
    trace(
      node.sorted ? 'Merge both sorted lists' : 'Combine the child aggregates',
      node.sorted ? 'tree[v] = merge(left, right)' : 'tree[v] = combine(left, right)',
      { left: left.value, right: right.value },
      new Map([
        [left.id, 'total'],
        [right.id, 'total'],
        [node.id, 'active'],
      ]),
    );
  };
  build(root);
}

function attachTag(node: TreeNode, kind: 'add' | 'assign', value: number) {
  const length = node.r - node.l + 1;
  if (kind === 'assign') {
    node.value = value * length;
    node.assign = node.l === node.r ? undefined : value;
    node.add = 0;
  } else {
    node.value += value * length;
    if (node.l !== node.r) {
      if (node.assign !== undefined) node.assign += value;
      else node.add += value;
    }
  }
}
function push(m: Model, node: TreeNode, trace: Trace) {
  if (node.assign === undefined && node.add === 0) return;
  const left = m.tree[node.left!],
    right = m.tree[node.right!];
  const assignment = node.assign !== undefined;
  const value = node.assign ?? node.add;
  for (const child of [left, right]) attachTag(child, assignment ? 'assign' : 'add', value);
  node.assign = undefined;
  node.add = 0;
  trace(
    'Push the pending tag to both children',
    'apply(left, tag); apply(right, tag); clear(tag)',
    { tag: assignment ? 'assign' : 'add', value },
    new Map([
      [node.id, 'partial'],
      [left.id, 'active'],
      [right.id, 'active'],
    ]),
  );
}

export function treeOperation(m: Model, op: Operation, trace: Trace): number | undefined {
  const persistent = m.slug === 'persistent-segment-tree';
  const dynamic = m.slug === 'dynamic-segment-tree';
  const lazy = m.slug === 'lazy-segment-tree';
  const merge = m.slug === 'merge-sort-tree';
  const version = integer(op.version ?? m.roots.length - 1, 0, m.roots.length - 1, 'Version');
  const root = m.tree[m.roots[version]];
  const marks = new Map<number, State>();
  const visit = (
    n: TreeNode,
    state: State,
    title: string,
    code: string,
    vars: Record<string, number | string> = {},
  ) => {
    marks.set(n.id, state);
    trace(title, code, { interval: `[${n.l}, ${n.r}]`, ...vars }, marks);
  };
  if (op.kind === 'query') {
    const [l, r] = bounds(op.l, op.r, 0, m.upper);
    const threshold = merge ? integer(op.value, -1e9, 1e9, 'Threshold') : 0;
    function query(n?: TreeNode): number | undefined {
      if (!n) return undefined;
      if (r < n.l || n.r < l) {
        visit(n, 'out', 'Outside the requested interval', 'if disjoint: return identity');
        return undefined;
      }
      if (l <= n.l && n.r <= r) {
        if (n.sorted) {
          let low = 0,
            high = n.sorted.length;
          while (low < high) {
            const mid = Math.floor((low + high) / 2);
            visit(
              n,
              'active',
              'Binary search inside the sorted node',
              'if sorted[mid] <= K: lo = mid + 1; else: hi = mid',
              { low, high, mid, candidate: n.sorted[mid], K: threshold },
            );
            if (n.sorted[mid] <= threshold) low = mid + 1;
            else high = mid;
          }
          visit(n, 'total', 'Count values at most K', 'return upper_bound(sorted, K)', {
            contribution: low,
          });
          return low;
        }
        visit(n, 'total', 'Take the whole interval', 'return tree[v]', { contribution: n.value });
        return n.value;
      }
      visit(n, 'partial', 'Split the partial overlap', 'return combine(query(left), query(right))');
      if (lazy) push(m, n, trace);
      const a = query(n.left === undefined ? undefined : m.tree[n.left]);
      const b = query(n.right === undefined ? undefined : m.tree[n.right]);
      return a === undefined ? b : b === undefined ? a : combine(a, b, m.mode);
    }
    const answer = query(root) ?? 0;
    trace('Range query complete', 'return answer', { l, r, answer }, marks);
    return answer;
  }
  if (merge) throw new Error('Rebuild the merge sort tree to change its values.');
  if (lazy && (op.kind === 'assign' || op.kind === 'add')) {
    const [l, r] = bounds(op.l, op.r, 0, m.upper);
    const value = integer(op.value, -1e9, 1e9, 'Update value');
    function update(n: TreeNode) {
      if (r < n.l || n.r < l) {
        visit(n, 'out', 'Leave the disjoint interval unchanged', 'if disjoint: return');
        return;
      }
      if (l <= n.l && n.r <= r) {
        attachTag(n, op.kind === 'add' ? 'add' : 'assign', value);
        visit(n, 'total', 'Apply to the whole interval', 'apply(v, tag)', { value, sum: n.value });
        return;
      }
      visit(
        n,
        'partial',
        'Descend into the overlapping children',
        'push(v); update(left); update(right)',
      );
      push(m, n, trace);
      const left = m.tree[n.left!],
        right = m.tree[n.right!];
      update(left);
      update(right);
      n.value = left.value + right.value;
      visit(n, 'active', 'Restore the interval sum', 'tree[v] = tree[left] + tree[right]', {
        sum: n.value,
      });
    }
    update(root);
    for (let i = l; i <= r; i++) m.values[i] = op.kind === 'assign' ? value : m.values[i] + value;
    return;
  }
  if (op.kind !== 'set') throw new Error('Select a supported tree operation.');
  const index = integer(op.l, 0, m.upper, 'Index');
  const value = integer(op.value, -1e9, 1e9, 'Value');
  const copy = (n: TreeNode) => {
    const next = { ...n, id: m.tree.length };
    m.tree.push(next);
    marks.set(next.id, 'new');
    return next;
  };
  const current = persistent ? copy(root) : root;
  if (persistent) {
    m.roots.push(current.id);
    trace(
      'Allocate a new version root',
      'root[new] = clone(root[base])',
      { base: version, version: m.roots.length - 1 },
      marks,
    );
  }
  const setPoint = (n: TreeNode) => {
    if (n.l === n.r) {
      n.value = value;
      visit(n, persistent ? 'new' : 'total', 'Assign the leaf', 'tree[v] = value', {
        index,
        value,
      });
      return;
    }
    if (lazy) push(m, n, trace);
    const mid = Math.floor((n.l + n.r) / 2);
    const side = index <= mid ? 'left' : 'right';
    const sibling = index <= mid ? n.right : n.left;
    const target = n[side];
    if (target === undefined) {
      const child = allocate(m, side === 'left' ? n.l : mid + 1, side === 'left' ? mid : n.r);
      n[side] = child.id;
      visit(child, 'new', 'Allocate the missing child', 'child = new Node(l, r)', {
        allocated: m.tree.length,
        domain: m.upper + 1,
      });
    } else if (persistent) {
      n[side] = copy(m.tree[target]).id;
      if (sibling !== undefined) marks.set(sibling, 'shared');
      trace(
        'Copy one child and reuse its sibling',
        'next.child = clone(old.child)',
        { index, shared: sibling ?? 'none' },
        marks,
      );
    } else {
      visit(n, 'partial', 'Follow the update path', 'descend toward index', { index, mid });
    }
    setPoint(m.tree[n[side]!]);
    const a = n.left === undefined ? 0 : m.tree[n.left].value;
    const b = n.right === undefined ? 0 : m.tree[n.right].value;
    n.value = combine(a, b, m.mode);
    visit(
      n,
      persistent ? 'new' : 'active',
      'Recompute the parent aggregate',
      'tree[v] = combine(left, right)',
      { aggregate: n.value },
    );
  };
  setPoint(current);
  if (persistent) {
    function collect(n: TreeNode) {
      if (n.l === n.r) m.values[n.l] = n.value;
      else {
        collect(m.tree[n.left!]);
        collect(m.tree[n.right!]);
      }
    }
    collect(current);
  } else if (!dynamic) m.values[index] = value;
  return;
}
