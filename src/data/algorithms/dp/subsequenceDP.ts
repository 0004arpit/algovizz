import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const subsequenceDPData: AlgorithmModuleData = {
  id: "subsequence-dp",
  title: "Longest Increasing Subsequence",
  category: "Dynamic Programming",
  complexities: {
    time: "O(n^2)",
    space: "O(n)",
  },
  overview: {
    whatIsIt: "The Longest Increasing Subsequence (LIS) problem is to find the length of the longest subsequence of a given sequence such that all elements of the subsequence are sorted in strictly increasing order.",
    whyUseful: "It is a foundational problem for understanding sequence alignment and DP over subsequences. It introduces the concept of checking all previous states `dp[j]` for `0 <= j < i` to formulate `dp[i]`.",
    whenToUse: "When trying to find the longest ascending sequence in unordered data, or applying DP to geometry problems (like Box Stacking, Russian Doll Envelopes).",
    realWorldApplications: [
      "Patience sorting algorithm.",
      "Bioinformatics sequence alignment.",
      "Data compression algorithms."
    ],
    advantages: [
      "The DP solution is very easy to implement.",
      "Can be optimized to O(n log n) using Binary Search with DP, though O(n^2) is standard for pure DP tabulation."
    ],
    limitations: [
      "O(n^2) time complexity is slow for very large arrays. The optimized O(n log n) solution is required for competitive programming but is harder to visualize as a pure DP state."
    ],
    example: {
      input: "nums = [10, 9, 2, 5, 3, 7, 101, 18]",
      output: "4",
      explanation: "The longest increasing subsequence is [2, 3, 7, 101], therefore the length is 4."
    }
  },
  theory: {
    concept: "We maintain an array `dp` where `dp[i]` represents the length of the longest strictly increasing subsequence that ends at `nums[i]`.\n\nFor every element `nums[i]`, we look at all previous elements `nums[j]` where `j < i`. If `nums[i] > nums[j]`, then `nums[i]` can extend the increasing subsequence ending at `nums[j]`.",
    mathematicalExplanation: "dp[i] = 1 (A single element is an increasing subsequence of length 1)\ndp[i] = max(dp[i], dp[j] + 1) for all j from 0 to i-1, where nums[i] > nums[j]\nFinally, the answer is max(dp).",
    cumulativeSums: "",
    visualDiagramData: "nums: 10  9  2  5  3  7\ndp:    1  1  1  2  2  3",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initialize dp array with 1s.",
      formula: "dp[i] = 1",
      calculation: "Set all states to 1.",
      stateChange: "dp = [1, 1, 1, 1, 1, ...]"
    },
    {
      stepNumber: 2,
      description: "Process nums[3] = 5.",
      formula: "if (nums[3] > nums[j]) dp[3] = max(dp[3], dp[j]+1)",
      calculation: "5 > 2 (nums[2]), so dp[3] = max(1, dp[2]+1) = 2",
      stateChange: "dp[3] becomes 2."
    },
    {
      stepNumber: 3,
      description: "Process nums[5] = 7.",
      formula: "if (nums[5] > nums[j]) dp[5] = max(dp[5], dp[j]+1)",
      calculation: "7 > 2, 7 > 5, 7 > 3. Max is 1+dp[3] or 1+dp[4] = 3.",
      stateChange: "dp[5] becomes 3."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int lengthOfLIS(vector<int>& nums) {
    int n = nums.size();
    if (n == 0) return 0;
    vector<int> dp(n, 1);
    int maxLIS = 1;
    
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = max(dp[i], dp[j] + 1);
            }
        }
        maxLIS = max(maxLIS, dp[i]);
    }
    
    return maxLIS;
}
`,
    lines: [
      { line: 1, code: "int lengthOfLIS(vector<int>& nums) {", explanation: "Function definition.", purpose: "Entry point.", variables: ["nums"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "int n = nums.size();", explanation: "Get size of array.", purpose: "Loop bound.", variables: ["n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "if (n == 0) return 0;", explanation: "Base case.", purpose: "Handle empty array.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 4, code: "vector<int> dp(n, 1);", explanation: "Initialize DP array with 1s.", purpose: "Every element is an LIS of length 1 by itself.", variables: ["dp"], memoryEffect: "Allocates O(n) array", timeComplexity: "O(n)" },
      { line: 5, code: "int maxLIS = 1;", explanation: "Variable to track the overall maximum LIS found.", purpose: "Stores the global maximum.", variables: ["maxLIS"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 7, code: "for (int i = 1; i < n; i++) {", explanation: "Outer loop: iterate over every element as the potential end of an LIS.", purpose: "Target element loop.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 8, code: "for (int j = 0; j < i; j++) {", explanation: "Inner loop: iterate over all preceding elements.", purpose: "Lookback loop.", variables: ["j"], memoryEffect: "None", timeComplexity: "O(n) iterations per outer loop (O(n^2) total)" },
      { line: 9, code: "if (nums[i] > nums[j]) {", explanation: "If the current element is strictly greater than the preceding element.", purpose: "Validates if the sequence can be extended.", variables: ["nums", "i", "j"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 10, code: "dp[i] = max(dp[i], dp[j] + 1);", explanation: "Update the LIS ending at i.", purpose: "Takes the max possible sequence length extending from j.", variables: ["dp", "i", "j"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 11, code: "}", explanation: "End if.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 12, code: "}", explanation: "End inner loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 13, code: "maxLIS = max(maxLIS, dp[i]);", explanation: "Update the global maximum LIS.", purpose: "Tracks the absolute longest sequence seen anywhere.", variables: ["maxLIS", "dp", "i"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "}", explanation: "End outer loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 16, code: "return maxLIS;", explanation: "Return the maximum LIS length.", purpose: "Outputs final answer.", variables: ["maxLIS"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 17, code: "}", explanation: "End function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/subsequence-dp"
};
