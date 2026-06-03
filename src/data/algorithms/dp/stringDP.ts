import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const stringDPData: AlgorithmModuleData = {
  id: "edit-distance",
  title: "Edit Distance (Levenshtein)",
  category: "Dynamic Programming",
  complexities: {
    time: "O(m \u00d7 n)",
    space: "O(m \u00d7 n)",
  },
  overview: {
    whatIsIt: "Edit Distance (also known as Levenshtein Distance) calculates the minimum number of single-character edits (insertions, deletions, or substitutions) required to change one word into another.",
    whyUseful: "It is the fundamental algorithm behind spell checkers, DNA sequence alignment, and natural language processing techniques for measuring string similarity.",
    whenToUse: "When you need a fuzzy string matching metric, or when evaluating how closely two pieces of text align.",
    realWorldApplications: [
      "Spell checkers (suggesting words with the smallest edit distance).",
      "Bioinformatics (comparing DNA/RNA/Protein sequences).",
      "Speech recognition and machine translation (evaluating output accuracy)."
    ],
    advantages: [
      "Guarantees the absolute minimum number of operations.",
      "Easily adaptable to assign different weights/costs to insert, delete, or replace operations."
    ],
    limitations: [
      "Quadratic time and space complexity O(m*n) makes it slow for extremely long texts (like comparing whole documents). Space can be optimized to O(min(m,n))."
    ],
    example: {
      input: "word1 = 'horse', word2 = 'ros'",
      output: "3",
      explanation: "horse -> rorse (replace 'h' with 'r')\nrorse -> rose (remove 'r')\nrose -> ros (remove 'e')"
    }
  },
  theory: {
    concept: "We build a 2D array `dp` where `dp[i][j]` represents the edit distance between the prefix of `word1` (length i) and the prefix of `word2` (length j).\n\nIf the characters match (`word1[i-1] == word2[j-1]`), no new operation is needed: `dp[i][j] = dp[i-1][j-1]`.\n\nIf they do not match, we take the minimum of 3 possible operations and add 1:\n1. Insert: `dp[i][j-1]`\n2. Delete: `dp[i-1][j]`\n3. Replace: `dp[i-1][j-1]`",
    mathematicalExplanation: "If word1[i-1] == word2[j-1]: dp[i][j] = dp[i-1][j-1]\nElse: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])\nBase cases: dp[i][0] = i (i deletions), dp[0][j] = j (j insertions).",
    cumulativeSums: "",
    visualDiagramData: "   \u2205 r o s\n\u2205  0 1 2 3\nh  1 1 2 3\no  2 2 1 2\nr  3 2 2 2\ns  4 3 3 2\ne  5 4 4 3",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initialize base cases.",
      formula: "dp[i][0] = i, dp[0][j] = j",
      calculation: "Set first row to 0..n and first column to 0..m.",
      stateChange: "Grid edges initialized with insertion/deletion costs."
    },
    {
      stepNumber: 2,
      description: "Match character.",
      formula: "dp[i][j] = dp[i-1][j-1]",
      calculation: "'o' == 'o', copy diagonal.",
      stateChange: "dp[2][2] inherits from dp[1][1]."
    },
    {
      stepNumber: 3,
      description: "Mismatch character.",
      formula: "dp[i][j] = 1 + min(insert, delete, replace)",
      calculation: "'h' != 'r', 1 + min(dp[0][1], dp[1][0], dp[0][0])",
      stateChange: "dp[1][1] = 1 + min(1, 1, 0) = 1 (replace)."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int minDistance(string word1, string word2) {
    int m = word1.length(), n = word2.length();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1));
    
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1[i - 1] == word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + min({dp[i - 1][j], 
                                    dp[i][j - 1], 
                                    dp[i - 1][j - 1]});
            }
        }
    }
    return dp[m][n];
}
`,
    lines: [
      { line: 1, code: "int minDistance(string word1, string word2) {", explanation: "Function definition.", purpose: "Entry point.", variables: ["word1", "word2"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "int m = word1.length(), n = word2.length();", explanation: "Get string lengths.", purpose: "Determine grid bounds.", variables: ["m", "n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "vector<vector<int>> dp(m + 1, vector<int>(n + 1));", explanation: "Create a 2D array of size (m+1) x (n+1).", purpose: "Store edit distances for substrings.", variables: ["dp"], memoryEffect: "Allocates O(m*n) grid", timeComplexity: "O(m*n)" },
      { line: 5, code: "for (int i = 0; i <= m; i++) dp[i][0] = i;", explanation: "Base case: transforming any string to an empty string requires i deletions.", purpose: "Initialize first column.", variables: ["dp", "i"], memoryEffect: "Updates grid", timeComplexity: "O(m)" },
      { line: 6, code: "for (int j = 0; j <= n; j++) dp[0][j] = j;", explanation: "Base case: transforming an empty string to any string requires j insertions.", purpose: "Initialize first row.", variables: ["dp", "j"], memoryEffect: "Updates grid", timeComplexity: "O(n)" },
      { line: 8, code: "for (int i = 1; i <= m; i++) {", explanation: "Iterate over characters of word1.", purpose: "Row iteration.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(m) iterations" },
      { line: 9, code: "for (int j = 1; j <= n; j++) {", explanation: "Iterate over characters of word2.", purpose: "Column iteration.", variables: ["j"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 10, code: "if (word1[i - 1] == word2[j - 1]) {", explanation: "Check if characters match.", purpose: "Determine state transition.", variables: ["word1", "word2"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 11, code: "dp[i][j] = dp[i - 1][j - 1];", explanation: "If match, cost is the same as prefixes without these characters.", purpose: "Zero cost operation.", variables: ["dp", "i", "j"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 12, code: "} else {", explanation: "If mismatch.", purpose: "Handle edits.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 13, code: "dp[i][j] = 1 + min({dp[i - 1][j],", explanation: "Calculate min of Delete (i-1, j)...", purpose: "Find cheapest edit operation.", variables: ["dp"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "dp[i][j - 1],", explanation: "... Insert (i, j-1) ...", purpose: "Find cheapest edit operation.", variables: ["dp"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 15, code: "dp[i - 1][j - 1]});", explanation: "... or Replace (i-1, j-1).", purpose: "Find cheapest edit operation.", variables: ["dp"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 16, code: "}", explanation: "End if/else.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 17, code: "}", explanation: "End inner loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 18, code: "}", explanation: "End outer loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 19, code: "return dp[m][n];", explanation: "Return the distance between the full strings.", purpose: "Outputs answer.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 20, code: "}", explanation: "End function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/string-dp"
};
