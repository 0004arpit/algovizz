import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Tree DFS",
    description: "Depth-First Search traversals including Preorder, Inorder, and Postorder.",
    to: "/trees/dfs",
    icon: "⬇️",
  },
  {
    title: "Tree BFS (Level Order)",
    description: "Breadth-First Search level by level traversal using a Queue.",
    to: "/trees/bfs",
    icon: "↔️",
  },
  {
    title: "Binary Search Tree",
    description: "Interactive operations on a Binary Search Tree including Insert, Search, and Delete.",
    to: "/trees/bst",
    icon: "🔍",
  },
  {
    title: "Lowest Common Ancestor",
    description: "Find the Lowest Common Ancestor (LCA) of two nodes in a Binary Tree.",
    to: "/trees/lca",
    icon: "👪",
  },
  {
    title: "Morris Traversal",
    description: "O(1) space Inorder traversal by threading pointers.",
    to: "/trees/morris",
    icon: "🧵",
  },
];

const Trees = () => (
  <section className="category-page">
    <h1>Trees</h1>
    <p>Explore tree data structures and their core traversal patterns using an interactive visualizer.</p>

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

export default Trees;
