import { integer, makeTrace, numberRow } from './engineTypes';
import type { Frame, Mode, Model, Operation, Run } from './engineTypes';
import { buildTree, treeOperation } from './engineTrees';
import {
  buildBit,
  bitOperation,
  buildSparse,
  sparseQuery,
  buildBlocks,
  blockOperation,
} from './engineTables';
import { buildDifference, differenceOperation, moQueries } from './engineOffline';

export type {
  Cell,
  Frame,
  Mode,
  Model,
  Operation,
  Run,
  State,
  VisualNode,
  VisualRow,
} from './engineTypes';
export interface BuildOptions {
  mode?: Mode;
  upper?: number;
  matrix?: number[][];
}

const treeSlugs = new Set([
  'segment-tree',
  'lazy-segment-tree',
  'persistent-segment-tree',
  'dynamic-segment-tree',
  'merge-sort-tree',
]);
const defaultMatrix = [
  [2, 1, 4],
  [3, 5, 2],
  [1, 6, 3],
];

export function buildRange(slug: string, values: number[], options: BuildOptions = {}): Run {
  const dynamic = slug === 'dynamic-segment-tree';
  if (!dynamic) {
    integer(values.length, 1, 32, 'Array length');
    values.forEach((v) => integer(v, -1e9, 1e9, 'Array value'));
  }
  const matrix = options.matrix ?? defaultMatrix;
  if (slug === 'difference-array-2d-prefix') {
    integer(matrix.length, 1, 16, 'Matrix height');
    integer(matrix[0].length, 1, 16, 'Matrix width');
    for (const row of matrix) {
      if (row.length !== matrix[0].length) throw new Error('Matrix rows must have equal width.');
      row.forEach((v) => integer(v, -1e9, 1e9, 'Matrix value'));
    }
  }
  const mode = options.mode ?? (slug === 'sparse-table' ? 'min' : 'sum');
  const allowed =
    slug === 'segment-tree'
      ? ['sum', 'min', 'max']
      : slug === 'sparse-table'
        ? ['min', 'max', 'gcd']
        : ['sum'];
  if (!allowed.includes(mode))
    throw new Error('This structure supports ' + allowed.join(', ') + '.');
  const m: Model = {
    slug,
    mode,
    values: dynamic ? [] : [...values],
    matrix: matrix.map((r) => [...r]),
    upper: dynamic
      ? integer(options.upper ?? 1e9, 0, 1e9, 'Domain upper bound')
      : values.length - 1,
    roots: [],
    tree: [],
    bit: [],
    table: [],
    blocks: [],
    blockTags: [],
    diff: [],
    prefix: [],
  };
  const steps: Frame[] = [];
  const trace = makeTrace(m, steps);
  if (treeSlugs.has(slug)) buildTree(m, trace);
  else
    switch (slug) {
      case 'fenwick-tree':
        buildBit(m, trace);
        break;
      case 'sparse-table':
        buildSparse(m, trace);
        break;
      case 'sqrt-decomposition':
        buildBlocks(m, trace);
        break;
      case 'difference-array-2d-prefix':
        buildDifference(m, trace);
        break;
      case 'mos-algorithm':
        trace(
          'Load the offline array',
          'curL = 0; curR = -1; distinct = 0',
          { length: values.length, distinct: 0 },
          undefined,
          [numberRow('A', values)],
        );
        break;
      default:
        throw new Error('Unknown range structure.');
    }
  return { model: m, steps };
}

export function runRange(model: Model, op: Operation): Run {
  // Each command owns its snapshot so scrubbing or a failed command cannot corrupt an earlier trace.
  const m = structuredClone(model);
  const steps: Frame[] = [];
  const trace = makeTrace(m, steps);
  let answer: number | number[] | undefined;
  if (treeSlugs.has(m.slug)) answer = treeOperation(m, op, trace);
  else
    switch (m.slug) {
      case 'fenwick-tree':
        answer = bitOperation(m, op, trace);
        break;
      case 'sparse-table':
        answer = sparseQuery(m, op, trace);
        break;
      case 'sqrt-decomposition':
        answer = blockOperation(m, op, trace);
        break;
      case 'difference-array-2d-prefix':
        answer = differenceOperation(m, op, trace);
        break;
      case 'mos-algorithm':
        answer = moQueries(m, op, trace);
        break;
      default:
        throw new Error('Unknown range structure.');
    }
  return { model: m, steps, answer };
}
