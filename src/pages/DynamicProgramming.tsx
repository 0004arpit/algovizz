import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Introduction to DP",
    description: "Introduction to Dynamic Programming concepts using the Fibonacci sequence.",
    to: "/dynamic-programming/intro-dp",
    icon: "🐇",
  },
  {
    title: "1D DP",
    description: "1D DP problem to maximize stolen value without robbing adjacent houses.",
    to: "/dynamic-programming/1d-dp",
    icon: "🏠",
  },
  {
    title: "2D DP",
    description: "2D DP to find the longest subsequence present in two sequences.",
    to: "/dynamic-programming/2d-dp",
    icon: "🧬",
  },
  {
    title: "Grid DP",
    description: "Grid DP to find the number of unique paths from top-left to bottom-right.",
    to: "/dynamic-programming/grid-dp",
    icon: "🛣️",
  },
  {
    title: "String DP",
    description: "String DP to find the minimum operations to convert one string to another.",
    to: "/dynamic-programming/string-dp",
    icon: "✍️",
  },
  {
    title: "Subsequence DP",
    description: "Subsequence DP to find the length of the longest strictly increasing subsequence.",
    to: "/dynamic-programming/subsequence-dp",
    icon: "📈",
  },
  {
    title: "Knapsack DP",
    description: "Knapsack DP to maximize total value without exceeding capacity.",
    to: "/dynamic-programming/knapsack-dp",
    icon: "🎒",
  },
  {
    title: "Interval DP",
    description: "Interval DP to find the most efficient way to multiply a given sequence of matrices.",
    to: "/dynamic-programming/interval-dp",
    icon: "✖️",
  },
  {
    title: "Tree DP",
    description: "Tree DP to find the maximum path sum between any two nodes in a tree.",
    to: "/dynamic-programming/tree-dp",
    icon: "🌳",
  },
  {
    title: "Digit DP",
    description: "Digit DP to count the numbers having a specific digit sum.",
    to: "/dynamic-programming/digit-dp",
    icon: "🔢",
  },
  {
    title: "Bitmask DP",
    description: "Bitmask DP to find the shortest possible route that visits every city exactly once.",
    to: "/dynamic-programming/bitmask-dp",
    icon: "✈️",
  },
];

const DynamicProgramming = () => (
  <section className="category-page">
    <h1>Dynamic Programming</h1>
    <p>Explore dynamic programming patterns through interactive visualizers and tabulated state tracking.</p>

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

export default DynamicProgramming;
