import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const intervalDPData: AlgorithmModuleData = {
  id: "interval-dp",
  title: "Matrix Chain Multiplication",
  category: "Dynamic Programming",
  complexities: {
    time: "O(n^3)",
    space: "O(n^2)",
  },
  overview: {
    whatIsIt: "Matrix Chain Multiplication determines the most efficient way to multiply a given sequence of matrices. The problem is not actually to perform the multiplications, but merely to decide the sequence of the matrix multiplications involved.",
    whyUseful: "It is the classic example of Interval DP, where the DP state represents an interval or subsegment of the sequence (from index i to j), and we try to split this interval at every possible point k.",
    whenToUse: "When solving problems that involve grouping, partitioning, or combining a sequence of items where the cost of combining depends on the results of the sub-groupings.",
    realWorldApplications: [
      "Optimizing query plans in relational databases (join order optimization).",
      "Computer graphics (chaining affine transformations).",
      "Compilers optimizing mathematical expressions."
    ],
    advantages: [
      "Transforms an exponential O(Catalan number) brute force approach into a polynomial O(n^3) DP approach."
    ],
    limitations: [
      "O(n^3) time complexity can still be slow for very long sequences of matrices. (Though an advanced O(n log n) algorithm exists by Hu and Shing, it is extremely complex and rarely used in practice)."
    ],
    example: {
      input: "arr = [10, 20, 30, 40, 30]",
      output: "30000",
      explanation: "Matrices: A(10x20), B(20x30), C(30x40), D(40x30).\nOptimal parenthesization is ((A*B)*C)*D or (A*(B*C))*D. Minimum cost is 30,000 operations."
    }
  },
  theory: {
    concept: "We build a 2D array `dp[i][j]` representing the minimum cost to multiply matrices from index `i` to `j`.\n\nThe cost of multiplying two matrices of dimensions `(p x q)` and `(q x r)` is `p * q * r`.\n\nTo find `dp[i][j]`, we try all possible split points `k` between `i` and `j-1`. The cost will be:\n`Cost = dp[i][k] + dp[k+1][j] + (arr[i-1] * arr[k] * arr[j])`\nWe take the minimum cost over all possible `k`.",
    mathematicalExplanation: "dp[i][j] = 0 if i == j\ndp[i][j] = min_{i \u2264 k < j} (dp[i][k] + dp[k+1][j] + arr[i-1]*arr[k]*arr[j])",
    cumulativeSums: "",
    visualDiagramData: "Since intervals must be processed in increasing order of length, we fill the DP table diagonally.",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initialize base cases (length 1).",
      formula: "dp[i][i] = 0",
      calculation: "A single matrix costs 0 to multiply.",
      stateChange: "Main diagonal of dp is 0."
    },
    {
      stepNumber: 2,
      description: "Intervals of length 2.",
      formula: "dp[1][2] = dp[1][1] + dp[2][2] + arr[0]*arr[1]*arr[2]",
      calculation: "For A*B (10x20 and 20x30), cost = 0 + 0 + 10*20*30 = 6000",
      stateChange: "dp[1][2] = 6000."
    },
    {
      stepNumber: 3,
      description: "Intervals of length 3.",
      formula: "dp[1][3] = min(split at 1, split at 2)",
      calculation: "Split 1: A*(B*C) -> dp[1][1] + dp[2][3] + 10*20*40\nSplit 2: (A*B)*C -> dp[1][2] + dp[3][3] + 10*30*40",
      stateChange: "Minimum of splits becomes dp[1][3]."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int matrixChainOrder(vector<int>& arr) {
    int n = arr.size();
    vector<vector<int>> dp(n, vector<int>(n, 0));
    
    // length is the chain length
    for (int length = 2; length < n; length++) {
        for (int i = 1; i < n - length + 1; i++) {
            int j = i + length - 1;
            dp[i][j] = INT_MAX;
            
            // k is the split point
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + 
                           arr[i - 1] * arr[k] * arr[j];
                if (cost < dp[i][j]) {
                    dp[i][j] = cost;
                }
            }
        }
    }
    return dp[1][n - 1];
}
`,
    lines: [
      { line: 1, code: "int matrixChainOrder(vector<int>& arr) {", explanation: "Function definition.", purpose: "Entry point.", variables: ["arr"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "int n = arr.size();", explanation: "Number of dimensions (n-1 matrices).", purpose: "Matrix count.", variables: ["n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "vector<vector<int>> dp(n, vector<int>(n, 0));", explanation: "2D DP table initialized to 0.", purpose: "dp[i][j] stores min cost for multiplying matrices i through j.", variables: ["dp"], memoryEffect: "Allocates O(n^2) grid", timeComplexity: "O(n^2)" },
      { line: 5, code: "for (int length = 2; length < n; length++) {", explanation: "Iterate over subchain lengths from 2 to n-1.", purpose: "Process intervals by increasing length (Interval DP).", variables: ["length"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 6, code: "for (int i = 1; i < n - length + 1; i++) {", explanation: "Iterate over all possible starting indices i for the given length.", purpose: "Fix starting point of interval.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 7, code: "int j = i + length - 1;", explanation: "Calculate the ending index j of the interval.", purpose: "Fix ending point of interval.", variables: ["j"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 8, code: "dp[i][j] = INT_MAX;", explanation: "Initialize the cost to infinity.", purpose: "Prepare for finding the minimum.", variables: ["dp"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 10, code: "for (int k = i; k < j; k++) {", explanation: "Iterate over all possible split points k between i and j.", purpose: "Try all partitions of the interval.", variables: ["k"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 11, code: "int cost = dp[i][k] + dp[k + 1][j] +", explanation: "Cost = cost of left part + cost of right part...", purpose: "Calculate combination cost.", variables: ["cost"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 12, code: "arr[i - 1] * arr[k] * arr[j];", explanation: "... + cost of multiplying the resulting two matrices.", purpose: "Matrix multiplication cost formula.", variables: ["arr"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 13, code: "if (cost < dp[i][j]) {", explanation: "Check if this split point gives a lower cost.", purpose: "Find minimum.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "dp[i][j] = cost;", explanation: "Update the minimum cost for the interval [i, j].", purpose: "Store best subproblem solution.", variables: ["dp"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 15, code: "}", explanation: "End if.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 16, code: "}", explanation: "End k loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 17, code: "}", explanation: "End i loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 18, code: "}", explanation: "End length loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 19, code: "return dp[1][n - 1];", explanation: "Return the min cost to multiply the entire chain from matrix 1 to n-1.", purpose: "Outputs final answer.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 20, code: "}", explanation: "End function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/interval-dp"
};
