import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const selectionSortData: AlgorithmModuleData = {
  id: "selection-sort",
  title: "Selection Sort",
  category: "Sorting",
  complexities: {
    time: "O(n²)",
    space: "O(1)"
  },
  overview: {
    whatIsIt: "Selection Sort is a simple in-place comparison sorting algorithm that divides the input list into two parts: a sorted sublist of items which is built up from left to right, and a sublist of the remaining unsorted items.",
    whyUseful: "It is called Selection Sort because it repeatedly 'selects' the minimum element from the unsorted portion and moves it to the end of the sorted portion.",
    whenToUse: "It is mainly used for educational purposes to demonstrate an intuitive approach to sorting, or when memory writes are significantly more expensive than memory reads (since it performs at most O(n) swaps).",
    realWorldApplications: [
      "Sorting small datasets where the overhead of complex algorithms is not justified.",
      "Systems where write operations to memory are extremely costly (e.g., EEPROM or Flash memory), as Selection Sort guarantees at most O(n) swaps."
    ],
    advantages: [
      "Simple to understand and implement.",
      "Requires only O(1) extra space.",
      "Performs the minimum possible number of swaps (O(n)), making it useful when swapping is an expensive operation."
    ],
    limitations: [
      "Poor time complexity of O(n²) in all cases (Best, Average, Worst).",
      "Not a stable sort by default (swapping can change the relative order of equal elements)."
    ],
    example: {
      input: "[64, 25, 12, 22, 11]",
      output: "[11, 12, 22, 25, 64]",
      explanation: "Pass 1: Min is 11. Swap 64 and 11 -> [11, 25, 12, 22, 64]\nPass 2: Min is 12. Swap 25 and 12 -> [11, 12, 25, 22, 64]\nPass 3: Min is 22. Swap 25 and 22 -> [11, 12, 22, 25, 64]\nPass 4: Min is 25. Swap 25 and 25 -> [11, 12, 22, 25, 64]"
    }
  },
  theory: {
    concept: "The array is conceptually divided into a sorted and an unsorted part. Initially, the sorted part is empty and the unsorted part is the entire array. In each step, the algorithm finds the minimum element in the unsorted part and swaps it with the first element of the unsorted part, thus expanding the sorted part by one.",
    mathematicalExplanation: "Let `arr` be an array of size `n`.\nWe iterate `i` from `0` to `n-2` (Outer Loop). The first `i` elements are sorted.\nFor each `i`, we set `minIndex = i`.\nWe iterate `j` from `i+1` to `n-1` (Inner Loop).\nIf `arr[j] < arr[minIndex]`, we update `minIndex = j`.\nAfter the inner loop, we swap `arr[i]` with `arr[minIndex]`.",
    cumulativeSums: "Unlike Bubble Sort, Selection Sort does not repeatedly swap adjacent elements. It scans the entire unsorted portion to find the absolute minimum before making a single swap.",
    visualDiagramData: "Array: [64] [25] [12] [22] [11]\nSorted: [] Unsorted: [64, 25, 12, 22, 11]\nFind Min: 11 (at index 4)\nSwap arr[0] and arr[4]\nSorted: [11] Unsorted: [25, 12, 22, 64]",
    rangeQueryExplanation: "Time Complexity:\n- Best Case: O(n²) (Must scan the unsorted portion even if sorted)\n- Average Case: O(n²)\n- Worst Case: O(n²)\nSpace Complexity: O(1) (In-place)"
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Start Outer Loop (i=0). Set minIndex = 0. Start Inner Loop (j=1 to 4).",
      formula: "Find minimum in arr[1...4]",
      calculation: "Min of [25, 12, 22, 11] is 11 at index 4",
      stateChange: "Set minIndex = 4. Swap arr[0] and arr[4]. Array: [11, 25, 12, 22, 64]"
    },
    {
      stepNumber: 2,
      description: "Start Outer Loop (i=1). Set minIndex = 1. Start Inner Loop (j=2 to 4).",
      formula: "Find minimum in arr[2...4]",
      calculation: "Min of [12, 22, 64] is 12 at index 2",
      stateChange: "Set minIndex = 2. Swap arr[1] and arr[2]. Array: [11, 12, 25, 22, 64]"
    },
    {
      stepNumber: 3,
      description: "Start Outer Loop (i=2). Set minIndex = 2. Start Inner Loop (j=3 to 4).",
      formula: "Find minimum in arr[3...4]",
      calculation: "Min of [22, 64] is 22 at index 3",
      stateChange: "Set minIndex = 3. Swap arr[2] and arr[3]. Array: [11, 12, 22, 25, 64]"
    },
    {
      stepNumber: 4,
      description: "Start Outer Loop (i=3). Set minIndex = 3. Start Inner Loop (j=4).",
      formula: "Find minimum in arr[4...4]",
      calculation: "Min of [64] is 64 at index 4. However, arr[3] is 25. 64 is not < 25.",
      stateChange: "minIndex remains 3. Swap arr[3] and arr[3] (no effect). Array: [11, 12, 22, 25, 64]"
    }
  ],
  codeExplanation: {
    language: "cpp",
    code: `void selectionSort(vector<int>& arr)
{
    int n = arr.size();

    for(int i = 0; i < n - 1; i++)
    {
        int minIndex = i;

        for(int j = i + 1; j < n; j++)
        {
            if(arr[j] < arr[minIndex])
                minIndex = j;
        }

        swap(arr[i], arr[minIndex]);
    }
}`,
    lines: [
      {
        line: 1,
        code: "void selectionSort(vector<int>& arr)",
        explanation: "Function signature taking a reference to the array.",
        purpose: "Defines the sorting function which works in-place.",
        variables: ["arr"],
        memoryEffect: "Pass-by-reference avoids copying."
      },
      {
        line: 3,
        code: "int n = arr.size();",
        explanation: "Gets the length of the array.",
        purpose: "Used to determine loop bounds.",
        variables: ["n"],
        memoryEffect: "Allocates integer on stack."
      },
      {
        line: 5,
        code: "for(int i = 0; i < n - 1; i++)",
        explanation: "Outer loop runs n-1 times. The boundary between the sorted and unsorted subarrays moves one element to the right each pass.",
        purpose: "Controls the position where the next minimum element should be placed.",
        variables: ["i"],
        memoryEffect: "Allocates loop counter `i`."
      },
      {
        line: 7,
        code: "int minIndex = i;",
        explanation: "Assume the first element of the unsorted portion is the minimum.",
        purpose: "Initializes the minimum tracker for the current pass.",
        variables: ["minIndex"],
        memoryEffect: "Allocates integer `minIndex`."
      },
      {
        line: 9,
        code: "for(int j = i + 1; j < n; j++)",
        explanation: "Inner loop scans the remaining unsorted elements.",
        purpose: "Iterates through the unsorted portion to find the true minimum.",
        variables: ["j"],
        memoryEffect: "Allocates loop counter `j`."
      },
      {
        line: 11,
        code: "if(arr[j] < arr[minIndex])",
        explanation: "Checks if the current element is smaller than the smallest element found so far.",
        purpose: "Identifies a new minimum.",
        variables: ["arr[j]", "arr[minIndex]"],
        memoryEffect: "Reads two elements."
      },
      {
        line: 12,
        code: "minIndex = j;",
        explanation: "Updates the index of the minimum element.",
        purpose: "Keeps track of where the smallest element is located.",
        variables: ["minIndex"],
        memoryEffect: "Writes to integer `minIndex`."
      },
      {
        line: 15,
        code: "swap(arr[i], arr[minIndex]);",
        explanation: "Swaps the found minimum element with the first element of the unsorted portion.",
        purpose: "Places the minimum element into its correct sorted position.",
        variables: ["arr[i]", "arr[minIndex]"],
        memoryEffect: "Writes back the swapped values to the array (only once per outer loop pass)."
      }
    ]
  },
  visualizerPath: "/sorting/selection-sort/visualizer"
};
