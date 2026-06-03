import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const insertionSortData: AlgorithmModuleData = {
  id: "insertion-sort",
  title: "Insertion Sort",
  category: "Sorting",
  complexities: {
    time: "O(n²)",
    space: "O(1)",
  },
  overview: {
    whatIsIt: "Insertion Sort is a simple sorting algorithm that builds the final sorted array one item at a time. It works similarly to the way you might sort playing cards in your hands.",
    whyUseful: "It is very efficient for small data sets or for data sets that are already substantially sorted. In these cases, the time complexity can approach O(n).",
    whenToUse: "Use Insertion Sort for small arrays, or as the base case in more complex algorithms like Timsort or Introsort when the partition size becomes small. Also great when the array is nearly sorted.",
    realWorldApplications: [
      "Sorting a hand of playing cards.",
      "Used as the underlying algorithm for small subarrays in high-performance sorting algorithms (e.g., Python's Timsort).",
      "Online algorithms where elements are continuously added to an already sorted list."
    ],
    advantages: [
      "Simple to implement.",
      "Efficient for small data sets.",
      "Adaptive: Time complexity becomes O(n) for nearly sorted arrays.",
      "Stable: Does not change the relative order of elements with equal keys.",
      "In-place: Only requires a constant amount O(1) of additional memory space."
    ],
    limitations: [
      "Poor time complexity of O(n²) for large or randomly ordered data sets.",
      "Requires more writes than Selection Sort."
    ],
    example: {
      input: "[4, 3, 2, 10, 12, 1, 5, 6]",
      output: "[1, 2, 3, 4, 5, 6, 10, 12]",
      explanation: "Iterate from left to right. For each element, shift all larger elements in the sorted region to the right, then insert the current element into its correct position."
    }
  },
  theory: {
    concept: "The array is virtually split into a sorted and an unsorted part. Values from the unsorted part are picked and placed at the correct position in the sorted part by shifting elements.",
    mathematicalExplanation: "Let `arr` be an array of size `n`.\nWe iterate `i` from `1` to `n-1` (Outer Loop).\nWe store `arr[i]` in `key` and set `j = i - 1`.\nWe iterate `j` backwards as long as `j >= 0` and `arr[j] > key` (Inner Loop).\nInside the inner loop, we shift `arr[j]` to `arr[j+1]` and decrement `j`.\nAfter the inner loop, we place `key` at `arr[j+1]`.",
    cumulativeSums: "Unlike Bubble Sort or Selection Sort, Insertion Sort does not use blind swapping. Instead, it shifts elements to the right to make a 'hole' for the new element, reducing the number of memory writes slightly.",
    visualDiagramData: "Array: [4] [3] [2] [10] [1]\nStep 1 (i=1, key=3): [4, 4] -> insert 3 -> [3, 4, 2, 10, 1]\nStep 2 (i=2, key=2): [3, 4, 4] -> [3, 3, 4] -> insert 2 -> [2, 3, 4, 10, 1]",
    rangeQueryExplanation: "Time Complexity:\n- Best Case: O(n) (When array is already sorted)\n- Average Case: O(n²)\n- Worst Case: O(n²) (When array is reverse sorted)\nSpace Complexity: O(1) (In-place)\nStable: Yes"
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Start Outer Loop (i=1). Key is arr[1] = 25.",
      formula: "Compare key with elements in sorted portion (left to right from j=0).",
      calculation: "j=0, arr[0] (64) > key (25).",
      stateChange: "Shift 64 to right (arr[1] = 64). j becomes -1. Place key at arr[0]. Array becomes [25, 64, ...]"
    },
    {
      stepNumber: 2,
      description: "Start Outer Loop (i=2). Key is arr[2] = 12.",
      formula: "Compare key (12) with sorted portion.",
      calculation: "arr[1] (64) > 12. arr[0] (25) > 12.",
      stateChange: "Shift 64 and 25 to the right. Place 12 at arr[0]. Array becomes [12, 25, 64, ...]"
    }
  ],
  codeExplanation: {
    language: "cpp",
    code: `void insertionSort(vector<int>& arr)
{
    int n = arr.size();

    for(int i = 1; i < n; i++)
    {
        int key = arr[i];
        int j = i - 1;

        while(j >= 0 && arr[j] > key)
        {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}`,
    lines: [
      {
        line: 1,
        code: "void insertionSort(vector<int>& arr)",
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
        code: "for(int i = 1; i < n; i++)",
        explanation: "Outer loop starts from 1 because the first element (index 0) is considered trivially sorted.",
        purpose: "Iterates through the unsorted portion of the array.",
        variables: ["i"],
        memoryEffect: "Allocates loop counter `i`."
      },
      {
        line: 7,
        code: "int key = arr[i];",
        explanation: "Stores the value of the current element we want to insert into the sorted portion.",
        purpose: "We must store this because shifting elements to the right will overwrite `arr[i]`.",
        variables: ["key", "arr[i]"],
        memoryEffect: "Allocates integer `key`."
      },
      {
        line: 8,
        code: "int j = i - 1;",
        explanation: "Initializes `j` to point to the last element of the sorted portion.",
        purpose: "Prepares to scan the sorted portion backwards.",
        variables: ["j", "i"],
        memoryEffect: "Allocates integer `j`."
      },
      {
        line: 10,
        code: "while(j >= 0 && arr[j] > key)",
        explanation: "Inner loop runs as long as we haven't reached the beginning and the current sorted element is strictly greater than the key.",
        purpose: "Finds the correct insertion point for the `key` while simultaneously making room for it.",
        variables: ["j", "arr[j]", "key"],
        memoryEffect: "Reads `arr[j]`."
      },
      {
        line: 12,
        code: "arr[j + 1] = arr[j];",
        explanation: "Shifts the sorted element one position to the right.",
        purpose: "Creates a 'hole' for the key to be inserted.",
        variables: ["arr[j+1]", "arr[j]"],
        memoryEffect: "Writes to `arr[j+1]`."
      },
      {
        line: 13,
        code: "j--;",
        explanation: "Moves the pointer one step to the left to check the next element.",
        purpose: "Continues the backward scan.",
        variables: ["j"],
        memoryEffect: "Updates `j`."
      },
      {
        line: 16,
        code: "arr[j + 1] = key;",
        explanation: "Inserts the key into the correct position. `j+1` is used because `j` either reached -1 or pointed to an element <= key.",
        purpose: "Finalizes the insertion for the current pass.",
        variables: ["arr[j+1]", "key"],
        memoryEffect: "Writes to `arr[j+1]`."
      }
    ]
  },
  visualizerPath: "/sorting/insertion-sort/visualizer"
};
