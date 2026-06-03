import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Tree DFS",
    description: "Depth-First Search traversals including Preorder, Inorder, and Postorder.",
    to: "/trees/dfs",
    timeComplexity: "O(N)",
    spaceComplexity: "O(H)",
  },
  {
    title: "Tree BFS (Level Order)",
    description: "Breadth-First Search level by level traversal using a Queue.",
    to: "/trees/bfs",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "Binary Search Tree",
    description: "Interactive operations on a Binary Search Tree including Insert, Search, and Delete.",
    to: "/trees/bst",
    timeComplexity: "O(H)",
    spaceComplexity: "O(H)",
  },
  {
    title: "Lowest Common Ancestor",
    description: "Find the Lowest Common Ancestor (LCA) of two nodes in a Binary Tree.",
    to: "/trees/lca",
    timeComplexity: "O(H)",
    spaceComplexity: "O(1)",
  },
  {
    title: "Morris Traversal",
    description: "O(1) space Inorder traversal by threading pointers.",
    to: "/trees/morris",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
  },
];

const Trees = () => (
  <section className="category-page">
    <h1>Trees</h1>
    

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

export default Trees;
