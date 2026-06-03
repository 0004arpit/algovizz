import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const bubbleSortData: AlgorithmModuleData = {
  id: "bubble-sort",
  title: "Bubble Sort",
  category: "Sorting",
  complexities: {
    time: "O(n²)",
    space: "O(1)"
  },
  overview: {
    whatIsIt: "Bubble Sort is a simple sorting algorithm that repeatedly steps through the input list element by element, comparing the current element with the one after it, swapping their values if needed.",
    whyUseful: "It is called Bubble Sort because larger elements 'bubble' to the end of the array during each pass, while smaller elements slowly move towards the beginning.",
    whenToUse: "It is mostly useful for educational purposes, teaching sorting fundamentals, and understanding comparisons and swaps. In practice, it is inefficient for large datasets.",
    realWorldApplications: [
      "Teaching basic sorting fundamentals to beginners.",
      "Sorting extremely small datasets where overhead of more complex algorithms is unnecessary.",
      "Detecting whether a dataset is already sorted (if the optimized version with a 'swapped' flag is used)."
    ],
    advantages: [
      "Very easy to understand and implement.",
      "In-place sorting algorithm (requires O(1) additional space).",
      "Stable sorting algorithm (does not change the relative order of elements with equal keys)."
    ],
    limitations: [
      "Highly inefficient for large datasets with an Average and Worst Case Time Complexity of O(n²).",
      "Generally performs worse than other O(n²) algorithms like Insertion Sort."
    ],
    example: {
      input: "[5, 1, 4, 2, 8]",
      output: "[1, 2, 4, 5, 8]",
      explanation: "First pass: 5 > 1, swap -> [1, 5, 4, 2, 8]\n5 > 4, swap -> [1, 4, 5, 2, 8]\n5 > 2, swap -> [1, 4, 2, 5, 8]\n5 < 8, no swap -> [1, 4, 2, 5, 8]\nThe largest element '8' has bubbled to the end."
    }
  },
  theory: {
    concept: "Bubble Sort works by repeatedly swapping adjacent elements if they are in the wrong order. After each full pass, the next largest element is placed in its final sorted position.",
    mathematicalExplanation: "Let `arr` be an array of size `n`.\nWe iterate `i` from `0` to `n-1` (Outer Loop).\nFor each `i`, we iterate `j` from `0` to `n-i-1` (Inner Loop).\nIf `arr[j] > arr[j+1]`, we swap them.\nThe `-i` in the inner loop is an optimization because the last `i` elements are already sorted.",
    cumulativeSums: "By keeping track of a `swapped` flag during the inner loop, we can terminate early if no swaps occurred, meaning the array is already sorted (Optimization).",
    visualDiagramData: "Pass 1:\n[5] [1] [4] [2] [8] -> swap 5,1 -> [1] [5] [4] [2] [8]\n[1] [5] [4] [2] [8] -> swap 5,4 -> [1] [4] [5] [2] [8]\n[1] [4] [5] [2] [8] -> swap 5,2 -> [1] [4] [2] [5] [8]\n[1] [4] [2] [5] [8] -> 5<8, ok  -> [1] [4] [2] [5] [8]",
    rangeQueryExplanation: "Time Complexity:\n- Best Case: O(n) (Array is already sorted)\n- Average Case: O(n²)\n- Worst Case: O(n²)\nSpace Complexity: O(1) (In-place)"
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Start Outer Loop (i=0). Set swapped=false. Start Inner Loop (j=0).",
      formula: "Check arr[0] > arr[1]",
      calculation: "5 > 1",
      stateChange: "Swap arr[0] and arr[1]. Set swapped=true. Array: [1, 5, 4, 2, 8]"
    },
    {
      stepNumber: 2,
      description: "Inner Loop (j=1).",
      formula: "Check arr[1] > arr[2]",
      calculation: "5 > 4",
      stateChange: "Swap arr[1] and arr[2]. Array: [1, 4, 5, 2, 8]"
    },
    {
      stepNumber: 3,
      description: "Inner Loop (j=2).",
      formula: "Check arr[2] > arr[3]",
      calculation: "5 > 2",
      stateChange: "Swap arr[2] and arr[3]. Array: [1, 4, 2, 5, 8]"
    },
    {
      stepNumber: 4,
      description: "Inner Loop (j=3).",
      formula: "Check arr[3] > arr[4]",
      calculation: "5 < 8",
      stateChange: "No swap. Pass 1 complete. Array: [1, 4, 2, 5, 8]"
    },
    {
      stepNumber: 5,
      description: "Start Outer Loop (i=1). Set swapped=false. Inner Loop will only run until j=2 because last element is sorted.",
      formula: "Check arr[0] > arr[1] -> 1 < 4 (No swap)\nCheck arr[1] > arr[2] -> 4 > 2 (Swap)\nCheck arr[2] > arr[3] -> 4 < 5 (No swap)",
      calculation: "-",
      stateChange: "Array becomes: [1, 2, 4, 5, 8]. Pass 2 complete."
    }
  ],
  codeExplanation: {
    language: "cpp",
    code: `void bubbleSort(vector<int>& arr)
{
    int n = arr.size();

    for(int i = 0; i < n - 1; i++)
    {
        bool swapped = false;

        for(int j = 0; j < n - i - 1; j++)
        {
            if(arr[j] > arr[j + 1])
            {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }

        if(!swapped)
            break;
    }
}`,
    lines: [
      {
        line: 1,
        code: "void bubbleSort(vector<int>& arr)",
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
        explanation: "Outer loop runs n-1 times. After each pass, the largest remaining element is correctly placed at the end.",
        purpose: "Ensures we do enough passes to sort the array.",
        variables: ["i"],
        memoryEffect: "Allocates loop counter `i`."
      },
      {
        line: 7,
        code: "bool swapped = false;",
        explanation: "Flag to track if any swaps occurred in the current pass.",
        purpose: "Optimizes the algorithm. If no elements were swapped, the array is fully sorted and we can stop early.",
        variables: ["swapped"],
        memoryEffect: "Allocates boolean."
      },
      {
        line: 9,
        code: "for(int j = 0; j < n - i - 1; j++)",
        explanation: "Inner loop compares adjacent elements. It stops earlier each pass (n-i-1) because the last `i` elements are already sorted.",
        purpose: "Bubbles the largest element to the end of the unsorted portion.",
        variables: ["j"],
        memoryEffect: "Allocates loop counter `j`."
      },
      {
        line: 11,
        code: "if(arr[j] > arr[j + 1])",
        explanation: "Checks if the current element is greater than the next element.",
        purpose: "Determines if a swap is needed to fix the order.",
        variables: ["arr[j]", "arr[j+1]"],
        memoryEffect: "Reads two elements."
      },
      {
        line: 13,
        code: "swap(arr[j], arr[j + 1]);",
        explanation: "Swaps the two elements since they are out of order.",
        purpose: "Fixes the local inversion.",
        variables: [],
        memoryEffect: "Writes back the swapped values to the array."
      },
      {
        line: 14,
        code: "swapped = true;",
        explanation: "Records that a swap happened.",
        purpose: "Keeps the outer loop running.",
        variables: ["swapped"],
        memoryEffect: "Updates the boolean flag."
      },
      {
        line: 18,
        code: "if(!swapped)\n    break;",
        explanation: "If no swaps occurred in the entire inner loop, the array is sorted.",
        purpose: "Early termination optimization (Best case O(n)).",
        variables: ["swapped"],
        memoryEffect: "None."
      }
    ]
  },
  visualizerPath: "/sorting/bubble-sort/visualizer"
};
