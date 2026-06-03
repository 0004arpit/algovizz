import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Prefix Sum",
    description: "Visualize cumulative sum calculation across array elements.",
    to: "/arrays/prefix-sum",
    icon: "📊",
  },
  {
    title: "Moore Voting Algorithm",
    description: "Find the majority element in an array using constant space.",
    to: "/arrays/moore-voting",
    icon: "🗳️",
  },
  {
    title: "Kadane's Algorithm",
    description: "Find the maximum subarray sum in O(n) time.",
    to: "/arrays/kadanes-algorithm",
    icon: "📈",
  },
  {
    title: "Sweep Line",
    description: "Find the maximum number of overlapping intervals using an event-based approach.",
    to: "/arrays/sweep-line",
    icon: "📅",
  },
];

const Arrays = () => (
  <section className="category-page">
    <h1>Arrays</h1>
    <p>Explore array-based problems and visualizations for common array algorithms.</p>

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

export default Arrays;
