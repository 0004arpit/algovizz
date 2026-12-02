export type Mode = 'sum' | 'min' | 'max' | 'gcd';
export type State = 'partial' | 'total' | 'out' | 'new' | 'shared' | 'active';
export interface Cell {
  value: string;
  label?: string;
  state?: State;
}
export interface VisualRow {
  label: string;
  cells: Cell[];
}
export interface VisualNode {
  id: number;
  l: number;
  r: number;
  value: string;
  children: number[];
  tag?: string;
  state?: State;
  version?: string;
}
export interface Frame {
  title: string;
  code: string;
  vars: Record<string, number | string>;
  nodes: VisualNode[];
  rows: VisualRow[];
}
export interface TreeNode {
  id: number;
  l: number;
  r: number;
  value: number;
  left?: number;
  right?: number;
  sorted?: number[];
  assign?: number;
  add: number;
}
export interface Model {
  slug: string;
  mode: Mode;
  values: number[];
  matrix: number[][];
  upper: number;
  roots: number[];
  tree: TreeNode[];
  bit: number[];
  table: number[][];
  blocks: number[];
  blockTags: number[];
  diff: number[];
  prefix: number[][];
}
export interface Operation {
  kind:
    | 'query'
    | 'set'
    | 'add'
    | 'assign'
    | 'blockAdd'
    | 'prefix'
    | 'batch'
    | 'rectangle'
    | 'reconstruct';
  l?: number;
  r?: number;
  value?: number;
  version?: number;
  queries?: [number, number][];
  top?: number;
  bottom?: number;
}
export interface Run {
  model: Model;
  steps: Frame[];
  answer?: number | number[];
}
export type Trace = (
  title: string,
  code: string,
  vars?: Frame['vars'],
  states?: Map<number, State>,
  rows?: VisualRow[],
) => void;

export function integer(value: unknown, lower: number, upper: number, name: string): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < lower || value > upper)
    throw new Error(`${name} must be an integer from ${lower} to ${upper}.`);
  return value;
}
export function bounds(left: unknown, right: unknown, min: number, max: number): [number, number] {
  const l = integer(left, min, max, 'Left endpoint');
  const r = integer(right, min, max, 'Right endpoint');
  if (l > r) throw new Error('Left endpoint must be at most the right endpoint.');
  return [l, r];
}
export function numberRow(label: string, values: number[], offset = 0): VisualRow {
  return { label, cells: values.map((v, i) => ({ value: String(v), label: String(i + offset) })) };
}
export function combine(a: number, b: number, mode: Mode): number {
  if (mode === 'min') return Math.min(a, b);
  if (mode === 'max') return Math.max(a, b);
  if (mode === 'sum') return a + b;
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}
export function blockWidth(m: Model) {
  return Math.ceil(Math.sqrt(m.values.length));
}
export function makeTrace(m: Model, steps: Frame[]): Trace {
  return (title, code, vars = {}, states = new Map(), rows = []) => {
    const versions = new Map(m.roots.map((id, i) => [id, 'v' + i]));
    const nodes = m.tree.map(
      (node): VisualNode => ({
        id: node.id,
        l: node.l,
        r: node.r,
        value: node.sorted ? node.sorted.join(', ') : String(node.value),
        children: [node.left, node.right].filter((id): id is number => id !== undefined),
        state: states.get(node.id),
        tag:
          node.assign !== undefined
            ? 'set ' + node.assign
            : node.add
              ? 'add ' + node.add
              : undefined,
        version: m.slug === 'persistent-segment-tree' ? versions.get(node.id) : undefined,
      }),
    );
    steps.push({ title, code, vars: { ...vars }, nodes, rows: structuredClone(rows) });
  };
}
