export const categories = {
  "range-queries": "Range queries",
  "arrays": "Arrays",
  "sorting": "Sorting",
  "graphs": "Graphs",
  "trees": "Trees",
  "strings": "Strings",
  "dynamic-programming": "Dynamic programming",
} as const;

export type Category = keyof typeof categories;
export type Tier = "Newbie" | "Pupil" | "Specialist" | "Expert" | "Candidate Master" | "Master" | "Grandmaster";

export interface DirectoryEntry {
  title: string;
  category: Category;
  path: string;
  time: string;
  space: string;
  tier: Tier;
}

type Listing = [slug: string, title: string, time: string, space: string, tier: Tier];

const listings: Record<Category, Listing[]> = {
  "range-queries": [
    ["segment-tree", "Segment Tree", "O(log n)", "O(n)", "Specialist"],
    ["lazy-segment-tree", "Lazy Propagation Segment Tree", "O(log n)", "O(n)", "Expert"],
    ["persistent-segment-tree", "Persistent Segment Tree", "O(log n)", "O(n + u log n)", "Candidate Master"],
    ["dynamic-segment-tree", "Dynamic Segment Tree", "O(log U)", "O(1 + u log U)", "Expert"],
    ["fenwick-tree", "Fenwick Tree", "O(log n)", "O(n)", "Specialist"],
    ["sparse-table", "Sparse Table", "O(1) query", "O(n log n)", "Specialist"],
    ["sqrt-decomposition", "Square Root Decomposition", "O(√n) query", "O(n)", "Specialist"],
    ["mos-algorithm", "Mo’s Algorithm", "O((n + q)√n)", "O(n + q)", "Expert"],
    ["merge-sort-tree", "Merge Sort Tree", "O(log² n) query", "O(n log n)", "Expert"],
    ["difference-array-2d-prefix", "Difference Array & 2D Prefix Sum", "O(1) operation", "O(n + rc)", "Pupil"],
  ],
  "arrays": [
    ["prefix-sum", "Prefix Sum", "O(n)", "O(n)", "Newbie"],
    ["moore-voting", "Moore Voting Algorithm", "O(n)", "O(1)", "Pupil"],
    ["kadanes-algorithm", "Kadane's Algorithm", "O(n)", "O(1)", "Pupil"],
    ["sweep-line", "Sweep Line", "O(n log n)", "O(n)", "Specialist"],
    ["binary-search", "Binary Search", "O(log n)", "O(1)", "Newbie"],
    ["next-greater-element", "Next Greater Element", "O(n)", "O(n)", "Pupil"],
  ],
  "sorting": [
    ["bubble-sort", "Bubble Sort", "O(n²)", "O(1)", "Newbie"],
    ["selection-sort", "Selection Sort", "O(n²)", "O(1)", "Newbie"],
    ["insertion-sort", "Insertion Sort", "O(n²)", "O(1)", "Newbie"],
    ["merge-sort", "Merge Sort", "O(n log n)", "O(n)", "Pupil"],
    ["quick-sort", "Quick Sort", "O(n²) worst", "O(n) worst", "Pupil"],
    ["heap-sort", "Heap Sort", "O(n log n)", "O(1)", "Specialist"],
  ],
  "graphs": [
    ["bfs", "Breadth First Search (BFS)", "O(V + E)", "O(V)", "Pupil"],
    ["dfs", "Depth First Search (DFS)", "O(V + E)", "O(V)", "Pupil"],
    ["dijkstra", "Dijkstra’s Algorithm", "O((V + E) log V)", "O(V + E)", "Specialist"],
    ["bellman-ford", "Bellman-Ford Algorithm", "O(V × E)", "O(V)", "Specialist"],
    ["floyd-warshall", "Floyd-Warshall Algorithm", "O(V³)", "O(V²)", "Specialist"],
    ["kruskal", "Kruskal's MST", "O(E log E)", "O(V)", "Specialist"],
    ["prim", "Prim's MST", "O(E log E)", "O(E)", "Specialist"],
    ["kahn", "Kahn's Topological Sort", "O(V + E)", "O(V)", "Specialist"],
    ["dfs-topological-sort", "DFS Topological Sort", "O(V + E)", "O(V)", "Specialist"],
    ["dsu-connected-components", "DSU (Disjoint Set Union)", "O(α(V))", "O(V)", "Specialist"],
    ["kosaraju", "Kosaraju's SCC", "O(V + E)", "O(V)", "Expert"],
    ["tarjan", "Tarjan's SCC", "O(V + E)", "O(V)", "Expert"],
    ["dag-traversal", "DAG Traversal", "O(V + E)", "O(V)", "Specialist"],
  ],
  "trees": [
    ["dfs", "Tree DFS", "O(n)", "O(H)", "Pupil"],
    ["bfs", "Tree BFS (Level Order)", "O(n)", "O(n)", "Pupil"],
    ["bst", "Binary Search Tree", "O(H)", "O(H)", "Pupil"],
    ["lca", "Lowest Common Ancestor", "O(n)", "O(h)", "Specialist"],
    ["morris", "Morris Traversal", "O(n)", "O(1)", "Expert"],
  ],
  "strings": [
    ["kmp", "KMP (Knuth-Morris-Pratt)", "O(n + m)", "O(m)", "Expert"],
    ["z-algorithm", "Z Algorithm", "O(n + m)", "O(n + m)", "Expert"],
    ["rabin-karp", "Rabin-Karp", "O(nm) worst", "O(1)", "Specialist"],
    ["rolling-hash", "Rolling Hash", "O(n)", "O(n)", "Specialist"],
    ["trie", "Trie", "O(m)", "O(n × m)", "Specialist"],
    ["manacher", "Manacher's Algorithm", "O(n)", "O(n)", "Candidate Master"],
    ["booth", "Booth's Algorithm", "O(n)", "O(n)", "Candidate Master"],
    ["huffman", "Huffman Coding", "O(n log n)", "O(n)", "Expert"],
  ],
  "dynamic-programming": [
    ["intro-dp", "Introduction to DP", "O(n)", "O(n)", "Pupil"],
    ["1d-dp", "1D DP", "O(n)", "O(n)", "Pupil"],
    ["2d-dp", "2D DP", "O(n × m)", "O(n × m)", "Pupil"],
    ["grid-dp", "Grid DP", "O(n × m)", "O(n × m)", "Pupil"],
    ["string-dp", "String DP", "O(n × m)", "O(n × m)", "Specialist"],
    ["subsequence-dp", "Subsequence DP", "O(n²)", "O(n)", "Specialist"],
    ["knapsack-dp", "Knapsack DP", "O(n × W)", "O(n × W)", "Specialist"],
    ["interval-dp", "Interval DP", "O(n³)", "O(n²)", "Expert"],
    ["tree-dp", "Tree DP", "O(n)", "O(n)", "Expert"],
    ["digit-dp", "Digit DP", "O(D × S)", "O(D × S)", "Candidate Master"],
    ["bitmask-dp", "Bitmask DP", "O(n² × 2^n)", "O(n × 2^n)", "Expert"],
  ],
};

export const allAlgorithms: DirectoryEntry[] = (Object.keys(categories) as Category[]).flatMap(category =>
  listings[category].map(([slug, title, time, space, tier]) => ({
    title, time, space, tier, category,
    path: `/${category}/${slug}${category === "range-queries" ? "" : "/visualizer"}`,
  }))
);

const byBasePath = new Map(allAlgorithms.map(entry => [entry.path.replace(/\/visualizer$/, ""), entry]));

export function lookupAlgorithm(pathname: string) {
  return byBasePath.get(pathname.split("/").slice(0, 3).join("/"));
}
