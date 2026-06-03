import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const dp1DData: AlgorithmModuleData = {
  id: "house-robber",
  title: "House Robber",
  category: "Dynamic Programming",
  complexities: {
    time: "O(n)",
    space: "O(n) or O(1)",
  },
  overview: {
    whatIsIt: "House Robber is a classic 1D Dynamic Programming problem. You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, but adjacent houses have security systems connected. You cannot rob two adjacent houses.",
    whyUseful: "It teaches the concept of making a binary choice at each step (rob or skip) to maximize a cumulative value, which is foundational for Knapsack-like DP problems.",
    whenToUse: "When you need to find a maximum sum of non-adjacent elements in an array.",
    realWorldApplications: [
      "Resource allocation with mutual exclusion constraints.",
      "Scheduling tasks with mandatory rest periods."
    ],
    advantages: [
      "Can be solved in a single pass O(n).",
      "Space complexity can be optimized to O(1) by only keeping track of the previous two decisions."
    ],
    limitations: [
      "The basic array-based DP requires O(n) space if we need to reconstruct the path of chosen houses."
    ],
    example: {
      input: "nums = [2, 7, 9, 3, 1]",
      output: "12",
      explanation: "Rob house 1 (money = 2), rob house 3 (money = 9) and rob house 5 (money = 1). Total = 2 + 9 + 1 = 12."
    }
  },
  theory: {
    concept: "At each house `i`, you have two choices: \n1. Rob this house. You then add its money to the maximum money robbed from house `i-2`.\n2. Skip this house. You keep the maximum money robbed up to house `i-1`.\n\nThe optimal substructure is: `dp[i] = max(dp[i-1], dp[i-2] + nums[i])`.",
    mathematicalExplanation: "dp[i] represents the max money robbed up to index i.\ndp[0] = nums[0]\ndp[1] = max(nums[0], nums[1])\ndp[i] = max(dp[i-1], dp[i-2] + nums[i])",
    cumulativeSums: "",
    visualDiagramData: "nums: 2  7  9  3  1\ndp:   2  7  11 11 12",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initialize base cases.",
      formula: "dp[0] = nums[0], dp[1] = max(nums[0], nums[1])",
      calculation: "dp[0] = 2, dp[1] = max(2, 7) = 7",
      stateChange: "dp = [2, 7, ...]"
    },
    {
      stepNumber: 2,
      description: "House 3 (nums[2] = 9)",
      formula: "dp[2] = max(dp[1], dp[0] + nums[2])",
      calculation: "dp[2] = max(7, 2 + 9) = 11",
      stateChange: "dp = [2, 7, 11, ...]"
    },
    {
      stepNumber: 3,
      description: "House 4 (nums[3] = 3)",
      formula: "dp[3] = max(dp[2], dp[1] + nums[3])",
      calculation: "dp[3] = max(11, 7 + 3) = 11",
      stateChange: "dp = [2, 7, 11, 11, ...]"
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int rob(vector<int>& nums) {
    int n = nums.size();
    if (n == 0) return 0;
    if (n == 1) return nums[0];
    
    vector<int> dp(n, 0);
    dp[0] = nums[0];
    dp[1] = max(nums[0], nums[1]);
    
    for (int i = 2; i < n; i++) {
        dp[i] = max(dp[i - 1], dp[i - 2] + nums[i]);
    }
    
    return dp[n - 1];
}
`,
    lines: [
      { line: 1, code: "int rob(vector<int>& nums) {", explanation: "Function definition.", purpose: "Entry point.", variables: ["nums"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "int n = nums.size();", explanation: "Get number of houses.", purpose: "Determine loop bounds.", variables: ["n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "if (n == 0) return 0;", explanation: "Base case: no houses.", purpose: "Edge case handling.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 4, code: "if (n == 1) return nums[0];", explanation: "Base case: one house.", purpose: "Edge case handling.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 6, code: "vector<int> dp(n, 0);", explanation: "Create DP array of size n.", purpose: "Store max money up to house i.", variables: ["dp"], memoryEffect: "Allocates O(n) array", timeComplexity: "O(n)" },
      { line: 7, code: "dp[0] = nums[0];", explanation: "Max money for first house.", purpose: "Initialize base case.", variables: ["dp"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 8, code: "dp[1] = max(nums[0], nums[1]);", explanation: "Max money for first two houses.", purpose: "Initialize second base case.", variables: ["dp"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 10, code: "for (int i = 2; i < n; i++) {", explanation: "Iterate from 3rd house to the end.", purpose: "Calculate max money iteratively.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 11, code: "dp[i] = max(dp[i - 1], dp[i - 2] + nums[i]);", explanation: "Recurrence relation: either skip house i (dp[i-1]) or rob it (dp[i-2] + nums[i]).", purpose: "Make optimal binary choice at each step.", variables: ["dp", "i"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 12, code: "}", explanation: "End loop.", purpose: "Closes loop.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "return dp[n - 1];", explanation: "Return the last element.", purpose: "Outputs final answer.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 15, code: "}", explanation: "End function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/1d-dp"
};
