import { Link } from "react-router-dom";
import "../styles/home.css";

const categories = [
  { title: "Arrays", description: "Array operations & two-pointer techniques.", to: "/arrays" },
  { title: "Sorting", description: "O(n log n) algorithms and step-by-step sorts.", to: "/sorting" },
  { title: "Graphs", description: "Pathfinding, BFS, DFS, and shortest paths.", to: "/graphs" },
  { title: "Trees", description: "Binary trees, BSTs, and traversals.", to: "/trees" },
  { title: "Strings", description: "Pattern matching and string transformations.", to: "/strings" },
  { title: "Dynamic Programming", description: "Memoization and tabulation visualization.", to: "/dynamic-programming" },
];



const Home = () => (
  <div className="home-container">
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">Master Algorithms Through Visualization</h1>
        <p className="hero-subtitle">
          Master complex computer science concepts through immersive visual algorithms, step-by-step dry runs, and a fully integrated practice IDE.
        </p>
      </div>
    </section>

    <section id="categories" className="categories-section">
      <div className="categories-grid">
        {categories.map((card) => (
          <Link key={card.title} to={card.to} className="category-card">
            <div className="category-header">
              <h3>{card.title}</h3>
            </div>
            <p>{card.description}</p>
          </Link>
        ))}
      </div>
    </section>
  </div>
);

export default Home;
