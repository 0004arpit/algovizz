import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

const links = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/arrays", label: "Arrays", icon: "🧩" },
  { to: "/sorting", label: "Sorting", icon: "🔃" },
  { to: "/graphs", label: "Graphs", icon: "🌐" },
  { to: "/strings", label: "Strings", icon: "🔤" },
  { to: "/dynamic-programming", label: "Dynamic Programming", icon: "🧠" },
  { to: "/trees", label: "Trees", icon: "🌳" },
  { to: "/visualizer-playground", label: "Visualizer Playground", icon: "🎛️" },
];

const Sidebar = () => (
  <aside className="sidebar">
    <div className="sidebar-brand">
      <span className="brand-mark">AV</span>
      <div>
        <p className="brand-title">Algorithm Visualizer</p>
        <p className="brand-subtitle">Explore algorithms visually</p>
      </div>
    </div>

    <nav>
      <h2 className="sidebar-heading">Categories</h2>
      <ul className="sidebar-list">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
              end={link.to === "/"}
            >
              <span className="sidebar-icon">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  </aside>
);

export default Sidebar;
