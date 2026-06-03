import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const knapsackDPData: AlgorithmModuleData = {
  id: "knapsack-dp",
  title: "0/1 Knapsack",
  category: "Dynamic Programming",
  complexities: {
    time: "O(n \u00d7 W)",
    space: "O(n \u00d7 W) or O(W)",
  },
  overview: {
    whatIsIt: "The 0/1 Knapsack problem is a combinatorial optimization problem. Given a set of items, each with a weight and a value, determine the number of each item to include in a collection so that the total weight is less than or equal to a given limit and the total value is as large as possible. '0/1' means you either take an item completely or leave it (no fractions).",
    whyUseful: "It is the canonical example of a problem that cannot be solved with a greedy approach (which fails for 0/1) but can be solved optimally with Dynamic Programming.",
    whenToUse: "When you have a limited capacity/budget and need to select a subset of items to maximize profit/value.",
    realWorldApplications: [
      "Resource allocation with financial constraints.",
      "Cargo loading and shipping logistics.",
      "Daily fantasy sports roster selection (salary cap)."
    ],
    advantages: [
      "Provides exact optimal solutions for a problem that is NP-Complete in the general case.",
      "Pseudo-polynomial time complexity makes it fast for reasonable capacity limits."
    ],
    limitations: [
      "Time and space depend on the capacity W. If W is extremely large (e.g., a billion), the DP array becomes too large to fit in memory or compute in reasonable time."
    ],
    example: {
      input: "capacity = 5, weights = [1, 2, 3], values = [60, 100, 120]",
      output: "220",
      explanation: "Take item 2 (weight 2, value 100) and item 3 (weight 3, value 120). Total weight = 5. Total value = 220."
    }
  },
  theory: {
    concept: "We build a 2D array `dp[i][w]` where `i` represents considering the first `i` items, and `w` represents the current capacity limit.\n\nFor each item, we have two choices:\n1. Skip the item: The max value is `dp[i-1][w]`.\n2. Take the item (if it fits): The max value is `values[i-1] + dp[i-1][w - weights[i-1]]`.\n\nWe take the maximum of these two choices.",
    mathematicalExplanation: "dp[i][w] = dp[i-1][w]  (if weights[i-1] > w)\ndp[i][w] = max(dp[i-1][w], values[i-1] + dp[i-1][w - weights[i-1]])  (if weights[i-1] \u2264 w)",
    cumulativeSums: "",
    visualDiagramData: "Rows: items, Cols: capacity (0 to W)\n   0 1  2   3   4   5\n0  0 0  0   0   0   0\n1  0 60 60  60  60  60\n2  0 60 100 160 160 160\n3  0 60 100 160 180 220",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initialize base cases.",
      formula: "dp[0][w] = 0, dp[i][0] = 0",
      calculation: "Set first row and first column to 0.",
      stateChange: "Grid initialized."
    },
    {
      stepNumber: 2,
      description: "Process item 1 (weight 1, value 60).",
      formula: "if (w >= 1) dp[1][w] = max(0, 60 + dp[0][w-1])",
      calculation: "For w=1..5, dp[1][w] = 60.",
      stateChange: "Row 1 becomes [0, 60, 60, 60, 60, 60]."
    },
    {
      stepNumber: 3,
      description: "Process item 2 (weight 2, value 100) at capacity 3.",
      formula: "dp[2][3] = max(dp[1][3], 100 + dp[1][3-2])",
      calculation: "max(60, 100 + dp[1][1]) = max(60, 100 + 60) = 160.",
      stateChange: "dp[2][3] becomes 160."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int knapsack(int W, vector<int>& weights, vector<int>& values) {
    int n = weights.size();
    vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));
    
    for (int i = 1; i <= n; i++) {
        for (int w = 1; w <= W; w++) {
            if (weights[i - 1] <= w) {
                dp[i][w] = max(dp[i - 1][w], 
                               values[i - 1] + dp[i - 1][w - weights[i - 1]]);
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }
    
    return dp[n][W];
}
`,
    lines: [
      { line: 1, code: "int knapsack(int W, vector<int>& weights, vector<int>& values) {", explanation: "Function definition.", purpose: "Entry point.", variables: ["W", "weights", "values"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "int n = weights.size();", explanation: "Get number of items.", purpose: "Determine grid rows.", variables: ["n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));", explanation: "Create a 2D DP table of size (n+1) x (W+1) initialized to 0.", purpose: "Store maximum values for subsets of items and capacities.", variables: ["dp"], memoryEffect: "Allocates O(n*W) grid", timeComplexity: "O(n*W)" },
      { line: 5, code: "for (int i = 1; i <= n; i++) {", explanation: "Iterate through each item.", purpose: "Row iteration.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 6, code: "for (int w = 1; w <= W; w++) {", explanation: "Iterate through every possible capacity from 1 to W.", purpose: "Column iteration.", variables: ["w"], memoryEffect: "None", timeComplexity: "O(W) iterations" },
      { line: 7, code: "if (weights[i - 1] <= w) {", explanation: "Check if the current item can fit in the knapsack of capacity w.", purpose: "Determine if taking the item is a valid choice.", variables: ["weights", "i", "w"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 8, code: "dp[i][w] = max(dp[i - 1][w],", explanation: "The max value is either skipping the item...", purpose: "Calculate max profit.", variables: ["dp", "i", "w"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 9, code: "values[i - 1] + dp[i - 1][w - weights[i - 1]]);", explanation: "...or taking the item and adding its value to the max value of the remaining capacity.", purpose: "Calculate max profit.", variables: ["values", "weights", "dp"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 10, code: "} else {", explanation: "If the item is too heavy.", purpose: "Alternative path.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 11, code: "dp[i][w] = dp[i - 1][w];", explanation: "We must skip it. Inherit the value from the row above.", purpose: "Propagate previous state.", variables: ["dp", "i", "w"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 12, code: "}", explanation: "End if.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 13, code: "}", explanation: "End inner loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "}", explanation: "End outer loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 16, code: "return dp[n][W];", explanation: "Return the bottom-right cell which holds the answer for all items and full capacity W.", purpose: "Outputs final answer.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 17, code: "}", explanation: "End function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/knapsack-dp"
};
