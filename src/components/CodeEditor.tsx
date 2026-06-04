import Editor from "@monaco-editor/react";
import { useState, useEffect } from "react";
import "../styles/code-editor.css";

interface CodeEditorProps {
  onClose: () => void;
}

const templates: Record<string, string> = {
  javascript: "// Write your JavaScript code here\n\nfunction solve() {\n  console.log('Hello World');\n}\n\nsolve();",
  typescript: "// Write your TypeScript code here\n\nfunction solve(): void {\n  console.log('Hello World');\n}\n\nsolve();",
  python: "# Write your Python code here\n\ndef solve():\n    print('Hello World')\n\nif __name__ == '__main__':\n    solve()",
  java: "// Write your Java code here\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello World\");\n    }\n}",
  cpp: "// Write your C++ code here\n#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello World\" << endl;\n    return 0;\n}"
};

const CodeEditor = ({ onClose }: CodeEditorProps) => {
  const [language, setLanguage] = useState("cpp");
  const [code, setCode] = useState(templates["cpp"]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [output, setOutput] = useState("");

  useEffect(() => {
    setCode(templates[language] || "");
    setOutput("");
  }, [language]);

  const handleRunCode = async () => {
    setIsExecuting(true);
    setOutput("Running...");
    try {
      const response = await fetch(`http://${window.location.hostname}:3001/api/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          code,
          testCases: [{ input: "", expectedOutput: "IGNORE" }] // dummy testcase to just get stdout
        })
      });
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        setOutput(data.results[0].actualOutput || data.results[0].error || "No Output");
      } else {
        setOutput(data.error || "Unknown Error");
      }
    } catch (err) {
      setOutput("Failed to connect to execution server");
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="code-editor-panel" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="code-editor-header">
        <div className="code-editor-actions">
          <select 
            className="language-select" 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="cpp">C++</option>
          </select>
          <button className="run-btn" onClick={handleRunCode} disabled={isExecuting}>
            {isExecuting ? "Running..." : "Run Code"}
          </button>
        </div>
        <button className="close-editor-btn" onClick={onClose} aria-label="Close Editor">
          &times;
        </button>
      </div>
      <div className="editor-container" style={{ flex: 1 }}>
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'Fira Code', Consolas, monospace",
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            padding: { top: 16 }
          }}
        />
      </div>
      {output && (
        <div style={{ height: '150px', backgroundColor: '#1e1e1e', borderTop: '1px solid #333', padding: '10px', color: '#ccc', fontFamily: 'monospace', overflowY: 'auto', whiteSpace: 'pre-wrap' }}>
          <div style={{ color: '#858585', fontSize: '0.8rem', marginBottom: '4px', textTransform: 'uppercase' }}>Output</div>
          {output}
        </div>
      )}
    </div>
  );
};

export default CodeEditor;
