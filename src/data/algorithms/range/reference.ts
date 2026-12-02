/// <reference types="vite/client" />

export interface RangeReference {
  title: string;
  summary: string;
  time: string;
  space: string;
  invariant: string;
  usage: string;
  tradeoff: string;
  dryRun: string[];
  cpp: string;
  python: string;
}

import segmentTreeCpp from "./examples/segment-tree.cpp?raw";
import segmentTreePython from "./examples/segment-tree.py?raw";
import lazySegmentTreeCpp from "./examples/lazy-segment-tree.cpp?raw";
import lazySegmentTreePython from "./examples/lazy-segment-tree.py?raw";
import persistentSegmentTreeCpp from "./examples/persistent-segment-tree.cpp?raw";
import persistentSegmentTreePython from "./examples/persistent-segment-tree.py?raw";
import dynamicSegmentTreeCpp from "./examples/dynamic-segment-tree.cpp?raw";
import dynamicSegmentTreePython from "./examples/dynamic-segment-tree.py?raw";
import fenwickTreeCpp from "./examples/fenwick-tree.cpp?raw";
import fenwickTreePython from "./examples/fenwick-tree.py?raw";
import sparseTableCpp from "./examples/sparse-table.cpp?raw";
import sparseTablePython from "./examples/sparse-table.py?raw";
import sqrtDecompositionCpp from "./examples/sqrt-decomposition.cpp?raw";
import sqrtDecompositionPython from "./examples/sqrt-decomposition.py?raw";
import mosAlgorithmCpp from "./examples/mos-algorithm.cpp?raw";
import mosAlgorithmPython from "./examples/mos-algorithm.py?raw";
import mergeSortTreeCpp from "./examples/merge-sort-tree.cpp?raw";
import mergeSortTreePython from "./examples/merge-sort-tree.py?raw";
import differenceArray2dPrefixCpp from "./examples/difference-array-2d-prefix.cpp?raw";
import differenceArray2dPrefixPython from "./examples/difference-array-2d-prefix.py?raw";

