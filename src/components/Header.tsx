import { NavLink, Link } from "react-router-dom";
import "../styles/header.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/arrays", label: "Arrays" },
  { to: "/sorting", label: "Sorting" },
  { to: "/graphs", label: "Graphs" },
  { to: "/trees", label: "Trees" },
  { to: "/strings", label: "Strings" },
  { to: "/dynamic-programming", label: "DP" },
];

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h1 className="header-logo">
            <span className="logo-brace">{"<"}</span>
            <span className="logo-text">ALGO_VIZZ</span>
            <span className="logo-brace">{"/>"}</span>
          </h1>
        </Link>
      </div>
      <nav className="header-nav">
        <ul className="header-list">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  isActive ? "header-link active" : "header-link"
                }
                end={link.to === "/"}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="header-right">
        <Link to="/ide" className="ide-toggle-btn" title="Open IDE Practice">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
          </svg>
          <span className="ide-btn-text">Code</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
