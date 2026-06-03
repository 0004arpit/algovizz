import { Link } from "react-router-dom";

const algorithms = [
  {
    title: "Prefix Sum",
    description: "Visualize cumulative sum calculation across array elements.",
    to: "/arrays/prefix-sum",
    icon: "📊",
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
