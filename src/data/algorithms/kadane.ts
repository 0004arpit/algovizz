import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const kadaneData: AlgorithmModuleData = {
  id: "kadanes-algorithm",
  title: "Kadane's Algorithm",
  category: "Arrays",
  complexities: {
    time: "O(n)",
    space: "O(1)"
  },
  overview: {
    whatIsIt: "Kadane's Algorithm is a dynamic programming algorithm used to find the maximum sum of a contiguous subarray within a one-dimensional array of numbers.",
    whyUseful: "It finds the maximum subarray sum in a single pass O(n) and uses only O(1) constant extra space, which is significantly faster than the naive O(n^2) or O(n^3) approaches.",
    whenToUse: "Use this algorithm when you need to find the contiguous subarray with the largest sum in an array containing both positive and negative numbers.",
    realWorldApplications: [
      "Financial analysis (finding the period of maximum profit in stock prices).",
      "Computer vision (finding the brightest region in a 1D scan).",
      "Genomic sequence analysis (identifying biologically significant segments)."
    ],
    advantages: [
      "O(n) time complexity (linear time).",
      "O(1) space complexity (constant space).",
      "Extremely simple and elegant implementation."
    ],
    limitations: [
      "If the array contains only negative numbers, it will return the largest negative number (or 0 if an empty subarray is allowed).",
      "Only finds the maximum sum, not the indices of the subarray (though it can easily be modified to track the start and end indices)."
    ],
    example: {
      input: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]",
      output: "6",
      explanation: "The contiguous subarray [4, -1, 2, 1] has the largest sum = 6."
    }
  },
  theory: {
    concept: "The algorithm maintains a running sum of the current subarray (`currentSum`). If `currentSum` ever becomes negative, it means the current prefix of the subarray is dragging the sum down, so it's better to discard the entire prefix and start a new subarray from the current element. We also maintain `maxSum` to keep track of the highest sum seen so far.",
    mathematicalExplanation: "At each step i, the maximum sum subarray ending at i is either the element `arr[i]` itself, or the maximum sum subarray ending at `i-1` plus `arr[i]`.\n\n`currentSum = max(arr[i], currentSum + arr[i])`\n`maxSum = max(maxSum, currentSum)`",
    cumulativeSums: "By keeping a running sum, we are essentially building up a subarray. When we encounter a negative number, our running sum decreases. If it drops below the current number itself (which happens when the previous running sum was negative), we know the previous elements are a net negative, so we discard them and start fresh.",
    visualDiagramData: "Array: [-2,  1, -3,  4, -1,  2,  1, -5,  4]\nCurr :  -2   1  -2   4   3   5   6   1   5\nMax  :  -2   1   1   4   4   5   6   6   6\n\nWhen Curr < arr[i], Curr resets to arr[i].",
    rangeQueryExplanation: "Time Complexity: O(n) because we examine each element exactly once.\nSpace Complexity: O(1) because we only store two integer variables (`currentSum` and `maxSum`) regardless of array size."
  },
  dryRun: [
    { stepNumber: 1, description: "Start at index 0. Initialize both sums to the first element.", formula: "currentSum = -2\nmaxSum = -2", calculation: "currentSum = -2\nmaxSum = -2", stateChange: "currentSum = -2, maxSum = -2" },
    { stepNumber: 2, description: "Index 1: num is 1. We compare 1 vs (-2 + 1). We choose 1.", formula: "currentSum = max(1, -2 + 1)\nmaxSum = max(-2, 1)", calculation: "currentSum = 1\nmaxSum = 1", stateChange: "currentSum = 1, maxSum = 1" },
    { stepNumber: 3, description: "Index 2: num is -3. We compare -3 vs (1 - 3). We choose -2.", formula: "currentSum = max(-3, 1 - 3)\nmaxSum = max(1, -2)", calculation: "currentSum = -2\nmaxSum = 1", stateChange: "currentSum = -2, maxSum = 1" },
    { stepNumber: 4, description: "Index 3: num is 4. We compare 4 vs (-2 + 4). We choose 4 (Reset).", formula: "currentSum = max(4, -2 + 4)\nmaxSum = max(1, 4)", calculation: "currentSum = 4\nmaxSum = 4", stateChange: "currentSum = 4, maxSum = 4" },
    { stepNumber: 5, description: "Index 4: num is -1. We compare -1 vs (4 - 1). We choose 3.", formula: "currentSum = max(-1, 4 - 1)\nmaxSum = max(4, 3)", calculation: "currentSum = 3\nmaxSum = 4", stateChange: "currentSum = 3, maxSum = 4" },
    { stepNumber: 6, description: "Index 5: num is 2. We compare 2 vs (3 + 2). We choose 5.", formula: "currentSum = max(2, 3 + 2)\nmaxSum = max(4, 5)", calculation: "currentSum = 5\nmaxSum = 5", stateChange: "currentSum = 5, maxSum = 5" },
    { stepNumber: 7, description: "Index 6: num is 1. We compare 1 vs (5 + 1). We choose 6.", formula: "currentSum = max(1, 5 + 1)\nmaxSum = max(5, 6)", calculation: "currentSum = 6\nmaxSum = 6", stateChange: "currentSum = 6, maxSum = 6" },
    { stepNumber: 8, description: "Index 7: num is -5. We compare -5 vs (6 - 5). We choose 1.", formula: "currentSum = max(-5, 6 - 5)\nmaxSum = max(6, 1)", calculation: "currentSum = 1\nmaxSum = 6", stateChange: "currentSum = 1, maxSum = 6" },
    { stepNumber: 9, description: "Index 8: num is 4. We compare 4 vs (1 + 4). We choose 5.", formula: "currentSum = max(4, 1 + 4)\nmaxSum = max(6, 5)", calculation: "currentSum = 5\nmaxSum = 6", stateChange: "currentSum = 5, maxSum = 6" }
  ],
  codeExplanation: {
    language: "cpp",
    code: `int kadane(vector<int>& nums)
{
    int currentSum = nums[0];
    int maxSum = nums[0];

    for(int i = 1; i < nums.size(); i++)
    {
        currentSum = max(nums[i], currentSum + nums[i]);

        maxSum = max(maxSum, currentSum);
    }

    return maxSum;
}`,
    lines: [
      { line: 1, code: "int kadane(vector<int>& nums)", explanation: "Function taking a reference to the array of numbers and returning an integer (the max sum).", purpose: "Entry point.", variables: ["nums"], memoryEffect: "Pass-by-reference avoids copying." },
      { line: 3, code: "int currentSum = nums[0];", explanation: "Initializes the current subarray sum with the first element.", purpose: "Tracks the sum of the contiguous subarray ending at the current element.", variables: ["currentSum"], memoryEffect: "O(1) memory." },
      { line: 4, code: "int maxSum = nums[0];", explanation: "Initializes the maximum sum seen so far with the first element.", purpose: "Tracks the global maximum sum.", variables: ["maxSum"], memoryEffect: "O(1) memory." },
      { line: 6, code: "for(int i = 1; i < nums.size(); i++)", explanation: "Iterates through the array starting from the second element.", purpose: "Traverse the data.", variables: ["i", "nums"], memoryEffect: "O(1) iterator." },
      { line: 8, code: "currentSum = max(nums[i], currentSum + nums[i]);", explanation: "Decides whether to extend the previous subarray or start a new one from the current element.", purpose: "Update running sum.", variables: ["currentSum", "nums[i]"], memoryEffect: "Write operation." },
      { line: 10, code: "maxSum = max(maxSum, currentSum);", explanation: "Updates the global maximum sum if the new currentSum is larger.", purpose: "Track highest sum.", variables: ["maxSum", "currentSum"], memoryEffect: "Write operation." },
      { line: 13, code: "return maxSum;", explanation: "Returns the maximum sum found.", purpose: "Output result.", variables: ["maxSum"], memoryEffect: "Return." }
    ]
  },
  visualizerPath: "/arrays/kadanes-algorithm/visualizer"
};