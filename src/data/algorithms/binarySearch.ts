import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const binarySearchData: AlgorithmModuleData = {
  id: "binary-search",
  title: "Binary Search",
  category: "Arrays",
  complexities: {
    time: "O(log N)",
    space: "O(1)"
  },
  overview: {
    whatIsIt: "Binary Search is a classic search algorithm that finds the position of a target value within a sorted array.",
    whyUseful: "It finds the target in O(log N) time, which means it can search 1 million elements in at most 20 comparisons.",
    whenToUse: "Use this algorithm when you need to search for an element in a sorted array or search space.",
    realWorldApplications: [
      "Database indexing and searching.",
      "Finding a word in a dictionary.",
      "Debugging (e.g., git bisect uses binary search to find the commit that introduced a bug)."
    ],
    advantages: [
      "O(log N) time complexity is extremely fast.",
      "O(1) space complexity (constant space).",
      "Can be adapted for finding first/last occurrences or closest elements."
    ],
    limitations: [
      "The array MUST be sorted before applying binary search.",
      "Does not work well on linked lists since it requires random access (O(1) indexing)."
    ],
    example: {
      input: "arr = [1, 3, 5, 7, 9], target = 7",
      output: "3",
      explanation: "The target 7 is located at index 3 in the sorted array."
    }
  },
  theory: {
    concept: "Binary Search repeatedly halves the search space. It maintains two pointers, `low` and `high`. It checks the middle element. If the target is smaller, it discards the right half. If the target is larger, it discards the left half.",
    mathematicalExplanation: "At each step, the search space size N is divided by 2. The recurrence relation is T(N) = T(N/2) + c, which resolves to O(log N) by the Master Theorem.",
    cumulativeSums: "Calculating mid as `low + (high - low) / 2` safely prevents integer overflow compared to `(low + high) / 2`.",
    visualDiagramData: "Array: [1, 3, 5, 7, 9]\nTarget: 7\n\nStep 1: low=0, high=4, mid=2. arr[2]=5. 5 < 7, so low=3.\nStep 2: low=3, high=4, mid=3. arr[3]=7. 7 == 7. Found!",
    rangeQueryExplanation: "Time Complexity: O(log N) because we cut the space in half each time.\nSpace Complexity: O(1) because we only store three integer variables (low, high, mid)."
  },
  dryRun: [
    { stepNumber: 1, description: "Start with full array boundaries.", formula: "low = 0\nhigh = 4", calculation: "low = 0\nhigh = 4", stateChange: "low = 0, high = 4" },
    { stepNumber: 2, description: "Calculate mid index.", formula: "mid = 0 + (4 - 0) / 2", calculation: "mid = 2", stateChange: "mid = 2" },
    { stepNumber: 3, description: "Compare middle element with target.", formula: "arr[2] == 7", calculation: "5 == 7 (False)", stateChange: "mid = 2" },
    { stepNumber: 4, description: "Target is larger, discard left half.", formula: "low = mid + 1", calculation: "low = 2 + 1 = 3", stateChange: "low = 3, high = 4" },
    { stepNumber: 5, description: "Calculate new mid index.", formula: "mid = 3 + (4 - 3) / 2", calculation: "mid = 3", stateChange: "mid = 3" },
    { stepNumber: 6, description: "Compare new middle element with target.", formula: "arr[3] == 7", calculation: "7 == 7 (True)", stateChange: "Target Found at 3" }
  ],
  codeExplanation: {
    language: "cpp",
    code: `int binarySearch(vector<int>& arr, int target) {
    int low = 0;
    int high = arr.size() - 1;

    while(low <= high) {
        int mid = low + (high - low) / 2;

        if(arr[mid] == target)
            return mid;

        if(arr[mid] < target)
            low = mid + 1;
        else
            high = mid - 1;
    }

    return -1;
}`,
    lines: [
      { line: 1, code: "int binarySearch(vector<int>& arr, int target) {", explanation: "Function definition taking sorted array and target.", purpose: "Entry point.", variables: ["arr", "target"], memoryEffect: "O(1)" },
      { line: 2, code: "int low = 0;", explanation: "Initialize start pointer.", purpose: "Bound search space.", variables: ["low"], memoryEffect: "O(1)" },
      { line: 3, code: "int high = arr.size() - 1;", explanation: "Initialize end pointer.", purpose: "Bound search space.", variables: ["high"], memoryEffect: "O(1)" },
      { line: 5, code: "while(low <= high) {", explanation: "Loop as long as valid search space exists.", purpose: "Iteration condition.", variables: ["low", "high"], memoryEffect: "N/A" },
      { line: 6, code: "int mid = low + (high - low) / 2;", explanation: "Calculate middle safely to prevent overflow.", purpose: "Find middle.", variables: ["mid"], memoryEffect: "O(1)" },
      { line: 8, code: "if(arr[mid] == target)", explanation: "Check if target is found.", purpose: "Success condition.", variables: ["arr[mid]"], memoryEffect: "Read" },
      { line: 9, code: "return mid;", explanation: "Return index of target.", purpose: "Exit.", variables: ["mid"], memoryEffect: "Return" },
      { line: 11, code: "if(arr[mid] < target)", explanation: "Target is on the right side.", purpose: "Narrow space.", variables: ["arr[mid]"], memoryEffect: "Read" },
      { line: 12, code: "low = mid + 1;", explanation: "Discard left half.", purpose: "Move pointer.", variables: ["low"], memoryEffect: "Write" },
      { line: 14, code: "high = mid - 1;", explanation: "Discard right half.", purpose: "Move pointer.", variables: ["high"], memoryEffect: "Write" },
      { line: 17, code: "return -1;", explanation: "Target not found.", purpose: "Failure exit.", variables: [], memoryEffect: "Return" }
    ]
  },
  visualizerPath: "/arrays/binary-search/visualizer"
};
