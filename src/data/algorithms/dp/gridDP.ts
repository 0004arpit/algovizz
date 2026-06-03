import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const gridDPData: AlgorithmModuleData = {
  id: "unique-paths",
  title: "Unique Paths",
  category: "Dynamic Programming",
  complexities: {
    time: "O(m \u00d7 n)",
    space: "O(m \u00d7 n) or O(n)",
  },
  overview: {
    whatIsIt: "Unique Paths is a grid-based Dynamic Programming problem. A robot is located at the top-left corner of an m x n grid and wants to reach the bottom-right corner. It can only move either down or right at any point in time. The algorithm calculates the total number of unique paths.",
    whyUseful: "It introduces 2D DP tabulation where the state depends on coordinates. It bridges combinatorics and algorithmic state transitions.",
    whenToUse: "When calculating path counts, probabilities on a grid, or solving matrix-based optimization problems like Minimum Path Sum.",
    realWorldApplications: [
      "Grid routing in circuit design.",
      "Robot navigation and motion planning constraints.",
      "Counting combinatorial possibilities in discrete mathematics."
    ],
    advantages: [
      "Extremely intuitive visual representation.",
      "O(n) space optimization is trivial since we only need the current and previous row."
    ],
    limitations: [
      "Without obstacles, this can be solved in O(1) time and space using the Binomial Coefficient formula: C(m+n-2, n-1). However, the DP approach easily scales to handle obstacles."
    ],
    example: {
      input: "m = 3, n = 2",
      output: "3",
      explanation: "From (0,0) to (2,1), the 3 paths are: \n1. Right -> Down -> Down\n2. Down -> Down -> Right\n3. Down -> Right -> Down"
    }
  },
  theory: {
    concept: "We create a 2D array `dp` where `dp[i][j]` represents the number of unique paths to reach cell (i, j).\n\nSince the robot can only arrive from above or from the left, the number of paths to `(i, j)` is exactly the sum of the paths to `(i-1, j)` and `(i, j-1)`.",
    mathematicalExplanation: "dp[i][j] = dp[i-1][j] + dp[i][j-1]\nBase case: dp[0][0] = 1, and the first row/column are all 1s since there's only one way to move purely right or purely down.",
    cumulativeSums: "",
    visualDiagramData: "Grid DP Tabulation (3x3):\n1 1 1\n1 2 3\n1 3 6",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initialize a 2D grid with 1s in the first row and first column.",
      formula: "dp[i][0] = 1, dp[0][j] = 1",
      calculation: "Set edges to 1.",
      stateChange: "Grid initialized."
    },
    {
      stepNumber: 2,
      description: "Calculate inner cell (1, 1).",
      formula: "dp[1][1] = dp[0][1] + dp[1][0]",
      calculation: "dp[1][1] = 1 + 1 = 2",
      stateChange: "dp[1][1] becomes 2."
    },
    {
      stepNumber: 3,
      description: "Calculate inner cell (1, 2).",
      formula: "dp[1][2] = dp[0][2] + dp[1][1]",
      calculation: "dp[1][2] = 1 + 2 = 3",
      stateChange: "dp[1][2] becomes 3."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int uniquePaths(int m, int n) {
    vector<vector<int>> dp(m, vector<int>(n, 1));
    
    for (int i = 1; i < m; i++) {
        for (int j = 1; j < n; j++) {
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
        }
    }
    
    return dp[m - 1][n - 1];
}
`,
    lines: [
      { line: 1, code: "int uniquePaths(int m, int n) {", explanation: "Function definition.", purpose: "Entry point.", variables: ["m", "n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "vector<vector<int>> dp(m, vector<int>(n, 1));", explanation: "Create an m x n 2D array initialized to 1.", purpose: "Sets up the DP table and automatically handles the base cases (first row and column are 1).", variables: ["dp", "m", "n"], memoryEffect: "Allocates O(m*n) grid", timeComplexity: "O(m*n)" },
      { line: 4, code: "for (int i = 1; i < m; i++) {", explanation: "Loop over rows starting from 1 (skipping base case row).", purpose: "Row iteration.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(m) iterations" },
      { line: 5, code: "for (int j = 1; j < n; j++) {", explanation: "Loop over columns starting from 1 (skipping base case column).", purpose: "Column iteration.", variables: ["j"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 6, code: "dp[i][j] = dp[i - 1][j] + dp[i][j - 1];", explanation: "The number of paths to the current cell is the sum of paths from the cell above and the cell to the left.", purpose: "Computes the recurrence relation.", variables: ["dp", "i", "j"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 7, code: "}", explanation: "End inner loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 8, code: "}", explanation: "End outer loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 10, code: "return dp[m - 1][n - 1];", explanation: "Return the value at the bottom-right corner.", purpose: "Outputs final answer.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 11, code: "}", explanation: "End function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/grid-dp"
};
