import { useEffect, useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { allAlgorithms } from "../data/allAlgorithms";
import "../styles/header.css";

const Header = () => {
  const [darkMode, setDarkMode] = useState(true);
  const location = useLocation();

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

  const currentAlgo = useMemo(() => {
    return allAlgorithms.find(algo => location.pathname.includes(algo.id));
  }, [location.pathname]);

  return (
    <header className={`header ${currentAlgo ? "compact" : ""}`}>
      <div className="header-left">
        {currentAlgo ? (
          <>
            <h1>{currentAlgo.title} Visualizer</h1>
            {currentAlgo.complexities ? (
              <p>
                Time Complexity: {currentAlgo.complexities.time} | Space Complexity: {currentAlgo.complexities.space}
              </p>
            ) : null}
          </>
        ) : (
          <>
            <h1>Algorithm Visualizer</h1>
            <p>Interactive learning through visualization</p>
          </>
        )}
      </div>

      <div className="header-right">
        {!currentAlgo && (
          <div className="search-wrapper">
            <input
              type="search"
              placeholder="Search algorithms..."
              aria-label="Search algorithms"
            />
          </div>
        )}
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
