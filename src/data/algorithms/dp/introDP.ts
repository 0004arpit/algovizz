import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const introDPData: AlgorithmModuleData = {
  id: "intro-dp",
  title: "Fibonacci (Introduction to DP)",
  category: "Dynamic Programming",
  complexities: {
    time: "O(n)",
    space: "O(n) or O(1)",
  },
  overview: {
    whatIsIt: "The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding ones. Dynamic Programming solves this optimally by storing previous results (tabulation or memoization) instead of recomputing them recursively.",
    whyUseful: "It is the 'Hello World' of Dynamic Programming. It introduces overlapping subproblems and optimal substructure, which are the two core properties required for a problem to be solvable via DP.",
    whenToUse: "When learning DP principles, or when you need to calculate sequences defined by linear recurrence relations.",
    realWorldApplications: [
      "Financial modeling (e.g., predicting stock market growth using Fibonacci retracements)",
      "Biological modeling (population growth of rabbits, branching of trees)",
      "Algorithms (Fibonacci search technique, Fibonacci heaps)"
    ],
    advantages: [
      "Demonstrates how O(2^n) exponential time can be reduced to O(n) linear time.",
      "Can be further optimized to O(1) space complexity by only storing the last two values.",
    ],
    limitations: [
      "The result grows exponentially, leading to integer overflow very quickly (by n=94 for 64-bit integers)."
    ],
    example: {
      input: "n = 5",
      output: "5",
      explanation: "F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5."
    }
  },
  theory: {
    concept: "Dynamic Programming relies on breaking a problem down into smaller subproblems. For Fibonacci, F(n) = F(n-1) + F(n-2). Instead of calculating F(n-1) and F(n-2) recursively (which computes the same subproblems repeatedly), we build an array 'dp' from 0 to n, where dp[i] is calculated using dp[i-1] and dp[i-2].",
    mathematicalExplanation: "Recurrence Relation: F(n) = F(n-1) + F(n-2) for n \u2265 2. Base cases: F(0) = 0, F(1) = 1.",
    cumulativeSums: "",
    visualDiagramData: "dp array visualization:\ni:  0  1  2  3  4  5\ndp: 0  1  1  2  3  5",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initialize base cases.",
      formula: "dp[0] = 0, dp[1] = 1",
      calculation: "dp[0] = 0, dp[1] = 1",
      stateChange: "Array dp initialized with first two values."
    },
    {
      stepNumber: 2,
      description: "Calculate F(2).",
      formula: "dp[2] = dp[1] + dp[0]",
      calculation: "dp[2] = 1 + 0 = 1",
      stateChange: "dp[2] becomes 1."
    },
    {
      stepNumber: 3,
      description: "Calculate F(3).",
      formula: "dp[3] = dp[2] + dp[1]",
      calculation: "dp[3] = 1 + 1 = 2",
      stateChange: "dp[3] becomes 2."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int fibonacci(int n) {
    if (n <= 1) return n;
    vector<int> dp(n + 1, 0);
    dp[0] = 0;
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}
`,
    lines: [
      { line: 1, code: "int fibonacci(int n) {", explanation: "Function definition for calculating nth Fibonacci number.", purpose: "Entry point.", variables: ["n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "if (n <= 1) return n;", explanation: "Base cases: if n is 0 or 1, return n directly.", purpose: "Handles edge cases without array allocation.", variables: ["n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "vector<int> dp(n + 1, 0);", explanation: "Create a DP array of size n+1 initialized to 0.", purpose: "Stores solutions to subproblems to avoid recomputation.", variables: ["dp", "n"], memoryEffect: "Allocates O(n) array", timeComplexity: "O(n)" },
      { line: 4, code: "dp[0] = 0;", explanation: "Base case F(0).", purpose: "Sets the first starting value.", variables: ["dp"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 5, code: "dp[1] = 1;", explanation: "Base case F(1).", purpose: "Sets the second starting value.", variables: ["dp"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 6, code: "for (int i = 2; i <= n; i++) {", explanation: "Loop from 2 up to n to compute Fibonacci numbers bottom-up.", purpose: "Iterates through subproblems in topological order.", variables: ["i", "n"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 7, code: "dp[i] = dp[i - 1] + dp[i - 2];", explanation: "The core recurrence: current value is the sum of the previous two.", purpose: "Computes the optimal solution for size i using smaller solved subproblems.", variables: ["dp", "i"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 8, code: "}", explanation: "End of computation loop.", purpose: "Closes loop.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 9, code: "return dp[n];", explanation: "Return the nth calculated Fibonacci number.", purpose: "Outputs the final answer.", variables: ["dp", "n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 10, code: "}", explanation: "End of function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/intro-dp"
};
