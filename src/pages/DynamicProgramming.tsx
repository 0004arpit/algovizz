import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Introduction to DP",
    description: "Introduction to Dynamic Programming concepts using the Fibonacci sequence.",
    to: "/dynamic-programming/intro-dp",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "1D DP",
    description: "1D DP problem to maximize stolen value without robbing adjacent houses.",
    to: "/dynamic-programming/1d-dp",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "2D DP",
    description: "2D DP to find the longest subsequence present in two sequences.",
    to: "/dynamic-programming/2d-dp",
    timeComplexity: "O(N × M)",
    spaceComplexity: "O(N × M)",
  },
  {
    title: "Grid DP",
    description: "Grid DP to find the number of unique paths from top-left to bottom-right.",
    to: "/dynamic-programming/grid-dp",
    timeComplexity: "O(N × M)",
    spaceComplexity: "O(N × M)",
  },
  {
    title: "String DP",
    description: "String DP to find the minimum operations to convert one string to another.",
    to: "/dynamic-programming/string-dp",
    timeComplexity: "O(N × M)",
    spaceComplexity: "O(N × M)",
  },
  {
    title: "Subsequence DP",
    description: "Subsequence DP to find the length of the longest strictly increasing subsequence.",
    to: "/dynamic-programming/subsequence-dp",
    timeComplexity: "O(N²)",
    spaceComplexity: "O(N)",
  },
  {
    title: "Knapsack DP",
    description: "Knapsack DP to maximize total value without exceeding capacity.",
    to: "/dynamic-programming/knapsack-dp",
    timeComplexity: "O(N × W)",
    spaceComplexity: "O(N × W)",
  },
  {
    title: "Interval DP",
    description: "Interval DP to find the most efficient way to multiply a given sequence of matrices.",
    to: "/dynamic-programming/interval-dp",
    timeComplexity: "O(N³)",
    spaceComplexity: "O(N²)",
  },
  {
    title: "Tree DP",
    description: "Tree DP to find the maximum path sum between any two nodes in a tree.",
    to: "/dynamic-programming/tree-dp",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "Digit DP",
    description: "Digit DP to count the numbers having a specific digit sum.",
    to: "/dynamic-programming/digit-dp",
    timeComplexity: "O(D × S)",
    spaceComplexity: "O(D × S)",
  },
  {
    title: "Bitmask DP",
    description: "Bitmask DP to find the shortest possible route that visits every city exactly once.",
    to: "/dynamic-programming/bitmask-dp",
    timeComplexity: "O(N² × 2^N)",
    spaceComplexity: "O(N × 2^N)",
  },
];

const DynamicProgramming = () => (
  <section className="category-page">
    <h1>Dynamic Programming</h1>
    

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

export default DynamicProgramming;
