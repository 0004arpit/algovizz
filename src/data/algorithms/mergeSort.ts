import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const mergeSortData: AlgorithmModuleData = {
  id: "merge-sort",
  title: "Merge Sort",
  category: "Sorting",
  complexities: {
    time: "O(n log n)",
    space: "O(n)"
  },
  overview: {
    whatIsIt: "Merge Sort is a highly efficient, general-purpose, and comparison-based sorting algorithm that uses the Divide and Conquer paradigm. It works by recursively dividing the input array into two halves until each sub-array contains only one element, and then merging those sorted sub-arrays back together to produce the final sorted array.",
    whyUseful: "Because it guarantees a worst-case time complexity of O(n log n), it is extremely reliable. The merging process ensures that the algorithm is stable, meaning it preserves the relative order of equal elements.",
    whenToUse: "Use Merge Sort for large datasets, linked lists, or when you need a stable sort with a guaranteed O(n log n) runtime. It is also excellent for external sorting where data cannot fit entirely in memory.",
    realWorldApplications: [
      "Sorting extremely large datasets that don't fit into memory (External Sorting).",
      "Sorting linked lists in O(n log n) time without requiring extra space.",
      "Used extensively in languages like Java (for sorting objects) and Python (as the basis for Timsort)."
    ],
    advantages: [
      "Consistent performance: Always runs in O(n log n) regardless of the initial order.",
      "Stable sorting algorithm.",
      "Highly parallelizable due to the divide-and-conquer approach.",
      "Excellent for sequential access data like linked lists."
    ],
    limitations: [
      "Requires O(n) auxiliary space for the temporary array during the merge phase.",
      "Slightly slower than Quick Sort in practice for typical in-memory arrays due to memory overhead."
    ],
    example: {
      input: "[38, 27, 43, 3, 9, 82, 10]",
      output: "[3, 9, 10, 27, 38, 43, 82]",
      explanation: "The array is divided into [38, 27, 43, 3] and [9, 82, 10], then recursively broken down to single elements. Finally, they are merged back in sorted order."
    }
  },
  theory: {
    concept: "Merge Sort follows a Divide and Conquer approach. The array is recursively split down the middle until the base case of size 1 is reached. Then, adjacent sub-arrays are merged by comparing their smallest elements one by one.",
    mathematicalExplanation: "Let T(n) be the time complexity. The recurrence relation is T(n) = 2T(n/2) + O(n). By the Master Theorem, this resolves to O(n log n).",
    cumulativeSums: "The merge phase takes two sorted arrays and uses two pointers to linearly scan and pick the smallest element, copying it into a temporary array. Once merged, the temporary array is copied back to the original array.",
    visualDiagramData: "Tree Structure:\nLevel 0: [38, 27, 43, 3]\nLevel 1: [38, 27]   [43, 3]\nLevel 2: [38] [27]   [43] [3]\nMerge: [27, 38]   [3, 43]\nFinal: [3, 27, 38, 43]",
    rangeQueryExplanation: "Time Complexity:\n- Best/Average/Worst Case: O(n log n)\nSpace Complexity: O(n) (For the temporary merge array)\nStable: Yes"
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Divide phase for array [38, 27, 43, 3]",
      formula: "Find mid = left + (right - left) / 2",
      calculation: "mid = 0 + (3 - 0) / 2 = 1",
      stateChange: "Split into [38, 27] and [43, 3]"
    },
    {
      stepNumber: 2,
      description: "Recursive divide on [38, 27]",
      formula: "mid = 0",
      calculation: "Split into [38] and [27]",
      stateChange: "Base case reached (size 1). Ready to merge."
    },
    {
      stepNumber: 3,
      description: "Merge [38] and [27]",
      formula: "Compare elements using pointers i and j.",
      calculation: "27 < 38",
      stateChange: "Temporary array gets [27, 38]. Copy back to original array."
    }
  ],
  codeExplanation: {
    language: "cpp",
    code: `void merge(vector<int>& arr, int left, int mid, int right)
{
    vector<int> temp;
    int i = left;
    int j = mid + 1;

    while(i <= mid && j <= right)
    {
        if(arr[i] <= arr[j])
            temp.push_back(arr[i++]);
        else
            temp.push_back(arr[j++]);
    }

    while(i <= mid)
        temp.push_back(arr[i++]);

    while(j <= right)
        temp.push_back(arr[j++]);

    for(int k = 0; k < temp.size(); k++)
        arr[left + k] = temp[k];
}

void mergeSort(vector<int>& arr, int left, int right)
{
    if(left >= right)
        return;

    int mid = left + (right - left) / 2;

    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);

    merge(arr, left, mid, right);
}`,
    lines: [
      {
        line: 1,
        code: "void merge(vector<int>& arr, int left, int mid, int right)",
        explanation: "Function that merges two sorted halves: arr[left..mid] and arr[mid+1..right].",
        purpose: "Combines two sorted sub-arrays into a single sorted sub-array.",
        variables: ["left", "mid", "right"],
        memoryEffect: "Pass-by-reference for array, values for indices."
      },
      {
        line: 3,
        code: "vector<int> temp;",
        explanation: "Creates a temporary array to hold the merged elements.",
        purpose: "Merge sort requires O(n) auxiliary space.",
        variables: ["temp"],
        memoryEffect: "Dynamic allocation of vector."
      },
      {
        line: 4,
        code: "int i = left; int j = mid + 1;",
        explanation: "i points to the left half, j points to the right half.",
        purpose: "Initialize pointers for scanning both halves.",
        variables: ["i", "j"],
        memoryEffect: "Allocates integers."
      },
      {
        line: 7,
        code: "while(i <= mid && j <= right)",
        explanation: "Loop runs as long as both halves have elements left to process.",
        purpose: "Compares elements from both halves to pick the smaller one.",
        variables: ["i", "j"],
        memoryEffect: "Reads array values."
      },
      {
        line: 10,
        code: "temp.push_back(arr[i++]);",
        explanation: "If left element is smaller or equal, append it and advance left pointer. The <= ensures stability.",
        purpose: "Maintains stability and sorted order.",
        variables: ["arr[i]"],
        memoryEffect: "Writes to temp array."
      },
      {
        line: 22,
        code: "for(int k = 0; k < temp.size(); k++)",
        explanation: "Copies the merged sorted elements back into the original array.",
        purpose: "Updates the original array with the sorted sub-array.",
        variables: ["k"],
        memoryEffect: "Writes to original array."
      },
      {
        line: 26,
        code: "void mergeSort(vector<int>& arr, int left, int right)",
        explanation: "The main recursive function that divides the array.",
        purpose: "Implements the divide step.",
        variables: ["left", "right"],
        memoryEffect: "Pushes new frame onto call stack."
      },
      {
        line: 28,
        code: "if(left >= right) return;",
        explanation: "Base case: if the sub-array has 1 or 0 elements, it's already sorted.",
        purpose: "Stops infinite recursion.",
        variables: ["left", "right"],
        memoryEffect: "Pops stack frame if true."
      },
      {
        line: 31,
        code: "int mid = left + (right - left) / 2;",
        explanation: "Finds the middle point avoiding integer overflow.",
        purpose: "Splits the array into two halves.",
        variables: ["mid"],
        memoryEffect: "Allocates integer."
      },
      {
        line: 33,
        code: "mergeSort(arr, left, mid); mergeSort(arr, mid + 1, right);",
        explanation: "Recursively sorts the left and right halves.",
        purpose: "Conquers the sub-problems.",
        variables: [],
        memoryEffect: "Increases call stack depth."
      }
    ]
  },
  visualizerPath: "/sorting/merge-sort/visualizer"
};
