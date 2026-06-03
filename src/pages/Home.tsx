import { Link } from "react-router-dom";
import "../styles/home.css";

const cards = [
  { title: "Arrays", description: "Visualize array operations and traversal techniques.", to: "/arrays", icon: "🧩" },
  { title: "Sorting", description: "Watch sorting algorithms organize data step by step.", to: "/sorting", icon: "🔃" },
  { title: "Graphs", description: "Explore graph traversal and path-finding visualizations.", to: "/graphs", icon: "🌐" },
  { title: "Trees", description: "Explore tree data structures and their core traversal patterns.", to: "/trees", icon: "🌳" },
  { title: "Strings", description: "Learn string matching and transformation visually.", to: "/strings", icon: "🔤" },
  { title: "Dynamic Programming", description: "Step through DP algorithms and state transitions.", to: "/dynamic-programming", icon: "🧠" },
];

const Home = () => (
  <section className="home-page">
    <div className="home-hero">
      <div>
        <p className="hero-badge">Algorithm Visualizer</p>
        <h1>Build intuition with clear algorithm animations</h1>
        <p className="hero-description">
          A modern algorithm visualizer for learning core computer science topics with
          clean, responsive design.
        </p>
      </div>
      <div className="hero-panel">
        <div className="hero-panel-card">
          <p className="panel-label">Latest update</p>
          <h2>Interactive playback controls</h2>
          <p>Use play, pause, and step controls to follow each algorithm state.</p>
        </div>
      </div>
    </div>

    <div className="home-section-heading">
      <h2>Explore categories</h2>
      <p>Jump directly into topics that matter most for algorithm learning.</p>
    </div>

    <div className="home-cards">
      {cards.map((card) => (
        <Link key={card.title} to={card.to} className="home-card">
          <div className="home-card-icon">{card.icon}</div>
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </Link>
      ))}
    </div>
  </section>
);

export default Home;
