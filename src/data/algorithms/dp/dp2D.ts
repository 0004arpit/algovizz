import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const dp2DData: AlgorithmModuleData = {
  id: "2d-dp",
  title: "Longest Common Subsequence",
  category: "Dynamic Programming",
  complexities: {
    time: "O(m \u00d7 n)",
    space: "O(m \u00d7 n)",
  },
  overview: {
    whatIsIt: "The Longest Common Subsequence (LCS) problem is finding the longest subsequence common to all sequences in a set of sequences (often just two sequences). It differs from the longest common substring: unlike substrings, subsequences are not required to occupy consecutive positions within the original sequences.",
    whyUseful: "LCS is a classic 2D Dynamic Programming problem that teaches grid tabulation. It forms the basis of many string comparison algorithms.",
    whenToUse: "When you need to measure the similarity between two sequences, such as DNA sequences, or text files.",
    realWorldApplications: [
      "Version control systems (diff utilities like 'git diff' use LCS to find inserted/deleted lines).",
      "Bioinformatics (DNA sequence alignment).",
      "Plagiarism detection."
    ],
    advantages: [
      "Provides an exact optimal answer.",
      "The DP table can be traced backward to reconstruct the actual subsequence."
    ],
    limitations: [
      "Requires O(m*n) time and space. While space can be optimized to O(min(m, n)) if we only need the length, reconstructing the path requires the full table."
    ],
    example: {
      input: "text1 = 'abcde', text2 = 'ace'",
      output: "3",
      explanation: "The longest common subsequence is 'ace' and its length is 3."
    }
  },
  theory: {
    concept: "We build a 2D DP array `dp` where `dp[i][j]` represents the length of the LCS of `text1[0..i-1]` and `text2[0..j-1]`.\n\nIf the characters match (`text1[i-1] == text2[j-1]`), we add 1 to the result of the previous prefixes: `dp[i][j] = dp[i-1][j-1] + 1`.\n\nIf they don't match, we take the maximum LCS by either ignoring the current character of text1 or ignoring the current character of text2: `dp[i][j] = max(dp[i-1][j], dp[i][j-1])`.",
    mathematicalExplanation: "dp[i][j] = dp[i-1][j-1] + 1  if text1[i-1] == text2[j-1]\ndp[i][j] = max(dp[i-1][j], dp[i][j-1]) otherwise",
    cumulativeSums: "",
    visualDiagramData: "Grid DP Tabulation:\n  \u2205 a c e\n\u2205 0 0 0 0\na 0 1 1 1\nb 0 1 1 1\nc 0 1 2 2\nd 0 1 2 2\ne 0 1 2 3",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initialize a 2D array with 0s.",
      formula: "dp[i][0] = 0, dp[0][j] = 0",
      calculation: "Create grid of size (m+1) x (n+1)",
      stateChange: "Grid is filled with 0s for base cases."
    },
    {
      stepNumber: 2,
      description: "Compare characters.",
      formula: "text1[i-1] == text2[j-1] ?",
      calculation: "'a' == 'a'",
      stateChange: "dp[1][1] = dp[0][0] + 1 = 1"
    },
    {
      stepNumber: 3,
      description: "Mismatch.",
      formula: "dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
      calculation: "'b' != 'a', dp[2][1] = max(0, 1) = 1",
      stateChange: "dp[2][1] inherits previous max."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int longestCommonSubsequence(string text1, string text2) {
    int m = text1.length();
    int n = text2.length();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    return dp[m][n];
}
`,
    lines: [
      { line: 1, code: "int longestCommonSubsequence(string text1, string text2) {", explanation: "Function definition.", purpose: "Entry point.", variables: ["text1", "text2"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "int m = text1.length();", explanation: "Get length of first string.", purpose: "Determine grid rows.", variables: ["m"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "int n = text2.length();", explanation: "Get length of second string.", purpose: "Determine grid cols.", variables: ["n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 4, code: "vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));", explanation: "Create a 2D DP table of size (m+1) x (n+1) initialized to 0.", purpose: "Store subproblem results.", variables: ["dp"], memoryEffect: "Allocates O(m*n) grid", timeComplexity: "O(m*n)" },
      { line: 6, code: "for (int i = 1; i <= m; i++) {", explanation: "Iterate through each character of text1.", purpose: "Row iteration.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(m) iterations" },
      { line: 7, code: "for (int j = 1; j <= n; j++) {", explanation: "Iterate through each character of text2.", purpose: "Column iteration.", variables: ["j"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 8, code: "if (text1[i - 1] == text2[j - 1]) {", explanation: "Check if the current characters match.", purpose: "Determine recurrence path.", variables: ["text1", "text2"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 9, code: "dp[i][j] = dp[i - 1][j - 1] + 1;", explanation: "If they match, add 1 to the LCS of the prefixes without these characters.", purpose: "Extend the LCS sequence.", variables: ["dp", "i", "j"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 10, code: "} else {", explanation: "If characters do not match.", purpose: "Alternative path.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 11, code: "dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);", explanation: "Take the maximum LCS possible by excluding either the current character of text1 or text2.", purpose: "Propagate max sequence length.", variables: ["dp", "i", "j"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 12, code: "}", explanation: "End if.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 13, code: "}", explanation: "End inner loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "}", explanation: "End outer loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 16, code: "return dp[m][n];", explanation: "Return the final cell value containing the LCS of both full strings.", purpose: "Outputs final answer.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 17, code: "}", explanation: "End function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/2d-dp"
};
