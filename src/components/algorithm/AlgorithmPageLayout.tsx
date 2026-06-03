import React from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { AlgorithmModuleData } from "../../types/AlgorithmModule";
import "../../styles/algorithm-module.css";

interface AlgorithmPageLayoutProps {
  data: AlgorithmModuleData;
}

const AlgorithmPageLayout: React.FC<AlgorithmPageLayoutProps> = ({ data }) => {
  const location = useLocation();
  const basePath = `/arrays/${data.id}`;

  return (
    <div className="algo-module-container">
      <div className="algo-module-header">
        <div className="algo-module-title-section">
          <span className="algo-category">{data.category}</span>
          <h1 className="algo-title">{data.title}</h1>
        </div>
        <nav className="algo-module-nav">
          <NavLink to={`${basePath}/overview`} className={({ isActive }) => `algo-nav-link ${isActive || location.pathname === basePath ? 'active' : ''}`}>
            Overview
          </NavLink>
          <NavLink to={`${basePath}/theory`} className={({ isActive }) => `algo-nav-link ${isActive ? 'active' : ''}`}>
            Theory
          </NavLink>
          <NavLink to={`${basePath}/dry-run`} className={({ isActive }) => `algo-nav-link ${isActive ? 'active' : ''}`}>
            Dry Run
          </NavLink>
          <NavLink to={`${basePath}/code`} className={({ isActive }) => `algo-nav-link ${isActive ? 'active' : ''}`}>
            Code Explanation
          </NavLink>
          <NavLink to={`${basePath}/visualizer`} className={({ isActive }) => `algo-nav-link ${isActive ? 'active' : ''}`}>
            Visualizer
          </NavLink>
        </nav>
      </div>
      <div className="algo-module-content">
        <Outlet context={data} />
      </div>
    </div>
  );
};

export default AlgorithmPageLayout;
