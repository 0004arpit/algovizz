import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const quickSortData: AlgorithmModuleData = {
  id: "quick-sort",
  title: "Quick Sort",
  category: "Sorting",
  complexities: {
    time: "O(n log n)",
    space: "O(log n)"
  },
  overview: {
    whatIsIt: "Quick Sort is a highly efficient, in-place sorting algorithm that uses the Divide and Conquer strategy. It works by selecting a 'pivot' element from the array and partitioning the other elements into two sub-arrays according to whether they are less than or greater than the pivot. The sub-arrays are then sorted recursively.",
    whyUseful: "It is extremely fast in practice, typically outperforming Merge Sort and Heap Sort. Because it operates in-place, it requires very little additional memory.",
    whenToUse: "Use Quick Sort when average-case performance is critical, and memory usage needs to be minimized. It is standard in many system libraries (e.g., C++ std::sort) for in-memory sorting.",
    realWorldApplications: [
      "Built-in sorting functions in various programming languages (e.g., C, C++, Java for primitives).",
      "Sorting arrays where in-place modification is required.",
      "Information retrieval systems requiring fast sort of large datasets."
    ],
    advantages: [
      "In-place sorting algorithm (requires O(log n) auxiliary space for the recursion stack).",
      "Excellent average-case time complexity of O(n log n).",
      "Highly optimized for cache locality compared to Merge Sort."
    ],
    limitations: [
      "Worst-case time complexity is O(n²) if the pivot is chosen poorly (e.g., already sorted array with last element as pivot).",
      "Not a stable sort; equal elements may not retain their original relative order."
    ],
    example: {
      input: "[10, 80, 30, 90, 40, 50, 70]",
      output: "[10, 30, 40, 50, 70, 80, 90]",
      explanation: "70 is chosen as the pivot. The array is partitioned so elements < 70 are on the left, and > 70 are on the right. Then it recursively sorts the left and right partitions."
    }
  },
  theory: {
    concept: "Quick Sort revolves around the Partition function. In the Lomuto partition scheme, the last element is chosen as the pivot. Two pointers track the boundary between elements smaller than the pivot and the unexamined elements. As the array is scanned, elements smaller than the pivot are swapped into the left section.",
    mathematicalExplanation: "Average case: T(n) = 2T(n/2) + O(n) = O(n log n). Worst case (unbalanced partition): T(n) = T(n-1) + O(n) = O(n²).",
    cumulativeSums: "The recursive nature ensures that once a pivot is placed in its final sorted position, the sub-arrays to its left and right can be solved independently.",
    visualDiagramData: "Partitioning:\n[10, 80, 30, 90, 40, 50, 70]\nPivot = 70\ni tracks smaller elements.\nSwap 10, 30, 40, 50.\nFinal swap: pivot 70 with 80.\nResult: [10, 30, 40, 50, 70, 90, 80]",
    rangeQueryExplanation: "Time Complexity:\n- Best/Average Case: O(n log n)\n- Worst Case: O(n²)\nSpace Complexity: O(log n) recursion stack.\nStable: No"
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initial call on [10, 80, 30, 90, 40, 50, 70]",
      formula: "Pivot = 70. i = -1",
      calculation: "Scan j from 0 to 5",
      stateChange: "Compare elements with 70."
    },
    {
      stepNumber: 2,
      description: "Partitioning",
      formula: "If arr[j] < pivot, increment i and swap.",
      calculation: "10, 30, 40, 50 are all swapped into the left side (i increments to 3).",
      stateChange: "Array becomes [10, 30, 40, 50, 80, 90, 70]"
    },
    {
      stepNumber: 3,
      description: "Place pivot",
      formula: "Swap pivot with arr[i + 1]",
      calculation: "Swap 70 and 80.",
      stateChange: "Array becomes [10, 30, 40, 50, 70, 90, 80]. Pivot 70 is in its correct place."
    },
    {
      stepNumber: 4,
      description: "Recursive calls",
      formula: "quickSort(left) and quickSort(right)",
      calculation: "quickSort([10, 30, 40, 50]) and quickSort([90, 80])",
      stateChange: "Sub-arrays are recursively partitioned."
    }
  ],
  codeExplanation: {
    language: "cpp",
    code: `int partition(vector<int>& arr, int low, int high)
{
    int pivot = arr[high];
    int i = low - 1;

    for(int j = low; j < high; j++)
    {
        if(arr[j] < pivot)
        {
            i++;
            swap(arr[i], arr[j]);
        }
    }

    swap(arr[i + 1], arr[high]);

    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high)
{
    if(low < high)
    {
        int pi = partition(arr, low, high);

        quickSort(arr, low, pi - 1);

        quickSort(arr, pi + 1, high);
    }
}`,
    lines: [
      {
        line: 1,
        code: "int partition(vector<int>& arr, int low, int high)",
        explanation: "Function that rearranges the subarray around a pivot element.",
        purpose: "Places the pivot in its correct sorted position and groups smaller elements to its left.",
        variables: ["low", "high"],
        memoryEffect: "Pushes frame onto stack."
      },
      {
        line: 3,
        code: "int pivot = arr[high];",
        explanation: "Lomuto partition scheme selects the last element as the pivot.",
        purpose: "Defines the value to compare all other elements against.",
        variables: ["pivot"],
        memoryEffect: "Allocates integer."
      },
      {
        line: 4,
        code: "int i = low - 1;",
        explanation: "i tracks the boundary of the elements that are smaller than the pivot.",
        purpose: "Keeps track of where the next smaller element should be swapped to.",
        variables: ["i"],
        memoryEffect: "Allocates integer."
      },
      {
        line: 6,
        code: "for(int j = low; j < high; j++)",
        explanation: "Scans the subarray from left to right, up to the element just before the pivot.",
        purpose: "Evaluates each element against the pivot.",
        variables: ["j"],
        memoryEffect: "Allocates loop counter."
      },
      {
        line: 8,
        code: "if(arr[j] < pivot)",
        explanation: "If the current element is smaller than the pivot, it belongs in the left partition.",
        purpose: "Determines if a swap is necessary.",
        variables: ["arr[j]", "pivot"],
        memoryEffect: "Reads array value."
      },
      {
        line: 10,
        code: "i++; swap(arr[i], arr[j]);",
        explanation: "Expands the left partition (i++) and swaps the smaller element into it.",
        purpose: "Maintains the invariant that all elements up to index i are < pivot.",
        variables: ["arr[i]", "arr[j]"],
        memoryEffect: "Modifies array in-place."
      },
      {
        line: 15,
        code: "swap(arr[i + 1], arr[high]);",
        explanation: "Places the pivot element exactly after the last smaller element.",
        purpose: "Puts the pivot in its final, correct sorted position.",
        variables: ["arr[i + 1]", "arr[high]"],
        memoryEffect: "Modifies array in-place."
      },
      {
        line: 17,
        code: "return i + 1;",
        explanation: "Returns the final index of the pivot.",
        purpose: "Allows quickSort to split the array around this index.",
        variables: [],
        memoryEffect: "Pops stack frame."
      },
      {
        line: 20,
        code: "void quickSort(vector<int>& arr, int low, int high)",
        explanation: "Main recursive function.",
        purpose: "Recursively sorts the array using divide and conquer.",
        variables: ["low", "high"],
        memoryEffect: "Pushes frame onto stack."
      },
      {
        line: 22,
        code: "if(low < high)",
        explanation: "Base case: if the subarray has 0 or 1 elements, it is already sorted.",
        purpose: "Stops recursion when sorting is complete.",
        variables: ["low", "high"],
        memoryEffect: "Evaluates condition."
      },
      {
        line: 24,
        code: "int pi = partition(arr, low, high);",
        explanation: "Partitions the array and gets the pivot's final index (pi).",
        purpose: "Divides the problem.",
        variables: ["pi"],
        memoryEffect: "Executes partition function."
      },
      {
        line: 26,
        code: "quickSort(arr, low, pi - 1); quickSort(arr, pi + 1, high);",
        explanation: "Recursively sorts the sub-arrays to the left and right of the pivot.",
        purpose: "Conquers the sub-problems.",
        variables: [],
        memoryEffect: "Increases recursion stack depth."
      }
    ]
  },
  visualizerPath: "/sorting/quick-sort/visualizer"
};
