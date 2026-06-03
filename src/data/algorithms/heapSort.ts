import { AlgorithmModuleData } from "../../types/AlgorithmModule";

export const heapSortData: AlgorithmModuleData = {
  id: "heap-sort",
  title: "Heap Sort",
  category: "Sorting",
  complexities: {
    time: "O(n log n)",
    space: "O(1)"
  },
  overview: {
    whatIsIt: "Heap Sort is a comparison-based sorting algorithm based on a Binary Heap data structure. It works by first converting the array into a Max Heap (Heap Construction), ensuring that the largest element is at the root. It then repeatedly extracts the maximum element from the heap and places it at the end of the array, shrinking the heap size and restoring the heap property (Heapify).",
    whyUseful: "It is an in-place algorithm like Selection Sort but is significantly more efficient due to the logarithmic height of the binary heap, guaranteeing O(n log n) time complexity even in the worst case.",
    whenToUse: "Use Heap Sort when you need a guaranteed O(n log n) sorting time with strictly O(1) auxiliary space, especially in embedded systems with strict memory limits.",
    realWorldApplications: [
      "Operating systems for scheduling tasks (priority queues).",
      "Systems with strict memory bounds and real-time constraints.",
      "Introsort algorithms (used in C++ std::sort) use Heap Sort as a fallback when Quick Sort recursion exceeds a depth limit."
    ],
    advantages: [
      "Strict O(n log n) worst-case time complexity, outperforming Quick Sort in worst-case scenarios.",
      "Requires O(1) auxiliary space (if implemented iteratively, or O(log n) if recursive), unlike Merge Sort.",
      "Inherently related to Priority Queues."
    ],
    limitations: [
      "Not a stable sort; equal elements may not retain their original relative order.",
      "Has poor cache locality compared to Quick Sort, making it slower in practice.",
      "Hidden constant factors are generally higher than Quick Sort."
    ],
    example: {
      input: "[12, 11, 13, 5, 6, 7]",
      output: "[5, 6, 7, 11, 12, 13]",
      explanation: "The array is built into a Max Heap where 13 becomes the root. 13 is swapped with the last element 7, and the heap size reduces. The heap is restored, bringing 12 to the root, which is then extracted, and so on."
    }
  },
  theory: {
    concept: "A Max Heap is a Complete Binary Tree where the value of a node is greater than or equal to the values of its children. In an array representation of a heap, for a node at index i, its left child is at 2*i + 1, and its right child is at 2*i + 2.",
    mathematicalExplanation: "Building the heap takes O(n) time. Extracting the maximum element and heapifying the tree takes O(log n) time. Doing this n times results in an O(n log n) overall time complexity.",
    cumulativeSums: "The 'heapify' procedure compares a node with its children and swaps it with the largest child, recursively pushing smaller elements down to maintain the Max Heap property.",
    visualDiagramData: "Array representation of heap:\nParent: i\nLeft Child: 2i + 1\nRight Child: 2i + 2\n\nBuild Max Heap:\nStart from the last non-leaf node (n/2 - 1) down to 0, calling heapify on each.",
    rangeQueryExplanation: "Time Complexity:\n- Best/Average/Worst Case: O(n log n)\nSpace Complexity: O(1) iterative or O(log n) recursive.\nStable: No"
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Initial call on [12, 11, 13, 5, 6, 7]",
      formula: "n = 6",
      calculation: "Last non-leaf node i = n/2 - 1 = 2",
      stateChange: "Begin building Max Heap."
    },
    {
      stepNumber: 2,
      description: "Build Max Heap (i = 2)",
      formula: "heapify(arr, 6, 2)",
      calculation: "Node 13 (index 2) has child 7 (index 5). 13 > 7. No swap.",
      stateChange: "Array remains [12, 11, 13, 5, 6, 7]"
    },
    {
      stepNumber: 3,
      description: "Build Max Heap (i = 1)",
      formula: "heapify(arr, 6, 1)",
      calculation: "Node 11 has children 5 and 6. 11 > 6. No swap.",
      stateChange: "Array remains [12, 11, 13, 5, 6, 7]"
    },
    {
      stepNumber: 4,
      description: "Build Max Heap (i = 0)",
      formula: "heapify(arr, 6, 0)",
      calculation: "Node 12 has children 11 and 13. Largest is 13. Swap 12 and 13.",
      stateChange: "Array becomes [13, 11, 12, 5, 6, 7]. Max heap built."
    },
    {
      stepNumber: 5,
      description: "Extract Elements",
      formula: "Swap root with last element, reduce size, heapify(0)",
      calculation: "Swap 13 and 7. Array: [7, 11, 12, 5, 6, 13]. heapify(arr, 5, 0)",
      stateChange: "7 moves down, 12 moves up. Array becomes [12, 11, 7, 5, 6, 13]."
    }
  ],
  codeExplanation: {
    language: "cpp",
    code: `void heapify(vector<int>& arr, int n, int i)
{
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if(left < n && arr[left] > arr[largest])
        largest = left;

    if(right < n && arr[right] > arr[largest])
        largest = right;

    if(largest != i)
    {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(vector<int>& arr)
{
    int n = arr.size();

    for(int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    for(int i = n - 1; i > 0; i--)
    {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}`,
    lines: [
      {
        line: 1,
        code: "void heapify(vector<int>& arr, int n, int i)",
        explanation: "Maintains the max heap property for a subtree rooted at index i.",
        purpose: "Ensures the node at i is larger than its children. 'n' is the current heap size.",
        variables: ["n", "i"],
        memoryEffect: "Pushes frame onto stack."
      },
      {
        line: 3,
        code: "int largest = i; int left = 2 * i + 1; int right = 2 * i + 2;",
        explanation: "Assumes root i is the largest. Calculates indices for left and right children.",
        purpose: "Prepares variables to check children.",
        variables: ["largest", "left", "right"],
        memoryEffect: "Allocates variables."
      },
      {
        line: 7,
        code: "if(left < n && arr[left] > arr[largest]) largest = left;",
        explanation: "Checks if the left child exists (left < n) and is strictly greater than the current largest.",
        purpose: "Updates the largest pointer if necessary.",
        variables: ["arr[left]", "arr[largest]"],
        memoryEffect: "Reads array values."
      },
      {
        line: 10,
        code: "if(right < n && arr[right] > arr[largest]) largest = right;",
        explanation: "Checks if the right child exists and is greater than the current largest.",
        purpose: "Updates the largest pointer again if right child is the maximum.",
        variables: ["arr[right]"],
        memoryEffect: "Reads array values."
      },
      {
        line: 13,
        code: "if(largest != i)",
        explanation: "If the largest element is not the root, a swap is needed to fix the heap property.",
        purpose: "Determines if heap property is violated.",
        variables: ["largest", "i"],
        memoryEffect: "Evaluates condition."
      },
      {
        line: 15,
        code: "swap(arr[i], arr[largest]); heapify(arr, n, largest);",
        explanation: "Swaps the root with the largest child and recursively heapifies the affected subtree.",
        purpose: "Propagates the smaller element downwards.",
        variables: ["arr[i]", "arr[largest]"],
        memoryEffect: "Modifies array in-place, recurses."
      },
      {
        line: 20,
        code: "void heapSort(vector<int>& arr)",
        explanation: "The main sorting function.",
        purpose: "Orchestrates heap construction and extraction.",
        variables: ["arr"],
        memoryEffect: "Pushes frame onto stack."
      },
      {
        line: 24,
        code: "for(int i = n / 2 - 1; i >= 0; i--)",
        explanation: "Iterates from the last non-leaf node up to the root.",
        purpose: "Builds a Max Heap from the unsorted array.",
        variables: ["i"],
        memoryEffect: "Loop variable i."
      },
      {
        line: 25,
        code: "heapify(arr, n, i);",
        explanation: "Calls heapify to sift down the node at i.",
        purpose: "Constructs the heap bottom-up in O(n) time.",
        variables: [],
        memoryEffect: "Executes heapify."
      },
      {
        line: 27,
        code: "for(int i = n - 1; i > 0; i--)",
        explanation: "Iteratively extracts the maximum element and places it at the end.",
        purpose: "Sorts the array by shrinking the heap.",
        variables: ["i"],
        memoryEffect: "Loop variable i."
      },
      {
        line: 29,
        code: "swap(arr[0], arr[i]); heapify(arr, i, 0);",
        explanation: "Swaps max element (root) with the last element of the heap, then restores heap property on root.",
        purpose: "Moves max element to sorted position, re-heapifies the remaining elements.",
        variables: ["arr[0]", "arr[i]"],
        memoryEffect: "Modifies array in-place, calls heapify."
      }
    ]
  },
  visualizerPath: "/sorting/heap-sort/visualizer"
};
