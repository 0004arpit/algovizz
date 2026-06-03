import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Breadth First Search (BFS)",
    description: "Visualize Breadth First Search, a fundamental graph traversal algorithm that explores the graph level by level.",
    to: "/graphs/bfs",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  {
    title: "Depth First Search (DFS)",
    description: "Visualize Depth First Search, a graph traversal algorithm that explores as far as possible along each branch before backtracking.",
    to: "/graphs/dfs",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  {
    title: "Bellman-Ford Algorithm",
    description: "Visualize Bellman-Ford algorithm, which computes shortest paths and can handle negative edge weights.",
    to: "/graphs/bellman-ford",
    timeComplexity: "O(V × E)",
    spaceComplexity: "O(V)",
  },
  {
    title: "Floyd-Warshall Algorithm",
    description: "Visualize Floyd-Warshall, a dynamic programming algorithm for finding all-pairs shortest paths.",
    to: "/graphs/floyd-warshall",
    timeComplexity: "O(V³)",
    spaceComplexity: "O(V²)",
  },
  {
    title: "Kruskal's MST",
    description: "Visualize Kruskal's algorithm, finding the Minimum Spanning Tree of a graph by sorting edges and using a Disjoint Set.",
    to: "/graphs/kruskal",
    timeComplexity: "O(E log E)",
    spaceComplexity: "O(V)",
  },
  {
    title: "Prim's MST",
    description: "Visualize Prim's algorithm, growing a Minimum Spanning Tree from a starting vertex by picking the cheapest connecting edge.",
    to: "/graphs/prim",
    timeComplexity: "O(E log V)",
    spaceComplexity: "O(V)",
  },
  {
    title: "Kahn's Topological Sort",
    description: "Visualize Kahn's algorithm, which uses in-degrees and a queue to find a topological ordering of a DAG.",
    to: "/graphs/kahn",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  {
    title: "DFS Topological Sort",
    description: "Visualize Topological Sort using Depth First Search, utilizing the finish times of vertices in a DAG.",
    to: "/graphs/dfs-topological-sort",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  {
    title: "DSU (Disjoint Set Union)",
    description: "Visualize DSU connected components, using path compression and union by rank to manage disjoint sets efficiently.",
    to: "/graphs/dsu-connected-components",
    timeComplexity: "O(α(V))",
    spaceComplexity: "O(V)",
  },
  {
    title: "Kosaraju's SCC",
    description: "Visualize Kosaraju's algorithm, finding Strongly Connected Components using two DFS passes.",
    to: "/graphs/kosaraju",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  {
    title: "Tarjan's SCC",
    description: "Visualize Tarjan's algorithm, finding Strongly Connected Components in a single DFS pass using discovery and low-link values.",
    to: "/graphs/tarjan",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  {
    title: "DAG Traversal",
    description: "Visualize shortest path finding in a Directed Acyclic Graph by combining topological sort with edge relaxation.",
    to: "/graphs/dag-traversal",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  }
];

const Graphs = () => (
  <section className="category-page">
    <h1>Graphs</h1>
    

    <div className="algorithms-grid">
      {algorithms.map((algo) => (
        <Link key={algo.to} to={algo.to} className="algo-card">
          <div className="algo-card-content">
            <h3>{algo.title}</h3>
            
            <div className="algo-complexity-tags">
              <span className="complexity-tag">
                <span className="complexity-label">Time:</span> {algo.timeComplexity}
              </span>
              <span className="complexity-tag">
                <span className="complexity-label">Space:</span> {algo.spaceComplexity}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default Graphs;
