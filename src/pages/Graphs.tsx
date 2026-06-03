import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Breadth First Search (BFS)",
    description: "Visualize Breadth First Search, a fundamental graph traversal algorithm that explores the graph level by level.",
    to: "/graphs/bfs",
    icon: "🌊",
  },
  {
    title: "Depth First Search (DFS)",
    description: "Visualize Depth First Search, a graph traversal algorithm that explores as far as possible along each branch before backtracking.",
    to: "/graphs/dfs",
  },
  {
    title: "Dijkstra's Algorithm",
    description: "Visualize Dijkstra's algorithm, a greedy approach that finds the shortest path from a source to all other vertices in a weighted graph.",
    to: "/graphs/dijkstra",
    icon: "🗺️",
  },
  {
    title: "Bellman-Ford Algorithm",
    description: "Visualize Bellman-Ford algorithm, which computes shortest paths and can handle negative edge weights.",
    to: "/graphs/bellman-ford",
    icon: "📉",
  },
  {
    title: "Floyd-Warshall Algorithm",
    description: "Visualize Floyd-Warshall, a dynamic programming algorithm for finding all-pairs shortest paths.",
    to: "/graphs/floyd-warshall",
    icon: "🌐",
  },
  {
    title: "Kruskal's MST",
    description: "Visualize Kruskal's algorithm, finding the Minimum Spanning Tree of a graph by sorting edges and using a Disjoint Set.",
    to: "/graphs/kruskal",
    icon: "🌳",
  },
  {
    title: "Prim's MST",
    description: "Visualize Prim's algorithm, growing a Minimum Spanning Tree from a starting vertex by picking the cheapest connecting edge.",
    to: "/graphs/prim",
    icon: "🌱",
  },
  {
    title: "Kahn's Topological Sort",
    description: "Visualize Kahn's algorithm, which uses in-degrees and a queue to find a topological ordering of a DAG.",
    to: "/graphs/kahn",
    icon: "🏗️",
  },
  {
    title: "DFS Topological Sort",
    description: "Visualize Topological Sort using Depth First Search, utilizing the finish times of vertices in a DAG.",
    to: "/graphs/dfs-topological-sort",
    icon: "📚",
  },
  {
    title: "DSU (Disjoint Set Union)",
    description: "Visualize DSU connected components, using path compression and union by rank to manage disjoint sets efficiently.",
    to: "/graphs/dsu-connected-components",
    icon: "🔗",
  },
  {
    title: "Kosaraju's SCC",
    description: "Visualize Kosaraju's algorithm, finding Strongly Connected Components using two DFS passes.",
    to: "/graphs/kosaraju",
    icon: "🔄",
  },
  {
    title: "Tarjan's SCC",
    description: "Visualize Tarjan's algorithm, finding Strongly Connected Components in a single DFS pass using discovery and low-link values.",
    to: "/graphs/tarjan",
    icon: "🕸️",
  },
  {
    title: "DAG Traversal",
    description: "Visualize shortest path finding in a Directed Acyclic Graph by combining topological sort with edge relaxation.",
    to: "/graphs/dag-traversal",
    icon: "⚡",
  }
];

const Graphs = () => (
  <section className="category-page">
    <h1>Graphs</h1>
    <p>Explore graph algorithms like traversal and path finding in an easy visual format.</p>

    <div className="algorithms-grid">
      {algorithms.map((algo) => (
        <Link key={algo.to} to={algo.to} className="algo-card">
          <div className="algo-icon">{algo.icon}</div>
          <h3>{algo.title}</h3>
          <p>{algo.description}</p>
        </Link>
      ))}
    </div>
  </section>
);

export default Graphs;
