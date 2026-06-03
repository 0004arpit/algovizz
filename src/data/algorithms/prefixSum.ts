import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const prefixSumData: AlgorithmModuleData = {
  id: "prefix-sum",
  title: "Prefix Sum",
  category: "Arrays",
  complexities: {
    time: "O(n)",
    space: "O(n)"
  },
  overview: {
    whatIsIt: "A Prefix Sum array is an auxiliary array where each element at index i stores the cumulative sum of all elements from the beginning of the original array up to index i.",
    whyUseful: "It allows us to process range sum queries (the sum of elements between two indices L and R) in O(1) constant time after an initial O(N) preprocessing step.",
    whenToUse: "Use Prefix Sum when you have a static array (no updates to elements) and need to answer multiple queries about the sum of subarrays quickly.",
    realWorldApplications: [
      "Image processing (Integral Images for computing average pixel intensity in an area).",
      "Financial software (calculating cumulative returns or moving averages over time).",
      "Game development (calculating total damage taken over a timeline)."
    ],
    advantages: [
      "Reduces range sum query time from O(N) to O(1).",
      "Extremely simple to implement.",
      "Requires only O(N) extra space."
    ],
    limitations: [
      "Not suitable for dynamic arrays. If the original array changes, the prefix sum array must be recomputed (takes O(N) time). For dynamic queries, a Segment Tree or Fenwick Tree is better.",
      "Requires O(N) additional memory to store the prefix sums."
    ],
    example: {
      input: "[1, 4, 7, 4, 4]",
      output: "[1, 5, 12, 16, 20]",
      explanation: "prefix[0] = 1\nprefix[1] = 1 + 4 = 5\nprefix[2] = 1 + 4 + 7 = 12..."
    }
  },
  theory: {
    concept: "The core concept is to precompute cumulative sums. If we know the sum from index 0 to R, and the sum from index 0 to L-1, the sum from L to R is simply the difference.",
    mathematicalExplanation: "Let `arr` be an array of size N.\nThe Prefix Sum array `prefix` of size N is defined as:\n`prefix[i] = prefix[i-1] + arr[i]` (for i > 0)\n`prefix[0] = arr[0]`",
    cumulativeSums: "Cumulative sums build upon previously calculated results, avoiding redundant additions. Instead of recalculating the sum of elements 0 to i-1, we simply reuse `prefix[i-1]`.",
    visualDiagramData: "Array:  [ arr[0] ] [ arr[1] ] [ arr[2] ]\nPrefix: [  P[0]  ] [  P[1]  ] [  P[2]  ]\n           |          |          |\n          P[0]   P[0]+arr[1] P[1]+arr[2]",
    rangeQueryExplanation: "To find the sum of elements from index L to R (inclusive):\n\n`RangeSum(L, R) = prefix[R] - prefix[L-1]`\n\n(If L is 0, the sum is simply `prefix[R]`).\nThis subtraction removes the sum of all elements before L, leaving exactly the sum from L to R."
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initialize the prefix array. The first element of the prefix array is always exactly the first element of the input array.",
      formula: "prefix[0] = arr[0]",
      calculation: "1 = 1",
      stateChange: "prefix = [1]"
    },
    {
      stepNumber: 2,
      description: "Add the current element to the previous cumulative sum.",
      formula: "prefix[1] = prefix[0] + arr[1]",
      calculation: "5 = 1 + 4",
      stateChange: "prefix = [1, 5]"
    },
    {
      stepNumber: 3,
      description: "Add the current element to the previous cumulative sum.",
      formula: "prefix[2] = prefix[1] + arr[2]",
      calculation: "12 = 5 + 7",
      stateChange: "prefix = [1, 5, 12]"
    },
    {
      stepNumber: 4,
      description: "Add the current element to the previous cumulative sum.",
      formula: "prefix[3] = prefix[2] + arr[3]",
      calculation: "16 = 12 + 4",
      stateChange: "prefix = [1, 5, 12, 16]"
    },
    {
      stepNumber: 5,
      description: "Add the current element to the previous cumulative sum.",
      formula: "prefix[4] = prefix[3] + arr[4]",
      calculation: "20 = 16 + 4",
      stateChange: "prefix = [1, 5, 12, 16, 20]"
    }
  ],
  codeExplanation: {
    language: "cpp",
    code: `vector<int> prefix(vector<int>& arr)
{
    int n = arr.size();
    vector<int> prefix(n);
    prefix[0] = arr[0];

    for(int i = 1; i < n; i++)
    {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    return prefix;
}`,
    lines: [
      {
        line: 1,
        code: "vector<int> prefix(vector<int>& arr)",
        explanation: "Function signature taking a reference to the input array and returning a new integer vector.",
        purpose: "Defines the entry point of the algorithm.",
        variables: ["arr (input vector reference)"],
        memoryEffect: "Pass-by-reference avoids copying the entire input array, saving O(N) memory."
      },
      {
        line: 3,
        code: "int n = arr.size();",
        explanation: "Gets the length of the input array.",
        purpose: "Used to size our prefix array and determine loop bounds.",
        variables: ["n (integer)"],
        memoryEffect: "Allocates 4 bytes on the stack for the integer."
      },
      {
        line: 4,
        code: "vector<int> prefix(n);",
        explanation: "Creates a new vector of size n to store our cumulative sums.",
        purpose: "Allocates the necessary auxiliary space.",
        variables: ["prefix (vector)"],
        memoryEffect: "Allocates O(N) memory dynamically on the heap to hold the N integers."
      },
      {
        line: 5,
        code: "prefix[0] = arr[0];",
        explanation: "The base case. The sum of the first element alone is just the first element.",
        purpose: "Initializes the dynamic programming state.",
        variables: ["prefix[0]", "arr[0]"],
        memoryEffect: "Writes an integer value to the first heap index of the prefix array."
      },
      {
        line: 7,
        code: "for(int i = 1; i < n; i++)",
        explanation: "Loops through the remaining elements of the array starting from index 1.",
        purpose: "Iterates through the data sequentially to build sums.",
        variables: ["i (loop counter)"],
        memoryEffect: "Allocates loop counter `i` on the stack."
      },
      {
        line: 9,
        code: "prefix[i] = prefix[i - 1] + arr[i];",
        explanation: "The core formula. The sum up to index i is the sum up to index i-1 PLUS the current element.",
        purpose: "Computes the cumulative sum efficiently by reusing previous work.",
        variables: ["prefix[i]", "prefix[i-1]", "arr[i]"],
        memoryEffect: "Reads two heap values, performs ALU addition, and writes one heap value."
      },
      {
        line: 12,
        code: "return prefix;",
        explanation: "Returns the completely populated prefix sum array to the caller.",
        purpose: "Outputs the result.",
        variables: ["prefix"],
        memoryEffect: "Returns the vector (typically optimized via Return Value Optimization)."
      }
    ]
  },
  visualizerPath: "/arrays/prefix-sum/visualizer"
};
