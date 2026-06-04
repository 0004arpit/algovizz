import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Link } from "react-router-dom";
import { ideData, IDEAlgorithm } from "../data/ideData";
import "../styles/ide-page.css";

const IDEPage = () => {
  const [selectedAlgo, setSelectedAlgo] = useState<IDEAlgorithm>(ideData[0].algorithms[0]);
  const [language, setLanguage] = useState("cpp");
  // Default code based on selected language and algorithm
  const getDefaultCode = (algo: IDEAlgorithm, lang: string) => {
    return (algo.starterCode && algo.starterCode[lang]) ? algo.starterCode[lang] : "";
  };
  const [code, setCode] = useState(() => getDefaultCode(ideData[0].algorithms[0], "cpp"));
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [executionResults, setExecutionResults] = useState<any[] | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Reset code when algorithm or language changes
  useEffect(() => {
    setCode(getDefaultCode(selectedAlgo, language));
    setExecutionResults(null);
  }, [selectedAlgo, language]);

  const handleRunCode = async (isSubmit = false) => {
    setIsExecuting(true);
    setIsSubmitted(isSubmit);
    setExecutionResults(null);
    setActiveTab("testcases"); // switch to test cases tab to see results

    const testCasesToRun = isSubmit 
      ? selectedAlgo.testCases 
      : selectedAlgo.testCases.filter(tc => !tc.isHidden);

    try {
      const response = await fetch(`http://${window.location.hostname}:3001/api/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          code,
          testCases: testCasesToRun
        })
      });
      const data = await response.json();
      if (data.results) {
        const fixedResults = data.results.map((r: any) => {
          if (!r.passed && !r.error && r.actualOutput !== undefined && r.expectedOutput !== undefined) {
            const normalize = (s: string) => String(s).replace(/\r/g, '').trim();
            if (normalize(r.actualOutput) === normalize(r.expectedOutput)) {
              return { ...r, passed: true, actualOutput: normalize(r.actualOutput) };
            }
          }
          return r;
        });
        setExecutionResults(fixedResults);
      } else {
        setExecutionResults([{ passed: false, error: data.error || 'Unknown Error' }]);
      }
    } catch (err) {
      console.error("Execution failed", err);
      setExecutionResults([{ passed: false, error: 'Failed to connect to execution server' }]);
    } finally {
      setIsExecuting(false);
    }
  };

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
          <button className="ide-run-btn" onClick={() => handleRunCode(false)} disabled={isExecuting}>
            {isExecuting && !isSubmitted ? "Running..." : "Run"}
          </button>
          <button className="ide-submit-btn" onClick={() => handleRunCode(true)} disabled={isExecuting}>
            {isExecuting && isSubmitted ? "Submitting..." : "Submit"}
          </button>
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
                
                {isSubmitted && executionResults && executionResults.length > 0 && executionResults.every(r => r.passed) && (
                  <div className="success-banner" style={{ background: '#22c55e22', color: '#4ade80', padding: '12px', borderRadius: '8px', marginBottom: '16px', border: '1px solid #22c55e' }}>
                    <strong>Success!</strong> {executionResults.length}/{executionResults.length} Test Cases Passed!
                  </div>
                )}

                {(isSubmitted ? selectedAlgo.testCases : selectedAlgo.testCases.filter(tc => !tc.isHidden)).map((tc, idx) => {
                  const res = executionResults ? executionResults[idx] : null;
                  return (
                    <div key={idx} className="testcase-card">
                      <div className="tc-header flex-between">
                        <span>Case {idx + 1} {tc.isHidden ? "(Hidden)" : ""}</span>
                        {res && (
                          <span className={`status-badge ${res.passed ? 'passed' : 'failed'}`}>
                            {res.passed ? 'Passed' : 'Failed'}
                          </span>
                        )}
                      </div>
                      <div className="tc-body">
                        {tc.isHidden ? (
                          <div className="tc-value" style={{ color: '#888', fontStyle: 'italic' }}>Hidden Test Case</div>
                        ) : (
                          <>
                            <div className="tc-label">Input:</div>
                            <div className="tc-value">{tc.input}</div>
                            <div className="tc-label">Expected Output:</div>
                            <div className="tc-value">{tc.expectedOutput}</div>
                          </>
                        )}
                        {res && !res.passed && (
                          <>
                            <div className="tc-label">Actual Output:</div>
                            <div className="tc-value error">{res.actualOutput || res.error || "No Output"}</div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
                {executionResults && executionResults.length === 1 && executionResults[0].error && !selectedAlgo.testCases[0] && (
                   <div className="testcase-card">
                     <div className="tc-header flex-between">
                        <span>Execution Error</span>
                        <span className="status-badge failed">Failed</span>
                     </div>
                     <div className="tc-body">
                        <div className="tc-value error">{executionResults[0].error}</div>
                     </div>
                   </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Code Editor */}
        <div className="ide-right-pane">
          <div className="ide-pane-header flex-between">
            <select className="ide-lang-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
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
