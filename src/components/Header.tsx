import { useEffect, useState } from "react";
import "../styles/header.css";

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <header className="header">
      <div className="brand-block">
        <p className="breadcrumb">Algorithm Visualizer</p>
        <h1>Explore algorithms with confidence</h1>
      </div>

      <div className="header-actions">
        <div className="search-wrapper">
          <input
            type="search"
            placeholder="Search algorithms"
            aria-label="Search algorithms"
          />
        </div>
        <button
          type="button"
          className="dark-toggle"
          onClick={() => setDarkMode((state) => !state)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </header>
  );
};

export default Header;
