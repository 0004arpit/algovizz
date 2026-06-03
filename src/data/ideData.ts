export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface IDEAlgorithm {
  id: string;
  title: string;
  description: string;
  starterCode: string;
  testCases: TestCase[];
}

export interface IDECategory {
  category: string;
  algorithms: IDEAlgorithm[];
}

export const ideData: IDECategory[] = [
  {
    "category": "Sorting",
    "algorithms": [
      {
        "id": "bubble-sort",
        "title": "Bubble Sort",
        "description": "Bubble Sort is a simple sorting algorithm that repeatedly steps through the input list element by element, comparing the current element with the one after it, swapping their values if needed.",
        "starterCode": "void bubbleSort(vector<int>& arr)\n{\n    int n = arr.size();\n\n    for(int i = 0; i < n - 1; i++)\n    {\n        bool swapped = false;\n\n        for(int j = 0; j < n - i - 1; j++)\n        {\n            if(arr[j] > arr[j + 1])\n            {\n                swap(arr[j], arr[j + 1]);\n                swapped = true;\n            }\n        }\n\n        if(!swapped)\n            break;\n    }\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "heap-sort",
        "title": "Heap Sort",
        "description": "Heap Sort is a comparison-based sorting algorithm based on a Binary Heap data structure. It works by first converting the array into a Max Heap (Heap Construction), ensuring that the largest element is at the root. It then repeatedly extracts the maximum element from the heap and places it at the end of the array, shrinking the heap size and restoring the heap property (Heapify).",
        "starterCode": "void heapify(vector<int>& arr, int n, int i)\n{\n    int largest = i;\n    int left = 2 * i + 1;\n    int right = 2 * i + 2;\n\n    if(left < n && arr[left] > arr[largest])\n        largest = left;\n\n    if(right < n && arr[right] > arr[largest])\n        largest = right;\n\n    if(largest != i)\n    {\n        swap(arr[i], arr[largest]);\n        heapify(arr, n, largest);\n    }\n}\n\nvoid heapSort(vector<int>& arr)\n{\n    int n = arr.size();\n\n    for(int i = n / 2 - 1; i >= 0; i--)\n        heapify(arr, n, i);\n\n    for(int i = n - 1; i > 0; i--)\n    {\n        swap(arr[0], arr[i]);\n        heapify(arr, i, 0);\n    }\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "insertion-sort",
        "title": "Insertion Sort",
        "description": "Insertion Sort is a simple sorting algorithm that builds the final sorted array one item at a time. It works similarly to the way you might sort playing cards in your hands.",
        "starterCode": "void insertionSort(vector<int>& arr)\n{\n    int n = arr.size();\n\n    for(int i = 1; i < n; i++)\n    {\n        int key = arr[i];\n        int j = i - 1;\n\n        while(j >= 0 && arr[j] > key)\n        {\n            arr[j + 1] = arr[j];\n            j--;\n        }\n\n        arr[j + 1] = key;\n    }\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "merge-sort",
        "title": "Merge Sort",
        "description": "Merge Sort is a highly efficient, general-purpose, and comparison-based sorting algorithm that uses the Divide and Conquer paradigm. It works by recursively dividing the input array into two halves until each sub-array contains only one element, and then merging those sorted sub-arrays back together to produce the final sorted array.",
        "starterCode": "void merge(vector<int>& arr, int left, int mid, int right)\n{\n    vector<int> temp;\n    int i = left;\n    int j = mid + 1;\n\n    while(i <= mid && j <= right)\n    {\n        if(arr[i] <= arr[j])\n            temp.push_back(arr[i++]);\n        else\n            temp.push_back(arr[j++]);\n    }\n\n    while(i <= mid)\n        temp.push_back(arr[i++]);\n\n    while(j <= right)\n        temp.push_back(arr[j++]);\n\n    for(int k = 0; k < temp.size(); k++)\n        arr[left + k] = temp[k];\n}\n\nvoid mergeSort(vector<int>& arr, int left, int right)\n{\n    if(left >= right)\n        return;\n\n    int mid = left + (right - left) / 2;\n\n    mergeSort(arr, left, mid);\n    mergeSort(arr, mid + 1, right);\n\n    merge(arr, left, mid, right);\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "quick-sort",
        "title": "Quick Sort",
        "description": "Quick Sort is a highly efficient, in-place sorting algorithm that uses the Divide and Conquer strategy. It works by selecting a ",
        "starterCode": "int partition(vector<int>& arr, int low, int high)\n{\n    int pivot = arr[high];\n    int i = low - 1;\n\n    for(int j = low; j < high; j++)\n    {\n        if(arr[j] < pivot)\n        {\n            i++;\n            swap(arr[i], arr[j]);\n        }\n    }\n\n    swap(arr[i + 1], arr[high]);\n\n    return i + 1;\n}\n\nvoid quickSort(vector<int>& arr, int low, int high)\n{\n    if(low < high)\n    {\n        int pi = partition(arr, low, high);\n\n        quickSort(arr, low, pi - 1);\n\n        quickSort(arr, pi + 1, high);\n    }\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "selection-sort",
        "title": "Selection Sort",
        "description": "Selection Sort is a simple in-place comparison sorting algorithm that divides the input list into two parts: a sorted sublist of items which is built up from left to right, and a sublist of the remaining unsorted items.",
        "starterCode": "void selectionSort(vector<int>& arr)\n{\n    int n = arr.size();\n\n    for(int i = 0; i < n - 1; i++)\n    {\n        int minIndex = i;\n\n        for(int j = i + 1; j < n; j++)\n        {\n            if(arr[j] < arr[minIndex])\n                minIndex = j;\n        }\n\n        swap(arr[i], arr[minIndex]);\n    }\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      }
    ]
  },
  {
    "category": "Arrays",
    "algorithms": [
      {
        "id": "kadanes-algorithm",
        "title": "Kadane",
        "description": "Kadane",
        "starterCode": "int kadane(vector<int>& nums)\n{\n    int currentSum = nums[0];\n    int maxSum = nums[0];\n\n    for(int i = 1; i < nums.size(); i++)\n    {\n        currentSum = max(nums[i], currentSum + nums[i]);\n\n        maxSum = max(maxSum, currentSum);\n    }\n\n    return maxSum;\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "moore-voting",
        "title": "Moore Voting Algorithm",
        "description": "Moore",
        "starterCode": "int majorityElement(vector<int>& nums)\n{\n    int candidate = 0;\n    int count = 0;\n\n    for(int num : nums)\n    {\n        if(count == 0)\n        {\n            candidate = num;\n        }\n\n        if(num == candidate)\n        {\n            count++;\n        }\n        else\n        {\n            count--;\n        }\n    }\n\n    return candidate;\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "prefix-sum",
        "title": "Prefix Sum",
        "description": "A Prefix Sum array is an auxiliary array where each element at index i stores the cumulative sum of all elements from the beginning of the original array up to index i.",
        "starterCode": "vector<int> prefix(vector<int>& arr)\n{\n    int n = arr.size();\n    vector<int> prefix(n);\n    prefix[0] = arr[0];\n\n    for(int i = 1; i < n; i++)\n    {\n        prefix[i] = prefix[i - 1] + arr[i];\n    }\n\n    return prefix;\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "sweep-line",
        "title": "Sweep Line Algorithm",
        "description": "Sweep Line Algorithm is a computational geometry algorithm where a conceptual ",
        "starterCode": "int maxOverlap(vector<pair<int,int>>& intervals)\n{\n    vector<pair<int,int>> events;\n\n    for(auto& interval : intervals)\n    {\n        events.push_back({interval.first, 1});\n        events.push_back({interval.second, -1});\n    }\n\n    sort(events.begin(), events.end());\n\n    int active = 0;\n    int answer = 0;\n\n    for(auto& event : events)\n    {\n        active += event.second;\n        answer = max(answer, active);\n    }\n\n    return answer;\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      }
    ]
  },
  {
    "category": "Dynamic Programming",
    "algorithms": [
      {
        "id": "bitmask-dp",
        "title": "Traveling Salesman Problem (TSP)",
        "description": "The Traveling Salesman Problem (TSP) asks the following question: ",
        "starterCode": "\nint tsp(vector<vector<int>>& dist) {\n    int n = dist.size();\n    int VISITED_ALL = (1 << n) - 1;\n    vector<vector<int>> dp(1 << n, vector<int>(n, INT_MAX / 2));\n    \n    // Base case: Start at city 0\n    dp[1][0] = 0;\n    \n    for (int mask = 1; mask < (1 << n); mask++) {\n        for (int i = 0; i < n; i++) {\n            // If city i is visited in current mask\n            if ((mask & (1 << i))) {\n                for (int j = 0; j < n; j++) {\n                    // If city j is NOT visited\n                    if (!(mask & (1 << j))) {\n                        int nextMask = mask | (1 << j);\n                        dp[nextMask][j] = min(dp[nextMask][j], \n                                              dp[mask][i] + dist[i][j]);\n                    }\n                }\n            }\n        }\n    }\n    \n    int minCost = INT_MAX;\n    for (int i = 1; i < n; i++) {\n        minCost = min(minCost, dp[VISITED_ALL][i] + dist[i][0]);\n    }\n    \n    return minCost;\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "count-digit-sum",
        "title": "Count Numbers with Given Digit Sum",
        "description": "Digit DP is a specific technique used to count or evaluate numbers in a given range [L, R] that satisfy a certain property. This specific problem counts how many numbers from 0 to R have a digit sum exactly equal to a given target.",
        "starterCode": "\nstring R;\nint target;\nint dp[20][180][2];\n\nint dfs(int idx, int sum, int tight) {\n    if (sum > target) return 0;\n    if (idx == R.length()) return sum == target;\n    \n    if (dp[idx][sum][tight] != -1) \n        return dp[idx][sum][tight];\n        \n    int limit = tight ? R[idx] - '0' : 9;\n    int ans = 0;\n    \n    for (int d = 0; d <= limit; d++) {\n        int newTight = tight && (d == limit);\n        ans += dfs(idx + 1, sum + d, newTight);\n    }\n    \n    return dp[idx][sum][tight] = ans;\n}\n\nint countNumbers(string rightBound, int targetSum) {\n    R = rightBound;\n    target = targetSum;\n    memset(dp, -1, sizeof(dp));\n    return dfs(0, 0, 1);\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "house-robber",
        "title": "House Robber",
        "description": "House Robber is a classic 1D Dynamic Programming problem. You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, but adjacent houses have security systems connected. You cannot rob two adjacent houses.",
        "starterCode": "\nint rob(vector<int>& nums) {\n    int n = nums.size();\n    if (n == 0) return 0;\n    if (n == 1) return nums[0];\n    \n    vector<int> dp(n, 0);\n    dp[0] = nums[0];\n    dp[1] = max(nums[0], nums[1]);\n    \n    for (int i = 2; i < n; i++) {\n        dp[i] = max(dp[i - 1], dp[i - 2] + nums[i]);\n    }\n    \n    return dp[n - 1];\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "2d-dp",
        "title": "Longest Common Subsequence",
        "description": "The Longest Common Subsequence (LCS) problem is finding the longest subsequence common to all sequences in a set of sequences (often just two sequences). It differs from the longest common substring: unlike substrings, subsequences are not required to occupy consecutive positions within the original sequences.",
        "starterCode": "\nint longestCommonSubsequence(string text1, string text2) {\n    int m = text1.length();\n    int n = text2.length();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n    \n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (text1[i - 1] == text2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1] + 1;\n            } else {\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    \n    return dp[m][n];\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "unique-paths",
        "title": "Unique Paths",
        "description": "Unique Paths is a grid-based Dynamic Programming problem. A robot is located at the top-left corner of an m x n grid and wants to reach the bottom-right corner. It can only move either down or right at any point in time. The algorithm calculates the total number of unique paths.",
        "starterCode": "\nint uniquePaths(int m, int n) {\n    vector<vector<int>> dp(m, vector<int>(n, 1));\n    \n    for (int i = 1; i < m; i++) {\n        for (int j = 1; j < n; j++) {\n            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];\n        }\n    }\n    \n    return dp[m - 1][n - 1];\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "interval-dp",
        "title": "Matrix Chain Multiplication",
        "description": "Matrix Chain Multiplication determines the most efficient way to multiply a given sequence of matrices. The problem is not actually to perform the multiplications, but merely to decide the sequence of the matrix multiplications involved.",
        "starterCode": "\nint matrixChainOrder(vector<int>& arr) {\n    int n = arr.size();\n    vector<vector<int>> dp(n, vector<int>(n, 0));\n    \n    // length is the chain length\n    for (int length = 2; length < n; length++) {\n        for (int i = 1; i < n - length + 1; i++) {\n            int j = i + length - 1;\n            dp[i][j] = INT_MAX;\n            \n            // k is the split point\n            for (int k = i; k < j; k++) {\n                int cost = dp[i][k] + dp[k + 1][j] + \n                           arr[i - 1] * arr[k] * arr[j];\n                if (cost < dp[i][j]) {\n                    dp[i][j] = cost;\n                }\n            }\n        }\n    }\n    return dp[1][n - 1];\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "intro-dp",
        "title": "Fibonacci (Introduction to DP)",
        "description": "The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding ones. Dynamic Programming solves this optimally by storing previous results (tabulation or memoization) instead of recomputing them recursively.",
        "starterCode": "\nint fibonacci(int n) {\n    if (n <= 1) return n;\n    vector<int> dp(n + 1, 0);\n    dp[0] = 0;\n    dp[1] = 1;\n    for (int i = 2; i <= n; i++) {\n        dp[i] = dp[i - 1] + dp[i - 2];\n    }\n    return dp[n];\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "knapsack-dp",
        "title": "0/1 Knapsack",
        "description": "The 0/1 Knapsack problem is a combinatorial optimization problem. Given a set of items, each with a weight and a value, determine the number of each item to include in a collection so that the total weight is less than or equal to a given limit and the total value is as large as possible. ",
        "starterCode": "\nint knapsack(int W, vector<int>& weights, vector<int>& values) {\n    int n = weights.size();\n    vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));\n    \n    for (int i = 1; i <= n; i++) {\n        for (int w = 1; w <= W; w++) {\n            if (weights[i - 1] <= w) {\n                dp[i][w] = max(dp[i - 1][w], \n                               values[i - 1] + dp[i - 1][w - weights[i - 1]]);\n            } else {\n                dp[i][w] = dp[i - 1][w];\n            }\n        }\n    }\n    \n    return dp[n][W];\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "edit-distance",
        "title": "Edit Distance (Levenshtein)",
        "description": "Edit Distance (also known as Levenshtein Distance) calculates the minimum number of single-character edits (insertions, deletions, or substitutions) required to change one word into another.",
        "starterCode": "\nint minDistance(string word1, string word2) {\n    int m = word1.length(), n = word2.length();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1));\n    \n    for (int i = 0; i <= m; i++) dp[i][0] = i;\n    for (int j = 0; j <= n; j++) dp[0][j] = j;\n    \n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (word1[i - 1] == word2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = 1 + min({dp[i - 1][j], \n                                    dp[i][j - 1], \n                                    dp[i - 1][j - 1]});\n            }\n        }\n    }\n    return dp[m][n];\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "subsequence-dp",
        "title": "Longest Increasing Subsequence",
        "description": "The Longest Increasing Subsequence (LIS) problem is to find the length of the longest subsequence of a given sequence such that all elements of the subsequence are sorted in strictly increasing order.",
        "starterCode": "\nint lengthOfLIS(vector<int>& nums) {\n    int n = nums.size();\n    if (n == 0) return 0;\n    vector<int> dp(n, 1);\n    int maxLIS = 1;\n    \n    for (int i = 1; i < n; i++) {\n        for (int j = 0; j < i; j++) {\n            if (nums[i] > nums[j]) {\n                dp[i] = max(dp[i], dp[j] + 1);\n            }\n        }\n        maxLIS = max(maxLIS, dp[i]);\n    }\n    \n    return maxLIS;\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "max-path-sum",
        "title": "Maximum Path Sum in Binary Tree",
        "description": "Maximum Path Sum finds the path in a binary tree that has the maximum sum of node values. The path may start and end at any node in the tree.",
        "starterCode": "\nint globalMax;\n\nint maxPathSum(TreeNode* root) {\n    globalMax = INT_MIN;\n    dfs(root);\n    return globalMax;\n}\n\nint dfs(TreeNode* node) {\n    if (!node) return 0;\n    \n    int left = max(0, dfs(node->left));\n    int right = max(0, dfs(node->right));\n    \n    globalMax = max(globalMax, node->val + left + right);\n    \n    return node->val + max(left, right);\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      }
    ]
  },
  {
    "category": "Graphs",
    "algorithms": [
      {
        "id": "bellman-ford",
        "title": "Bellman-Ford Algorithm",
        "description": "The Bellman-Ford algorithm computes shortest paths from a single source vertex to all other vertices in a weighted graph, even with negative edge weights.",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "bfs",
        "title": "Breadth First Search",
        "description": "Breadth First Search (BFS) is a fundamental graph traversal algorithm that explores the graph level by level, moving outwards from a starting node.",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "dag-traversal",
        "title": "DAG Traversal & Analysis",
        "description": "DAG (Directed Acyclic Graph) traversal combines topological sorting with edge relaxation to find shortest paths in O(V+E) time.",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "dfs",
        "title": "Depth First Search",
        "description": "Depth First Search (DFS) is a graph traversal algorithm that explores as far as possible along each branch before backtracking.",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "dfs-topological-sort",
        "title": "DFS Topological Sort",
        "description": "DFS-based Topological Sort uses DFS post-order traversal to produce a valid topological ordering of a DAG.",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "dijkstra",
        "title": "Dijkstra",
        "description": "Dijkstra",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "dsu-connected-components",
        "title": "DSU Connected Components",
        "description": "Disjoint Set Union (Union-Find) efficiently tracks connected components by grouping elements into disjoint sets with union and find operations.",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "floyd-warshall",
        "title": "Floyd-Warshall Algorithm",
        "description": "Floyd-Warshall is a dynamic programming algorithm that finds shortest paths between all pairs of vertices in a weighted graph.",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "kahn",
        "title": "Kahn",
        "description": "Kahn",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "kosaraju",
        "title": "Kosaraju",
        "description": "Kosaraju",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "kruskal",
        "title": "Kruskal",
        "description": "Kruskal",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "prim",
        "title": "Prim",
        "description": "Prim",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "tarjan",
        "title": "Tarjan",
        "description": "Tarjan",
        "starterCode": "// Write your code here",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      }
    ]
  },
  {
    "category": "Strings",
    "algorithms": [
      {
        "id": "booth",
        "title": "Booth",
        "description": "Booth",
        "starterCode": "\nint minLexicographicRotation(string s) {\n    s += s;\n    int n = s.length();\n    vector<int> f(n, -1);\n    int k = 0;\n    \n    for (int j = 1; j < n; j++) {\n        char sj = s[j];\n        int i = f[j - k - 1];\n        while (i != -1 && sj != s[k + i + 1]) {\n            if (sj < s[k + i + 1]) k = j - i - 1;\n            i = f[i];\n        }\n        if (sj != s[k + i + 1]) {\n            if (sj < s[k]) k = j;\n            f[j - k] = -1;\n        } else {\n            f[j - k] = i + 1;\n        }\n    }\n    return k;\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "huffman",
        "title": "Huffman Coding",
        "description": "Huffman Coding is a lossless data compression algorithm. It assigns variable-length codes to input characters, with shorter codes assigned to more frequent characters.",
        "starterCode": "\nstruct Node {\n    char ch; int freq;\n    Node *left, *right;\n    Node(char c, int f) : ch(c), freq(f), left(NULL), right(NULL) {}\n};\n\nstruct comp {\n    bool operator()(Node* l, Node* r) {\n        return l->freq > r->freq;\n    }\n};\n\nvoid buildHuffmanTree(string text) {\n    unordered_map<char, int> freq;\n    for (char ch : text) freq[ch]++;\n    \n    priority_queue<Node*, vector<Node*>, comp> pq;\n    for (auto pair : freq) pq.push(new Node(pair.first, pair.second));\n    \n    while (pq.size() != 1) {\n        Node* left = pq.top(); pq.pop();\n        Node* right = pq.top(); pq.pop();\n        \n        Node* top = new Node('$', left->freq + right->freq);\n        top->left = left;\n        top->right = right;\n        pq.push(top);\n    }\n    // pq.top() is the root\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "kmp",
        "title": "KMP (Knuth-Morris-Pratt)",
        "description": "The Knuth-Morris-Pratt (KMP) algorithm is a linear-time string matching algorithm that finds all occurrences of a pattern within a given text.",
        "starterCode": "\nvoid computeLPSArray(string pat, int M, int* lps) {\n    int len = 0;\n    lps[0] = 0;\n    int i = 1;\n    while (i < M) {\n        if (pat[i] == pat[len]) {\n            len++;\n            lps[i] = len;\n            i++;\n        } else {\n            if (len != 0) {\n                len = lps[len - 1];\n            } else {\n                lps[i] = 0;\n                i++;\n            }\n        }\n    }\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "manacher",
        "title": "Manacher",
        "description": "Manacher",
        "starterCode": "\nstring longestPalindrome(string s) {\n    string t = \"#\";\n    for(char c: s) { t += c; t += \"#\"; }\n    int n = t.length(), C = 0, R = 0;\n    vector<int> P(n, 0);\n    int maxLen = 0, centerIndex = 0;\n    \n    for (int i = 0; i < n; i++) {\n        int mirror = 2 * C - i;\n        if (i < R) P[i] = min(R - i, P[mirror]);\n        \n        while (i + 1 + P[i] < n && i - 1 - P[i] >= 0 && t[i + 1 + P[i]] == t[i - 1 - P[i]])\n            P[i]++;\n            \n        if (i + P[i] > R) {\n            C = i;\n            R = i + P[i];\n        }\n        if (P[i] > maxLen) {\n            maxLen = P[i];\n            centerIndex = i;\n        }\n    }\n    return s.substr((centerIndex - maxLen) / 2, maxLen);\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "rabin-karp",
        "title": "Rabin-Karp Algorithm",
        "description": "Rabin-Karp is a string matching algorithm that uses hashing to find any one of a set of pattern strings in a text.",
        "starterCode": "\nvoid search(char pat[], char txt[], int q) {\n    int M = strlen(pat);\n    int N = strlen(txt);\n    int i, j, p = 0, t = 0, h = 1, d = 256;\n    for (i = 0; i < M - 1; i++) h = (h * d) % q;\n    for (i = 0; i < M; i++) {\n        p = (d * p + pat[i]) % q;\n        t = (d * t + txt[i]) % q;\n    }\n    for (i = 0; i <= N - M; i++) {\n        if (p == t) {\n            for (j = 0; j < M; j++) {\n                if (txt[i + j] != pat[j]) break;\n            }\n            if (j == M) cout << \"Pattern found at \" << i;\n        }\n        if (i < N - M) {\n            t = (d * (t - txt[i] * h) + txt[i + M]) % q;\n            if (t < 0) t = (t + q);\n        }\n    }\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "rolling-hash",
        "title": "Rolling Hash",
        "description": "A Rolling Hash is a hash function where the input is hashed in a window that moves through the data. It allows calculating the hash of a shifted window in O(1) time.",
        "starterCode": "\nlong long compute_hash(string const& s) {\n    const int p = 31;\n    const int m = 1e9 + 9;\n    long long hash_value = 0;\n    long long p_pow = 1;\n    for (char c : s) {\n        hash_value = (hash_value + (c - 'a' + 1) * p_pow) % m;\n        p_pow = (p_pow * p) % m;\n    }\n    return hash_value;\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "trie",
        "title": "Trie (Prefix Tree)",
        "description": "A Trie (Prefix Tree) is an N-ary tree data structure used for storing a dynamic set or associative array where the keys are usually strings.",
        "starterCode": "\nstruct TrieNode {\n    TrieNode* children[26];\n    bool isEndOfWord;\n    TrieNode() {\n        isEndOfWord = false;\n        for (int i = 0; i < 26; i++) children[i] = nullptr;\n    }\n};\n\nvoid insert(TrieNode* root, string key) {\n    TrieNode* curr = root;\n    for (char c : key) {\n        int index = c - 'a';\n        if (!curr->children[index])\n            curr->children[index] = new TrieNode();\n        curr = curr->children[index];\n    }\n    curr->isEndOfWord = true;\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "z-algorithm",
        "title": "Z Algorithm",
        "description": "The Z Algorithm is a string matching algorithm that finds all occurrences of a pattern in a text in linear time by using an auxiliary array called the Z-array.",
        "starterCode": "\nvector<int> getZarr(string str) {\n    int n = str.length();\n    vector<int> Z(n);\n    int L, R, k;\n    L = R = 0;\n    for (int i = 1; i < n; ++i) {\n        if (i > R) {\n            L = R = i;\n            while (R < n && str[R - L] == str[R])\n                R++;\n            Z[i] = R - L;\n            R--;\n        } else {\n            k = i - L;\n            if (Z[k] < R - i + 1)\n                Z[i] = Z[k];\n            else {\n                L = i;\n                while (R < n && str[R - L] == str[R])\n                    R++;\n                Z[i] = R - L;\n                R--;\n            }\n        }\n    }\n    return Z;\n}\n",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      }
    ]
  },
  {
    "category": "Trees",
    "algorithms": [
      {
        "id": "bfs",
        "title": "Tree BFS (Level Order)",
        "description": "Tree Breadth-First Search (Level Order Traversal) explores a tree level by level, visiting all nodes at the current depth before moving on to the next.",
        "starterCode": "void levelOrder(TreeNode* root) {\n    if (root == nullptr) return;\n    \n    queue<TreeNode*> q;\n    q.push(root);\n    \n    int level = 0;\n    while (!q.empty()) {\n        int size = q.size();\n        \n        // Process all nodes at current level\n        for (int i = 0; i < size; i++) {\n            TreeNode* curr = q.front();\n            q.pop();\n            \n            result[level].push_back(curr->val);\n            \n            if (curr->left) q.push(curr->left);\n            if (curr->right) q.push(curr->right);\n        }\n        level++;\n    }\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "bst",
        "title": "Binary Search Tree",
        "description": "A Binary Search Tree is a node-based binary tree data structure which has the following properties: The left subtree of a node contains only nodes with keys lesser than the node",
        "starterCode": "TreeNode* insert(TreeNode* root, int val) {\n    if (root == nullptr) {\n        return new TreeNode(val);\n    }\n    \n    if (val < root->val) {\n        root->left = insert(root->left, val);\n    } else if (val > root->val) {\n        root->right = insert(root->right, val);\n    }\n    \n    return root;\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "dfs",
        "title": "Tree DFS",
        "description": "Tree Depth-First Search (DFS) is a fundamental traversal technique used to explore all nodes of a tree by going as deep as possible before backtracking.",
        "starterCode": "void dfs(TreeNode* node) {\n    if (node == nullptr) return;\n    \n    // Pre-order: process node before children\n    preorder.push_back(node->val);\n    \n    // Traverse left\n    dfs(node->left);\n    \n    // In-order: process node between children\n    inorder.push_back(node->val);\n    \n    // Traverse right\n    dfs(node->right);\n    \n    // Post-order: process node after children\n    postorder.push_back(node->val);\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "lca",
        "title": "Lowest Common Ancestor",
        "description": "The Lowest Common Ancestor (LCA) of two nodes p and q in a tree is the lowest node that has both p and q as descendants.",
        "starterCode": "TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n    if (root == nullptr || root == p || root == q) {\n        return root;\n    }\n    \n    TreeNode* left = lowestCommonAncestor(root->left, p, q);\n    TreeNode* right = lowestCommonAncestor(root->right, p, q);\n    \n    if (left != nullptr && right != nullptr) {\n        return root;\n    }\n    \n    return left != nullptr ? left : right;\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      },
      {
        "id": "morris",
        "title": "Morris Traversal",
        "description": "Morris Traversal is a highly optimized tree traversal algorithm that achieves O(1) space complexity by temporarily modifying the tree structure (creating threads).",
        "starterCode": "void morrisInorder(TreeNode* root) {\n    TreeNode* curr = root;\n    \n    while (curr != nullptr) {\n        if (curr->left == nullptr) {\n            result.push_back(curr->val);\n            curr = curr->right;\n        } else {\n            TreeNode* pre = curr->left;\n            while (pre->right != nullptr && pre->right != curr) {\n                pre = pre->right;\n            }\n            \n            if (pre->right == nullptr) {\n                pre->right = curr;\n                curr = curr->left;\n            } else {\n                pre->right = nullptr;\n                result.push_back(curr->val);\n                curr = curr->right;\n            }\n        }\n    }\n}",
        "testCases": [
          {
            "input": "Input 1",
            "expectedOutput": "Output 1"
          },
          {
            "input": "Input 2",
            "expectedOutput": "Output 2"
          }
        ]
      }
    ]
  }
];
