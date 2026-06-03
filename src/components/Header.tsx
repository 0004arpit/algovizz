import { useEffect, useState } from "react";
import "../styles/header.css";

const Header = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) {
      const isDark = saved === "true";
      setDarkMode(isDark);
      document.documentElement.classList.toggle("dark", isDark);
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  return (
    <header className="header">
      <div className="header-left">
        <h1>Algorithm Visualizer</h1>
        <p>Interactive learning through visualization</p>
      </div>

      <div className="header-right">
        <div className="search-wrapper">
          <input
            type="search"
            placeholder="Search algorithms..."
            aria-label="Search algorithms"
          />
        </div>
        <button
          type="button"
          className="dark-toggle"
          onClick={() => setDarkMode((state) => !state)}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
};

export default Header;
