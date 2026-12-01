/// <reference types="vite/client" />

const API_BASE = (import.meta.env.VITE_API_URL || "http://127.0.0.1:3901").replace(/\/+$/, "");

export interface ExecuteTestCase {
  input: string;
  expectedOutput: string;
}

export interface ExecuteResult {
  passed?: boolean;
  actualOutput?: string;
  expectedOutput?: string;
  error?: string;
}

export interface ExecuteResponse {
  results?: ExecuteResult[];
  error?: string;
}

/**
 * Sends code and test cases to the configured execution server.
 */
export async function executeCode(
  language: string,
  code: string,
  testCases: ExecuteTestCase[]
): Promise<ExecuteResponse> {
  try {
    const response = await fetch(`${API_BASE}/api/execute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language, code, testCases }),
    });
    return (await response.json()) as ExecuteResponse;
  } catch {
    return {
      error:
        "Execution server unreachable. Run `npm run dev` locally to execute code, or configure VITE_API_URL to a sandboxed runner.",
    };
  }
}
