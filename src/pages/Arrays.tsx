import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Prefix Sum",
    description: "Visualize cumulative sum calculation across array elements.",
    to: "/arrays/prefix-sum",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "Moore Voting Algorithm",
    description: "Find the majority element in an array using constant space.",
    to: "/arrays/moore-voting",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
  },
  {
    title: "Kadane's Algorithm",
    description: "Find the maximum subarray sum in O(n) time.",
    to: "/arrays/kadanes-algorithm",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
  },
  {
    title: "Sweep Line",
    description: "Find the maximum number of overlapping intervals using an event-based approach.",
    to: "/arrays/sweep-line",
    timeComplexity: "O(N log N)",
    spaceComplexity: "O(N)",
  },
  {
    title: "Binary Search",
    description: "Find a target element in a sorted array in logarithmic time.",
    to: "/arrays/binary-search",
    timeComplexity: "O(log N)",
    spaceComplexity: "O(1)",
  },
  {
    title: "Next Greater Element",
    description: "Find the next greater element for every element using a monotonic stack.",
    to: "/arrays/next-greater-element",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
  },
];

const Arrays = () => (
  <section className="category-page">
    <h1>Arrays</h1>
    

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

export default Arrays;
