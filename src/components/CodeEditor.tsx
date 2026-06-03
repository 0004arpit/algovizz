import Editor from "@monaco-editor/react";
import { useState } from "react";
import "../styles/code-editor.css";

interface CodeEditorProps {
  onClose: () => void;
}

const CodeEditor = ({ onClose }: CodeEditorProps) => {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(
    "// Welcome to AlgoVizz Code Editor\n// Write your algorithm here!\n\nfunction example() {\n  console.log('Hello World');\n}\n"
  );

  return (
    <div className="code-editor-panel">
      <div className="code-editor-header">
        <div className="code-editor-actions">
          <select 
            className="language-select" 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>
          <button className="run-btn">Run Code</button>
        </div>
        <button className="close-editor-btn" onClick={onClose} aria-label="Close Editor">
          &times;
        </button>
      </div>
      <div className="editor-container">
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
    </div>
  );
};

export default CodeEditor;
