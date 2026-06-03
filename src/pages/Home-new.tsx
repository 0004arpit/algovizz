import { Link } from "react-router-dom";
import "../styles/home.css";

const stats = [
  { label: "Algorithms", value: "10+" },
  { label: "Categories", value: "6" },
  { label: "Visualizations", value: "15+" },
];

const features = [
  { title: "Arrays", description: "Master array algorithms and operations.", to: "/arrays", emoji: "📦" },
  { title: "Sorting", description: "Visualize sorting algorithms step by step.", to: "/sorting", emoji: "🔀" },
  { title: "Graphs", description: "Explore graph traversal and pathfinding.", to: "/graphs", emoji: "🕸️" },
  { title: "Strings", description: "Learn string matching and processing.", to: "/strings", emoji: "📝" },
  { title: "Dynamic Programming", description: "Understand DP concepts visually.", to: "/dynamic-programming", emoji: "🧩" },
  { title: "Playground", description: "Test and experiment with the engine.", to: "/visualizer-playground", emoji: "🎮" },
];

const Home = () => (
  <div className="home">
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Interactive Algorithm Visualizer</h1>
        <p className="hero-subtitle">
          Master computer science algorithms through interactive visualizations. Watch algorithms
          execute step by step and build intuition for complex concepts.
        </p>
        <div className="hero-buttons">
          <Link to="/arrays" className="btn btn-primary btn-lg">
            Explore Algorithms
          </Link>
          <Link to="/visualizer-playground" className="btn btn-secondary btn-lg">
            Open Playground
          </Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="visual-card">🎨</div>
      </div>
    </section>

    <section className="stats-section">
      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>

    <section className="features-section">
      <h2>Explore Categories</h2>
      <p>Choose a category to start learning algorithms interactively.</p>
      <div className="features-grid">
        {features.map((feature) => (
          <Link key={feature.to} to={feature.to} className="feature-card">
            <div className="feature-icon">{feature.emoji}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <span className="feature-arrow">→</span>
          </Link>
        ))}
      </div>
    </section>

    <section className="cta-section">
      <h2>Ready to Learn?</h2>
      <p>Start with the Prefix Sum visualizer to understand how algorithms work step by step.</p>
      <Link to="/arrays/prefix-sum" className="btn btn-primary btn-lg">
        Start with Prefix Sum
      </Link>
    </section>
  </div>
);

export default Home;
