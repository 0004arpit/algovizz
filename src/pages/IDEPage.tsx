import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Link } from "react-router-dom";
import { ideData, IDEAlgorithm } from "../data/ideData";
import "../styles/ide-page.css";

const IDEPage = () => {
  const [selectedAlgo, setSelectedAlgo] = useState<IDEAlgorithm>(ideData[0].algorithms[0]);
  const [code, setCode] = useState(selectedAlgo.starterCode);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [language, setLanguage] = useState("javascript");
  const [activeTab, setActiveTab] = useState("description");

  // Reset code when algorithm changes
  useEffect(() => {
    setCode(selectedAlgo.starterCode);
  }, [selectedAlgo]);

  const handleSelectAlgo = (algo: IDEAlgorithm) => {
    setSelectedAlgo(algo);
    setIsDrawerOpen(false);
    setActiveTab("description");
  };

  return (
    <div className="ide-page-container">
      {/* Top Navbar for IDE */}
      <nav className="ide-navbar">
        <div className="ide-nav-left">
          <Link to="/" className="ide-home-link">
            <span className="logo-brace">{"<"}</span>
            <span className="logo-text">ALGO_VIZZ</span>
            <span className="logo-brace">{"/>"}</span>
          </Link>
          <span className="ide-divider">|</span>
          <span className="ide-title">Practice IDE</span>
        </div>
        <div className="ide-nav-center">
          <button className="problem-selector-btn" onClick={() => setIsDrawerOpen(true)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            Problem List
          </button>
        </div>
        <div className="ide-nav-right">
          <button className="ide-run-btn">Run</button>
          <button className="ide-submit-btn">Submit</button>
        </div>
      </nav>

      {/* Main Split Layout */}
      <div className="ide-main-layout">
        
        {/* Left Pane: Description & Test Cases */}
        <div className="ide-left-pane">
          <div className="ide-pane-header">
            <button 
              className={`ide-tab-btn ${activeTab === "description" ? "active" : ""}`}
              onClick={() => setActiveTab("description")}
            >
              Description
            </button>
            <button 
              className={`ide-tab-btn ${activeTab === "testcases" ? "active" : ""}`}
              onClick={() => setActiveTab("testcases")}
            >
              Test Cases
            </button>
          </div>
          
          <div className="ide-pane-content">
            {activeTab === "description" && (
              <div className="ide-description-tab">
                <h1 className="problem-title">{selectedAlgo.title}</h1>
                <div className="problem-description">
                  {selectedAlgo.description.split('\\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === "testcases" && (
              <div className="ide-testcases-tab">
                <h3>Test Cases</h3>
                {selectedAlgo.testCases.map((tc, idx) => (
                  <div key={idx} className="testcase-card">
                    <div className="tc-header">Case {idx + 1}</div>
                    <div className="tc-body">
                      <div className="tc-label">Input:</div>
                      <div className="tc-value">{tc.input}</div>
                      <div className="tc-label">Expected Output:</div>
                      <div className="tc-value">{tc.expectedOutput}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Code Editor */}
        <div className="ide-right-pane">
          <div className="ide-pane-header flex-between">
            <select className="ide-lang-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
            </select>
          </div>
          <div className="ide-editor-wrapper">
            <Editor
              height="100%"
              language={language}
              theme="vs-dark"
              value={code}
              onChange={(val) => setCode(val || "")}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "'Fira Code', Consolas, monospace",
                scrollBeyondLastLine: false,
                padding: { top: 16 }
              }}
            />
          </div>
        </div>
      </div>

      {/* Right Drawer for Algorithm Selection */}
      <div className={`ide-algorithms-drawer ${isDrawerOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <h2>Select Problem</h2>
          <button className="close-drawer-btn" onClick={() => setIsDrawerOpen(false)}>&times;</button>
        </div>
        <div className="drawer-content">
          {ideData.map((category) => (
            <div key={category.category} className="drawer-category">
              <h3>{category.category}</h3>
              <ul className="drawer-algo-list">
                {category.algorithms.map((algo) => (
                  <li key={algo.id}>
                    <button 
                      className={`drawer-algo-btn ${selectedAlgo.id === algo.id ? "active" : ""}`}
                      onClick={() => handleSelectAlgo(algo)}
                    >
                      {algo.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
      {/* Drawer Overlay */}
      {isDrawerOpen && (
        <div className="drawer-overlay" onClick={() => setIsDrawerOpen(false)}></div>
      )}
    </div>
  );
};

export default IDEPage;