export const rangeReferences: Record<string, RangeReference> = {
  "segment-tree": {
    title: "Segment Tree",
    summary: "Combine canonical intervals to answer a range sum, minimum, or maximum while individual values change.",
    time: "O(n) build · O(log n) query / point assignment",
    space: "O(n)",
    invariant: "Each node stores the aggregate of a contiguous interval. Its children partition that interval at the midpoint. For a query, skip disjoint nodes, take an entire covered node, and open a partially covered node. Only the two boundary paths can continue splitting at each depth. The neutral contribution is 0 for sum, +∞ for min and −∞ for max.",
    usage: "Use a segment tree when point assignments and range queries interleave. Assigning a leaf replaces its old value. Recompute the ancestors from their children so a previous minimum or maximum can disappear.",
    tradeoff: "A Fenwick tree is smaller for sums. A sparse table gives faster min/max queries on immutable data. Changing the aggregate operation requires rebuilding the stored summaries.",
    dryRun: [
      "Build [2, 1, 4, 3, 5]. The sum at the root is 15.",
      "Query [1, 3]. Its values are 1, 4 and 3. Full-cover nodes contribute 8 in total and out-of-range nodes contribute 0.",
      "Assign A[2] = 7. Its ancestors gain 3. The root now stores 18 and querying [1, 3] returns 11.",
    ],
    cpp: segmentTreeCpp,
    python: segmentTreePython,
  },
  "lazy-segment-tree": {
    title: "Lazy Propagation Segment Tree",
    summary: "Store a pending transformation on a covered interval and propagate it only when a later operation enters its children.",
    time: "O(n) build · O(log n) update / query",
    space: "O(n)",
    invariant: "The sum at each node already includes its pending assignment and addition. Its children may still store the older values. Assigning x to length m sets the sum to mx and replaces both old tags. Adding d then increments the sum by md and composes the addition after the assignment. An explicit presence flag distinguishes assigning zero from an absent assignment.",
    usage: "Use lazy propagation when updates change every value of an interval and queries must remain online. On partial overlap, push the parent’s tag to both children using their own lengths, clear it, recurse, and pull their sums back up.",
    tradeoff: "A difference array is simpler for batches with one final readout. Lazy propagation pays for tree nodes and carefully ordered composition in exchange for immediately available range sums.",
    dryRun: [
      "Build [2, 1, 4, 3]. Assign 5 to [0, 3]. The root stores 20 and a pending assignment to 5.",
      "Add 3 to [1, 2]. Both partially covered halves push their assignments before modifying their inner leaves. The values become [5, 8, 8, 5].",
      "Query [0, 2]. The full left half contributes 13 and the right half contributes 8, for a sum of 21.",
    ],
    cpp: lazySegmentTreeCpp,
    python: lazySegmentTreePython,
  },
  "persistent-segment-tree": {
    title: "Persistent Segment Tree",
    summary: "Retain every array version by path-copying updates and sharing untouched subtrees.",
    time: "O(n) build · O(log n) update / query",
    space: "O(n + u log n) after u updates",
    invariant: "Each version owns a root pointer into a shared immutable DAG. An assignment creates a new leaf and one ancestor at each level. On ascent each new node reuses the unchanged sibling pointer. Querying a root follows exactly that version’s intervals. Branching an update from any older root preserves all descendants of that earlier version.",
    usage: "Use it for historical array queries or branching timelines. For a different problem, k-th smallest in [L, R], build prefix frequency roots over compressed values. At each level subtract the left-child counts of roots R+1 and L. Descend left if k is within that count, otherwise subtract the count from k and descend right. For σ distinct values this takes O(log σ) after preprocessing.",
    tradeoff: "Subtracting two sum-query answers measures a change in aggregate. The separate order-statistics construction needs frequency roots with nonnegative prefix differences. Updating a regular sum tree over array indices does not give it those histograms.",
    dryRun: [
      "Version v0 is [2, 1, 4, 3] and its root stores 10.",
      "Set index 2 to 7 from v0. Allocate the new leaf [2,2], its parent [2,3] and the root [0,3]. The left subtree [0,1] and leaf [3,3] keep their original pointers.",
      "Query [1,3] in v0 to get 8. Use v1 to get 11. The version difference on this interval is +3.",
    ],
    cpp: persistentSegmentTreeCpp,
    python: persistentSegmentTreePython,
  },
  "dynamic-segment-tree": {
    title: "Dynamic Segment Tree",
    summary: "Allocate paths through a huge integer domain as points receive their first updates.",
    time: "O(1) initialize · O(log U) update / query",
    space: "O(1 + u log U) after u updates",
    invariant: "The root covers U coordinates. A missing child represents an entirely zero interval. Split a touched interval at its integer midpoint and allocate only the child containing the changed coordinate. Recompute its parent using zero for the absent sibling. A read can stop immediately at a missing pointer.",
    usage: "Use an implicit tree when coordinates arrive online and the universe is too large to index directly. On [0, 10⁹], each update descends at most 30 edges, irrespective of the distance to other populated points.",
    tradeoff: "A static segment tree reserves space proportional to U. If every coordinate is known in advance, compression followed by a dense tree can reduce pointer overhead. Overlapping update paths share their prefixes, so repeated updates may allocate no new nodes.",
    dryRun: [
      "Start with one root covering [0, 10⁹], sum 0. Querying untouched space returns zero.",
      "Set position 9 to 6 and position 10⁹ to 4. Only the two root-to-leaf paths exist. The root sum becomes 10.",
      "Query [8, 10] to get 6. Query [10, 10⁹] to get 4. Reading either range creates no nodes.",
    ],
    cpp: dynamicSegmentTreeCpp,
    python: dynamicSegmentTreePython,
  },
  "fenwick-tree": {
    title: "Fenwick Tree",
    summary: "Encode disjoint power-of-two suffix blocks in a compact, one-indexed array.",
    time: "O(n) linear build · O(log n) add / prefix / query",
    space: "O(n)",
    invariant: "At index i, lowbit(i) = i & −i isolates the least significant set bit. BIT[i] covers [i − lowbit(i) + 1, i]. A prefix sum collects this block, clears the low bit, and repeats until zero. Adding a delta follows i += lowbit(i) to all containing blocks. The linear build forwards each finished block to its next containing block once.",
    usage: "Use it for point additions, frequency counts, and prefix or range sums. The empty prefix at 0 has sum zero. To assign x, read the old point and add x minus its previous value.",
    tradeoff: "The identity sum(L,R) = prefix(R) − prefix(L−1) relies on an inverse. Arbitrary range minima with replacements need a different structure such as a segment tree.",
    dryRun: [
      "Build one-indexed A = [2, 1, 4, 3, 5]. BIT[4] covers [1,4] and stores 10.",
      "Add 2 at i=3 (011₂). lowbit=001₂ moves the update to 4 (100₂). BIT[3] goes from 4 to 6 and BIT[4] from 10 to 12.",
      "Prefix(5) reads BIT[5] + BIT[4] = 5 + 12 = 17. Query [3,4] gives 12 − prefix(2) = 9.",
    ],
    cpp: fenwickTreeCpp,
    python: fenwickTreePython,
  },
  "sparse-table": {
    title: "Sparse Table",
    summary: "Precompute overlapping power-of-two intervals for constant-time static min, max, and gcd queries.",
    time: "O(n log n) build · O(1) query",
    space: "O(n log n)",
    invariant: "Entry st[k][i] aggregates a block of length 2ᵏ starting at i. Build each row from two adjacent half-width blocks in the previous row. For interval length m choose k = ⌊log₂ m⌋. The block at the left endpoint and the block ending at the right endpoint together cover everything and may overlap. Idempotence makes duplicated values harmless.",
    usage: "Use this for an immutable array with many min, max or gcd queries. A singleton chooses k=0. Gcd entries store absolute values, including in the base row. Bounds are inclusive.",
    tradeoff: "Overlapping blocks would double-count a sum. Use prefix sums for immutable sums or an updatable tree when values change. Time bounds count one fixed-width aggregate operation as O(1).",
    dryRun: [
      "Build the min table for [6, 8, 3, 9, 2]. The length-two row is [6, 3, 3, 2].",
      "Query [1,3] has length 3, so k=1 and the block width is 2.",
      "Read st[1][1] for [1,2] and st[1][2] for [2,3]. Taking min(3,3) = 3 counts the shared middle item harmlessly.",
    ],
    cpp: sparseTableCpp,
    python: sparseTablePython,
  },
  "sqrt-decomposition": {
    title: "Square Root Decomposition",
    summary: "Partition an array into short blocks and combine whole-block sums with two short boundary scans.",
    time: "O(n) build · O(√n) query · O(1) point / block update",
    space: "O(n)",
    invariant: "Choose block width B = ⌈√n⌉. A query consumes at most two partial blocks element by element and jumps over complete blocks using cached sums. This costs O(B + n/B), minimized near √n. The last block may be short. When an entire block gains d, add d to its lazy offset and d times its actual length to its cached sum.",
    usage: "Use square root decomposition when a small, inspectable array solution is preferable or a problem has custom block summaries. An element’s logical value is its raw value plus its block offset. Point assignment stores the new value minus that offset and repairs the sum by the difference.",
    tradeoff: "Compared with a sum segment tree, whole-array queries can visit more blocks, while a point assignment or full-block addition touches just one cached block. Other aggregates may require scanning a block to rebuild its summary.",
    dryRun: [
      "For [2, 1, 4, 3, 5, 2, 1], B=3 gives [2,1,4], [3,5,2] and [1].",
      "Add 2 to block 1, then assign A[4]=6. Block 1 now represents [5,6,4] and stores 15.",
      "For [1,6], scan 1 + 4, jump over block 1 for 15, and take the final short block for 1. The answer is 21.",
    ],
    cpp: sqrtDecompositionCpp,
    python: sqrtDecompositionPython,
  },
  "mos-algorithm": {
    title: "Mo’s Algorithm",
    summary: "Reorder an offline batch of queries so a moving window can reuse its frequency counts.",
    time: "O(q log q + (n + q)√n) expected for block width ≈ √n",
    space: "O(n + q)",
    invariant: "Sort the queries by (⌊L/B⌋, R) and keep their original IDs. Within each left block the right endpoint only advances, contributing O(n²/B) motion across all blocks. Left endpoints contribute O(qB + n). Expanding before shrinking keeps every removal inside the live window. The frequency map describes exactly that window, so its number of keys is the distinct count.",
    usage: "Use Mo’s algorithm when the array is static, all ranges are known in advance, and one endpoint insertion or removal is cheap. With hash-based frequencies, each change takes expected O(1). Store each answer under its original ID before returning the results.",
    tradeoff: "Answering one range can require moving many elements. The bound covers the entire sorted batch. Prefix differences cannot recover distinct counts because duplicates can cross the cut; Mo’s algorithm tracks those duplicates explicitly.",
    dryRun: [
      "Use A=[2,1,2,3,1], queries q0=[2,4], q1=[0,2], q2=[1,3], and B=2. The sorted order is q1, q2, q0.",
      "For q1, counts are {2:2, 1:1}, giving 2. Move to q2 by adding 3 and removing the first 2. Three distinct values remain.",
      "For q0 add the last 1 and remove the old leftmost 1. The count stays 3. Restore arrival order to return [3,2,3].",
    ],
    cpp: mosAlgorithmCpp,
    python: mosAlgorithmPython,
  },
  "merge-sort-tree": {
    title: "Merge Sort Tree",
    summary: "Store sorted values at each segment node to answer threshold-count queries on a subarray.",
    time: "O(n log n) build · O(log² n) query",
    space: "O(n log n)",
    invariant: "Each internal list is the sorted merge of its two children. A value appears once per level. Decompose [L,R] into disjoint covered nodes. At each node, upper_bound(K) is the position of the first value greater than K, hence the number of stored values ≤ K. Add those positions across the cover.",
    usage: "Use this on static data when queries specify both an index interval and a value threshold. Duplicates occupy separate positions and all copies equal to K count. Binary search in O(log n) lists accounts for the squared logarithm.",
    tradeoff: "The lists use more space than one sum or minimum per node. Replacing a value can shift many entries within the root list, so the basic structure suits static workloads.",
    dryRun: [
      "Build [6,2,2,8,3]. The root’s sorted list is [2,2,3,6,8].",
      "Query [1,4] with K=3. Only the covered subarray [2,2,8,3] participates.",
      "In the covered lists, both copies of 2 and the single 3 lie before the upper bound. The total is 3.",
    ],
    cpp: mergeSortTreeCpp,
    python: mergeSortTreePython,
  },
  "difference-array-2d-prefix": {
    title: "Difference Array & 2D Prefix Sum",
    summary: "Mark boundaries for batched 1D additions, or take four prefix values for a static rectangle sum.",
    time: "1D O(1) add, O(n) build / readout · 2D O(rc) build, O(1) query",
    space: "O(n) differences · O(rc) grid",
    invariant: "In one dimension, store consecutive differences. Adding v over [L,R] creates a +v change at L and a −v change just after R. A running sum reconstructs each current value. In two dimensions P[r][c] sums rows before r and columns before c. Compute it from the cell plus the upper and left prefixes minus their intersection.",
    usage: "Use the difference array for many updates followed by one reconstruction. Its extra sentinel accepts R+1 even at the last element. Use the independent 2D prefix grid for many rectangle sums on fixed cells. A zero-padded row and column handle rectangles touching either edge.",
    tradeoff: "The array and grid represent different input domains. Reading every updated value between additions loses the batching advantage. Mutable 2D grids may need a 2D Fenwick tree to avoid rebuilding all prefixes.",
    dryRun: [
      "A=[2,1,4,3] starts with differences [2,−1,3,−1] and a trailing sentinel. To add 2 on [1,3], increase diff[1] and decrease diff[4]. Scanning the first four slots gives [2,3,6,5].",
      "For grid [[1,2,3],[4,5,6]], query rows 0..1, columns 1..2. The full lower-right prefix is 21.",
      "Subtract the left strip 1+4=5 and the empty upper strip 0. Add back the empty corner 0. The rectangle sum is 16.",
    ],
    cpp: differenceArray2dPrefixCpp,
    python: differenceArray2dPrefixPython,
  },
};
