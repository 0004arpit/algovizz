export interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
}

export interface IDEAlgorithm {
  id: string;
  title: string;
  description: string;
  starterCode: Record<string, string>;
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
        "description": "Given an array of N integers, sort the array in ascending order using the Bubble Sort algorithm.\\n\\n**Expected Time Complexity:** O(N^2)\\n**Expected Space Complexity:** O(1)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid bubbleSort(vector<int>& arr)\n{\n    int n = arr.size();\n\n    for(int i = 0; i < n - 1; i++)\n    {\n        bool swapped = false;\n\n        for(int j = 0; j < n - i - 1; j++)\n        {\n            if(arr[j] > arr[j + 1])\n            {\n                swap(arr[j], arr[j + 1]);\n                swapped = true;\n            }\n        }\n\n        if(!swapped)\n            break;\n    }\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        bubbleSort(arr);\n        for(int i=0; i<n; i++) {\n            cout << arr[i] << (i == n-1 ? \"\" : \" \");\n        }\n        cout << endl;\n    }\n    return 0;\n}\n"
        },
        "testCases": [
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5"
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15"
          },
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5",
            "isHidden": true
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15",
            "isHidden": true
          }
        ]
      },
      {
        "id": "heap-sort",
        "title": "Heap Sort",
        "description": "Given an array of N integers, sort the array in ascending order using the Heap Sort algorithm.\\n\\n**Expected Time Complexity:** O(N log N)\\n**Expected Space Complexity:** O(1)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid heapify(vector<int>& arr, int n, int i)\n{\n    int largest = i;\n    int left = 2 * i + 1;\n    int right = 2 * i + 2;\n\n    if(left < n && arr[left] > arr[largest])\n        largest = left;\n\n    if(right < n && arr[right] > arr[largest])\n        largest = right;\n\n    if(largest != i)\n    {\n        swap(arr[i], arr[largest]);\n        heapify(arr, n, largest);\n    }\n}\n\nvoid heapSort(vector<int>& arr)\n{\n    int n = arr.size();\n\n    for(int i = n / 2 - 1; i >= 0; i--)\n        heapify(arr, n, i);\n\n    for(int i = n - 1; i > 0; i--)\n    {\n        swap(arr[0], arr[i]);\n        heapify(arr, i, 0);\n    }\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        heapSort(arr);\n        for(int i=0; i<n; i++) {\n            cout << arr[i] << (i == n-1 ? \"\" : \" \");\n        }\n        cout << endl;\n    }\n    return 0;\n}\n"
        },
        "testCases": [
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5"
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15"
          },
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5",
            "isHidden": true
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15",
            "isHidden": true
          }
        ]
      },
      {
        "id": "insertion-sort",
        "title": "Insertion Sort",
        "description": "Given an array of N integers, sort the array in ascending order using the Insertion Sort algorithm.\\n\\n**Expected Time Complexity:** O(N^2)\\n**Expected Space Complexity:** O(1)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid insertionSort(vector<int>& arr)\n{\n    int n = arr.size();\n\n    for(int i = 1; i < n; i++)\n    {\n        int key = arr[i];\n        int j = i - 1;\n\n        while(j >= 0 && arr[j] > key)\n        {\n            arr[j + 1] = arr[j];\n            j--;\n        }\n\n        arr[j + 1] = key;\n    }\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        insertionSort(arr);\n        for(int i=0; i<n; i++) {\n            cout << arr[i] << (i == n-1 ? \"\" : \" \");\n        }\n        cout << endl;\n    }\n    return 0;\n}\n"
        },
        "testCases": [
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5"
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15"
          },
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5",
            "isHidden": true
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15",
            "isHidden": true
          }
        ]
      },
      {
        "id": "merge-sort",
        "title": "Merge Sort",
        "description": "Given an array of N integers, sort the array in ascending order using the Merge Sort algorithm.\\n\\n**Expected Time Complexity:** O(N log N)\\n**Expected Space Complexity:** O(N)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid merge(vector<int>& arr, int left, int mid, int right)\n{\n    vector<int> temp;\n    int i = left;\n    int j = mid + 1;\n\n    while(i <= mid && j <= right)\n    {\n        if(arr[i] <= arr[j])\n            temp.push_back(arr[i++]);\n        else\n            temp.push_back(arr[j++]);\n    }\n\n    while(i <= mid)\n        temp.push_back(arr[i++]);\n\n    while(j <= right)\n        temp.push_back(arr[j++]);\n\n    for(int k = 0; k < temp.size(); k++)\n        arr[left + k] = temp[k];\n}\n\nvoid mergeSort(vector<int>& arr, int left, int right)\n{\n    if(left >= right)\n        return;\n\n    int mid = left + (right - left) / 2;\n\n    mergeSort(arr, left, mid);\n    mergeSort(arr, mid + 1, right);\n\n    merge(arr, left, mid, right);\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        mergeSort(arr, 0, arr.size() - 1);\n        for(int i=0; i<n; i++) {\n            cout << arr[i] << (i == n-1 ? \"\" : \" \");\n        }\n        cout << endl;\n    }\n    return 0;\n}\n"
        },
        "testCases": [
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5"
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15"
          },
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5",
            "isHidden": true
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15",
            "isHidden": true
          }
        ]
      },
      {
        "id": "quick-sort",
        "title": "Quick Sort",
        "description": "Given an array of N integers, sort the array in ascending order using the Quick Sort algorithm.\\n\\n**Expected Time Complexity:** O(N log N)\\n**Expected Space Complexity:** O(log N)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint partition(vector<int>& arr, int low, int high)\n{\n    int pivot = arr[high];\n    int i = low - 1;\n\n    for(int j = low; j < high; j++)\n    {\n        if(arr[j] < pivot)\n        {\n            i++;\n            swap(arr[i], arr[j]);\n        }\n    }\n\n    swap(arr[i + 1], arr[high]);\n\n    return i + 1;\n}\n\nvoid quickSort(vector<int>& arr, int low, int high)\n{\n    if(low < high)\n    {\n        int pi = partition(arr, low, high);\n\n        quickSort(arr, low, pi - 1);\n\n        quickSort(arr, pi + 1, high);\n    }\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        quickSort(arr, 0, arr.size() - 1);\n        for(int i=0; i<n; i++) {\n            cout << arr[i] << (i == n-1 ? \"\" : \" \");\n        }\n        cout << endl;\n    }\n    return 0;\n}\n"
        },
        "testCases": [
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5"
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15"
          },
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5",
            "isHidden": true
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15",
            "isHidden": true
          }
        ]
      },
      {
        "id": "selection-sort",
        "title": "Selection Sort",
        "description": "Given an array of N integers, sort the array in ascending order using the Selection Sort algorithm.\\n\\n**Expected Time Complexity:** O(N^2)\\n**Expected Space Complexity:** O(1)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid selectionSort(vector<int>& arr)\n{\n    int n = arr.size();\n\n    for(int i = 0; i < n - 1; i++)\n    {\n        int minIndex = i;\n\n        for(int j = i + 1; j < n; j++)\n        {\n            if(arr[j] < arr[minIndex])\n                minIndex = j;\n        }\n\n        swap(arr[i], arr[minIndex]);\n    }\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        selectionSort(arr);\n        for(int i=0; i<n; i++) {\n            cout << arr[i] << (i == n-1 ? \"\" : \" \");\n        }\n        cout << endl;\n    }\n    return 0;\n}\n"
        },
        "testCases": [
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5"
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15"
          },
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "1 2 3 4 5",
            "isHidden": true
          },
          {
            "input": "6\n10 15 2 8 4 1",
            "expectedOutput": "1 2 4 8 10 15",
            "isHidden": true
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
        "description": "Given an integer array, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(1)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint kadane(vector<int>& nums)\n{\n    int currentSum = nums[0];\n    int maxSum = nums[0];\n\n    for(int i = 1; i < nums.size(); i++)\n    {\n        currentSum = max(nums[i], currentSum + nums[i]);\n\n        maxSum = max(maxSum, currentSum);\n    }\n\n    return maxSum;\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        int ans = kadane(arr);\n        cout << ans << endl;\n    }\n    return 0;\n}\n"
        },
        "testCases": [
          {
            "input": "9\n-2 1 -3 4 -1 2 1 -5 4",
            "expectedOutput": "6"
          },
          {
            "input": "5\n5 4 -1 7 8",
            "expectedOutput": "23"
          },
          {
            "input": "9\n-2 1 -3 4 -1 2 1 -5 4",
            "expectedOutput": "6",
            "isHidden": true
          },
          {
            "input": "5\n5 4 -1 7 8",
            "expectedOutput": "23",
            "isHidden": true
          }
        ]
      },
      {
        "id": "moore-voting",
        "title": "Moore Voting Algorithm",
        "description": "Given an array of size N, find the majority element. The majority element is the element that appears more than floor(N/2) times. You may assume that the majority element always exists in the array.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(1)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint majorityElement(vector<int>& nums)\n{\n    int candidate = 0;\n    int count = 0;\n\n    for(int num : nums)\n    {\n        if(count == 0)\n        {\n            candidate = num;\n        }\n\n        if(num == candidate)\n        {\n            count++;\n        }\n        else\n        {\n            count--;\n        }\n    }\n\n    return candidate;\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        int ans = majorityElement(arr);\n        cout << ans << endl;\n    }\n    return 0;\n}\n"
        },
        "testCases": [
          {
            "input": "3\n3 2 3",
            "expectedOutput": "3"
          },
          {
            "input": "7\n2 2 1 1 1 2 2",
            "expectedOutput": "2"
          },
          {
            "input": "3\n3 2 3",
            "expectedOutput": "3",
            "isHidden": true
          },
          {
            "input": "7\n2 2 1 1 1 2 2",
            "expectedOutput": "2",
            "isHidden": true
          }
        ]
      },
      {
        "id": "prefix-sum",
        "title": "Prefix Sum",
        "description": "Given an array of N integers, compute its prefix sum array where prefixSum[i] is the sum of all elements from index 0 to i.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(N)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> prefix(vector<int>& arr)\n{\n    int n = arr.size();\n    vector<int> prefix(n);\n    prefix[0] = arr[0];\n\n    for(int i = 1; i < n; i++)\n    {\n        prefix[i] = prefix[i - 1] + arr[i];\n    }\n\n    return prefix;\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        vector<int> ans = prefix(arr);\n        for(int i=0; i<n; i++) {\n            cout << ans[i] << (i == n-1 ? \"\" : \" \");\n        }\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "4\n1 2 3 4",
            "expectedOutput": "1 3 6 10"
          },
          {
            "input": "3\n1 1 1",
            "expectedOutput": "1 2 3"
          },
          {
            "input": "4\n1 2 3 4",
            "expectedOutput": "1 3 6 10",
            "isHidden": true
          },
          {
            "input": "3\n1 1 1",
            "expectedOutput": "1 2 3",
            "isHidden": true
          }
        ]
      },
      {
        "id": "sweep-line",
        "title": "Sweep Line Algorithm",
        "description": "Given a set of intervals, find the maximum number of overlapping intervals at any point.\\n\\n**Expected Time Complexity:** O(N log N)\\n**Expected Space Complexity:** O(N)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint maxOverlap(vector<pair<int,int>>& intervals)\n{\n    vector<pair<int,int>> events;\n\n    for(auto& interval : intervals)\n    {\n        events.push_back({interval.first, 1});\n        events.push_back({interval.second, -1});\n    }\n\n    sort(events.begin(), events.end());\n\n    int active = 0;\n    int answer = 0;\n\n    for(auto& event : events)\n    {\n        active += event.second;\n        answer = max(answer, active);\n    }\n\n    return answer;\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<pair<int,int>> intervals(n);\n        for(int i=0; i<n; i++) {\n            cin >> intervals[i].first >> intervals[i].second;\n        }\n        cout << maxOverlap(intervals) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "3\n1 3\n2 4\n3 5",
            "expectedOutput": "3"
          },
          {
            "input": "2\n1 2\n3 4",
            "expectedOutput": "1"
          },
          {
            "input": "3\n1 3\n2 4\n3 5",
            "expectedOutput": "3",
            "isHidden": true
          },
          {
            "input": "2\n1 2\n3 4",
            "expectedOutput": "1",
            "isHidden": true
          }
        ]
      },
      {
        "id": "binary-search",
        "title": "Binary Search",
        "description": "Given a sorted array of N distinct integers and a target value, return the index if the target is found. If not, return -1.\\n\\n**Expected Time Complexity:** O(log N)\\n**Expected Space Complexity:** O(1)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint binarySearch(vector<int>& arr, int target) {\n    int low = 0;\n    int high = arr.size() - 1;\n\n    while(low <= high) {\n        int mid = low + (high - low) / 2;\n\n        if(arr[mid] == target)\n            return mid;\n\n        if(arr[mid] < target)\n            low = mid + 1;\n        else\n            high = mid - 1;\n    }\n\n    return -1;\n}\n\nint main() {\n    int n, target;\n    if (cin >> n >> target) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        cout << binarySearch(arr, target) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "5 7\n1 3 5 7 9",
            "expectedOutput": "3"
          },
          {
            "input": "6 4\n2 4 6 8 10 12",
            "expectedOutput": "1"
          },
          {
            "input": "5 10\n1 3 5 7 9",
            "expectedOutput": "-1"
          },
          {
            "input": "5 7\n1 3 5 7 9",
            "expectedOutput": "3",
            "isHidden": true
          },
          {
            "input": "6 4\n2 4 6 8 10 12",
            "expectedOutput": "1",
            "isHidden": true
          }
        ]
      },
      {
        "id": "next-greater-element",
        "title": "Next Greater Element",
        "description": "Given an array of N integers, find the next greater element for every element. The Next greater Element for an element x is the first greater element on the right side of x in the array. Elements for which no greater element exist, consider the next greater element as -1.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(N)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> nextGreaterElement(vector<int>& arr) {\n    int n = arr.size();\n    vector<int> ans(n, -1);\n    stack<int> st;\n\n    for(int i = n - 1; i >= 0; i--) {\n        while(!st.empty() && st.top() <= arr[i]) {\n            st.pop();\n        }\n        if(!st.empty()) {\n            ans[i] = st.top();\n        }\n        st.push(arr[i]);\n    }\n\n    return ans;\n}\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        vector<int> ans = nextGreaterElement(arr);\n        for(int i=0; i<n; i++) {\n            cout << ans[i] << (i == n - 1 ? \"\" : \" \");\n        }\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "4\n2 1 5 3",
            "expectedOutput": "5 5 -1 -1"
          },
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "-1 -1 -1 -1 -1"
          },
          {
            "input": "5\n1 2 3 4 5",
            "expectedOutput": "2 3 4 5 -1"
          },
          {
            "input": "4\n2 1 5 3",
            "expectedOutput": "5 5 -1 -1",
            "isHidden": true
          },
          {
            "input": "5\n5 4 3 2 1",
            "expectedOutput": "-1 -1 -1 -1 -1",
            "isHidden": true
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
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint tsp(vector<vector<int>>& dist) {\n    int n = dist.size();\n    int VISITED_ALL = (1 << n) - 1;\n    vector<vector<int>> dp(1 << n, vector<int>(n, INT_MAX / 2));\n    \n    // Base case: Start at city 0\n    dp[1][0] = 0;\n    \n    for (int mask = 1; mask < (1 << n); mask++) {\n        for (int i = 0; i < n; i++) {\n            // If city i is visited in current mask\n            if ((mask & (1 << i))) {\n                for (int j = 0; j < n; j++) {\n                    // If city j is NOT visited\n                    if (!(mask & (1 << j))) {\n                        int nextMask = mask | (1 << j);\n                        dp[nextMask][j] = min(dp[nextMask][j], \n                                              dp[mask][i] + dist[i][j]);\n                    }\n                }\n            }\n        }\n    }\n    \n    int minCost = INT_MAX;\n    for (int i = 1; i < n; i++) {\n        minCost = min(minCost, dp[VISITED_ALL][i] + dist[i][0]);\n    }\n    \n    return minCost;\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<vector<int>> dist(n, vector<int>(n));\n        for(int i=0; i<n; i++) {\n            for(int j=0; j<n; j++) cin >> dist[i][j];\n        }\n        cout << tsp(dist) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0",
            "expectedOutput": "80"
          },
          {
            "input": "4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0",
            "expectedOutput": "80",
            "isHidden": true
          },
          {
            "input": "4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0",
            "expectedOutput": "80",
            "isHidden": true
          }
        ]
      },
      {
        "id": "count-digit-sum",
        "title": "Count Numbers with Given Digit Sum",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstring R;\nint target;\nint dp[20][180][2];\n\nint dfs(int idx, int sum, int tight) {\n    if (sum > target) return 0;\n    if (idx == R.length()) return sum == target;\n    \n    if (dp[idx][sum][tight] != -1) \n        return dp[idx][sum][tight];\n        \n    int limit = tight ? R[idx] - '0' : 9;\n    int ans = 0;\n    \n    for (int d = 0; d <= limit; d++) {\n        int newTight = tight && (d == limit);\n        ans += dfs(idx + 1, sum + d, newTight);\n    }\n    \n    return dp[idx][sum][tight] = ans;\n}\n\nint countNumbers(string rightBound, int targetSum) {\n    R = rightBound;\n    target = targetSum;\n    memset(dp, -1, sizeof(dp));\n    return dfs(0, 0, 1);\n}\n\n\nint main() {\n    string R;\n    int sum;\n    if (cin >> R >> sum) {\n        cout << countNumbers(R, sum) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "20 5",
            "expectedOutput": "2"
          },
          {
            "input": "50 10",
            "expectedOutput": "4"
          },
          {
            "input": "20 5",
            "expectedOutput": "2",
            "isHidden": true
          },
          {
            "input": "50 10",
            "expectedOutput": "4",
            "isHidden": true
          }
        ]
      },
      {
        "id": "house-robber",
        "title": "House Robber",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint rob(vector<int>& nums) {\n    int n = nums.size();\n    if (n == 0) return 0;\n    if (n == 1) return nums[0];\n    \n    vector<int> dp(n, 0);\n    dp[0] = nums[0];\n    dp[1] = max(nums[0], nums[1]);\n    \n    for (int i = 2; i < n; i++) {\n        dp[i] = max(dp[i - 1], dp[i - 2] + nums[i]);\n    }\n    \n    return dp[n - 1];\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> nums(n);\n        for(int i=0; i<n; i++) cin >> nums[i];\n        cout << rob(nums) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "4\n1 2 3 1",
            "expectedOutput": "4"
          },
          {
            "input": "5\n2 7 9 3 1",
            "expectedOutput": "12"
          },
          {
            "input": "4\n1 2 3 1",
            "expectedOutput": "4",
            "isHidden": true
          },
          {
            "input": "5\n2 7 9 3 1",
            "expectedOutput": "12",
            "isHidden": true
          }
        ]
      },
      {
        "id": "2d-dp",
        "title": "Longest Common Subsequence",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint longestCommonSubsequence(string text1, string text2) {\n    int m = text1.length();\n    int n = text2.length();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n    \n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (text1[i - 1] == text2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1] + 1;\n            } else {\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    \n    return dp[m][n];\n}\n\n\nint main() {\n    string text1, text2;\n    if (cin >> text1 >> text2) {\n        cout << longestCommonSubsequence(text1, text2) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "abcde\nace",
            "expectedOutput": "3"
          },
          {
            "input": "abc\nabc",
            "expectedOutput": "3"
          },
          {
            "input": "abcde\nace",
            "expectedOutput": "3",
            "isHidden": true
          },
          {
            "input": "abc\nabc",
            "expectedOutput": "3",
            "isHidden": true
          }
        ]
      },
      {
        "id": "unique-paths",
        "title": "Unique Paths",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint uniquePaths(int m, int n) {\n    vector<vector<int>> dp(m, vector<int>(n, 1));\n    \n    for (int i = 1; i < m; i++) {\n        for (int j = 1; j < n; j++) {\n            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];\n        }\n    }\n    \n    return dp[m - 1][n - 1];\n}\n\n\nint main() {\n    int m, n;\n    if (cin >> m >> n) {\n        cout << uniquePaths(m, n) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "3 7",
            "expectedOutput": "28"
          },
          {
            "input": "3 2",
            "expectedOutput": "3"
          },
          {
            "input": "3 7",
            "expectedOutput": "28",
            "isHidden": true
          },
          {
            "input": "3 2",
            "expectedOutput": "3",
            "isHidden": true
          }
        ]
      },
      {
        "id": "interval-dp",
        "title": "Matrix Chain Multiplication",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint matrixChainOrder(vector<int>& arr) {\n    int n = arr.size();\n    vector<vector<int>> dp(n, vector<int>(n, 0));\n    \n    // length is the chain length\n    for (int length = 2; length < n; length++) {\n        for (int i = 1; i < n - length + 1; i++) {\n            int j = i + length - 1;\n            dp[i][j] = INT_MAX;\n            \n            // k is the split point\n            for (int k = i; k < j; k++) {\n                int cost = dp[i][k] + dp[k + 1][j] + \n                           arr[i - 1] * arr[k] * arr[j];\n                if (cost < dp[i][j]) {\n                    dp[i][j] = cost;\n                }\n            }\n        }\n    }\n    return dp[1][n - 1];\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for(int i=0; i<n; i++) cin >> arr[i];\n        cout << matrixChainOrder(arr) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "5\n40 20 30 10 30",
            "expectedOutput": "26000"
          },
          {
            "input": "4\n10 20 30 40",
            "expectedOutput": "18000"
          },
          {
            "input": "5\n40 20 30 10 30",
            "expectedOutput": "26000",
            "isHidden": true
          },
          {
            "input": "4\n10 20 30 40",
            "expectedOutput": "18000",
            "isHidden": true
          }
        ]
      },
      {
        "id": "intro-dp",
        "title": "Fibonacci (Introduction to DP)",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint fibonacci(int n) {\n    if (n <= 1) return n;\n    vector<int> dp(n + 1, 0);\n    dp[0] = 0;\n    dp[1] = 1;\n    for (int i = 2; i <= n; i++) {\n        dp[i] = dp[i - 1] + dp[i - 2];\n    }\n    return dp[n];\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        cout << fibonacci(n) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "4",
            "expectedOutput": "3"
          },
          {
            "input": "10",
            "expectedOutput": "55"
          },
          {
            "input": "4",
            "expectedOutput": "3",
            "isHidden": true
          },
          {
            "input": "10",
            "expectedOutput": "55",
            "isHidden": true
          }
        ]
      },
      {
        "id": "knapsack-dp",
        "title": "0/1 Knapsack",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint knapsack(int W, vector<int>& weights, vector<int>& values) {\n    int n = weights.size();\n    vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));\n    \n    for (int i = 1; i <= n; i++) {\n        for (int w = 1; w <= W; w++) {\n            if (weights[i - 1] <= w) {\n                dp[i][w] = max(dp[i - 1][w], \n                               values[i - 1] + dp[i - 1][w - weights[i - 1]]);\n            } else {\n                dp[i][w] = dp[i - 1][w];\n            }\n        }\n    }\n    \n    return dp[n][W];\n}\n\n\nint main() {\n    int n, W;\n    if (cin >> n >> W) {\n        vector<int> weights(n), values(n);\n        for(int i=0; i<n; i++) cin >> weights[i];\n        for(int i=0; i<n; i++) cin >> values[i];\n        cout << knapsack(W, weights, values) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "3 50\n10 20 30\n60 100 120",
            "expectedOutput": "220"
          },
          {
            "input": "4 5\n1 2 3 4\n2 4 4 5",
            "expectedOutput": "8"
          },
          {
            "input": "3 50\n10 20 30\n60 100 120",
            "expectedOutput": "220",
            "isHidden": true
          },
          {
            "input": "4 5\n1 2 3 4\n2 4 4 5",
            "expectedOutput": "8",
            "isHidden": true
          }
        ]
      },
      {
        "id": "edit-distance",
        "title": "Edit Distance (Levenshtein)",
        "description": "Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2 (insert, delete, replace).\\n\\n**Expected Time Complexity:** O(M * N)\\n**Expected Space Complexity:** O(M * N)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint minDistance(string word1, string word2) {\n    int m = word1.length(), n = word2.length();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1));\n    \n    for (int i = 0; i <= m; i++) dp[i][0] = i;\n    for (int j = 0; j <= n; j++) dp[0][j] = j;\n    \n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (word1[i - 1] == word2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = 1 + min({dp[i - 1][j], \n                                    dp[i][j - 1], \n                                    dp[i - 1][j - 1]});\n            }\n        }\n    }\n    return dp[m][n];\n}\n\n\nint main() {\n    string word1, word2;\n    if (cin >> word1 >> word2) {\n        cout << minDistance(word1, word2) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "horse\nros",
            "expectedOutput": "3"
          },
          {
            "input": "intention\nexecution",
            "expectedOutput": "5"
          },
          {
            "input": "horse\nros",
            "expectedOutput": "3",
            "isHidden": true
          },
          {
            "input": "intention\nexecution",
            "expectedOutput": "5",
            "isHidden": true
          }
        ]
      },
      {
        "id": "subsequence-dp",
        "title": "Longest Increasing Subsequence",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint lengthOfLIS(vector<int>& nums) {\n    int n = nums.size();\n    if (n == 0) return 0;\n    vector<int> dp(n, 1);\n    int maxLIS = 1;\n    \n    for (int i = 1; i < n; i++) {\n        for (int j = 0; j < i; j++) {\n            if (nums[i] > nums[j]) {\n                dp[i] = max(dp[i], dp[j] + 1);\n            }\n        }\n        maxLIS = max(maxLIS, dp[i]);\n    }\n    \n    return maxLIS;\n}\n\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> nums(n);\n        for(int i=0; i<n; i++) cin >> nums[i];\n        cout << lengthOfLIS(nums) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "8\n10 9 2 5 3 7 101 18",
            "expectedOutput": "4"
          },
          {
            "input": "6\n0 1 0 3 2 3",
            "expectedOutput": "4"
          },
          {
            "input": "8\n10 9 2 5 3 7 101 18",
            "expectedOutput": "4",
            "isHidden": true
          },
          {
            "input": "6\n0 1 0 3 2 3",
            "expectedOutput": "4",
            "isHidden": true
          }
        ]
      },
      {
        "id": "max-path-sum",
        "title": "Maximum Path Sum in Binary Tree",
        "description": "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. Return the maximum path sum of any non-empty path.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(H)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left;\n    TreeNode *right;\n    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n};\n\nint globalMax;\nint dfs(TreeNode* node);\n\nint maxPathSum(TreeNode* root) {\n    globalMax = -9999999;\n    dfs(root);\n    return globalMax;\n}\n\nint dfs(TreeNode* node) {\n    if (!node) return 0;\n    \n    int left = max(0, dfs(node->left));\n    int right = max(0, dfs(node->right));\n    \n    globalMax = max(globalMax, node->val + left + right);\n    \n    return node->val + max(left, right);\n}\n\nTreeNode* buildTree(vector<string>& nodes) {\n    if (nodes.empty() || nodes[0] == \"null\") return nullptr;\n    TreeNode* root = new TreeNode(stoi(nodes[0]));\n    queue<TreeNode*> q; q.push(root);\n    int i = 1;\n    while(!q.empty() && i < nodes.size()) {\n        TreeNode* curr = q.front(); q.pop();\n        if (nodes[i] != \"null\") {\n            curr->left = new TreeNode(stoi(nodes[i]));\n            q.push(curr->left);\n        }\n        i++;\n        if (i < nodes.size() && nodes[i] != \"null\") {\n            curr->right = new TreeNode(stoi(nodes[i]));\n            q.push(curr->right);\n        }\n        i++;\n    }\n    return root;\n}\n\nint main() {\n    string s;\n    vector<string> nodes;\n    while (cin >> s) {\n        nodes.push_back(s);\n    }\n    if (!nodes.empty()) {\n        TreeNode* root = buildTree(nodes);\n        cout << maxPathSum(root) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "1 2 3",
            "expectedOutput": "6"
          },
          {
            "input": "-10 9 20 null null 15 7",
            "expectedOutput": "42"
          },
          {
            "input": "1 2 3",
            "expectedOutput": "6",
            "isHidden": true
          },
          {
            "input": "-10 9 20 null null 15 7",
            "expectedOutput": "42",
            "isHidden": true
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
        "description": "Given a weighted graph, find the shortest paths from a source vertex to all other vertices. This algorithm also detects negative weight cycles.\\n\\n**Expected Time Complexity:** O(V * E)\\n**Expected Space Complexity:** O(V)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> bellmanFord(int V, int S, vector<vector<int>>& edges) {\n    vector<int> dist(V, 1e8);\n    dist[S] = 0;\n    for (int i = 0; i < V - 1; i++) {\n        for (auto& it : edges) {\n            int u = it[0];\n            int v = it[1];\n            int wt = it[2];\n            if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {\n                dist[v] = dist[u] + wt;\n            }\n        }\n    }\n    for (auto& it : edges) {\n        int u = it[0], v = it[1], wt = it[2];\n        if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {\n            return {-1}; // Negative cycle\n        }\n    }\n    return dist;\n}\n\nint main() {\n    int V, E, S;\n    if (cin >> V >> E >> S) {\n        vector<vector<int>> edges(E, vector<int>(3));\n        for(int i=0; i<E; i++) cin >> edges[i][0] >> edges[i][1] >> edges[i][2];\n        vector<int> res = bellmanFord(V, S, edges);\n        if(res.size() == 1 && res[0] == -1) cout << \"Negative Cycle\" << endl;\n        else {\n            for(int i=0; i<V; i++) cout << res[i] << (i==V-1?\"\":\" \");\n            cout << endl;\n        }\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "5 8 0\n0 1 -1\n0 2 4\n1 2 3\n1 3 2\n1 4 2\n3 2 5\n3 1 1\n4 3 -3",
            "expectedOutput": "0 -1 2 -2 1"
          },
          {
            "input": "3 3 0\n0 1 -5\n1 2 -6\n2 0 -9",
            "expectedOutput": "Negative Cycle"
          },
          {
            "input": "5 8 0\n0 1 -1\n0 2 4\n1 2 3\n1 3 2\n1 4 2\n3 2 5\n3 1 1\n4 3 -3",
            "expectedOutput": "0 -1 2 -2 1",
            "isHidden": true
          },
          {
            "input": "3 3 0\n0 1 -5\n1 2 -6\n2 0 -9",
            "expectedOutput": "Negative Cycle",
            "isHidden": true
          }
        ]
      },
      {
        "id": "bfs",
        "title": "Breadth First Search",
        "description": "Given a directed graph and a starting node, perform a Breadth-First Search traversal and output the visited nodes.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> bfsOfGraph(int V, vector<int> adj[]) {\n    vector<int> bfs;\n    vector<int> vis(V, 0);\n    queue<int> q;\n    q.push(0);\n    vis[0] = 1;\n    while (!q.empty()) {\n        int node = q.front();\n        q.pop();\n        bfs.push_back(node);\n        for (auto it : adj[node]) {\n            if (!vis[it]) {\n                q.push(it);\n                vis[it] = 1;\n            }\n        }\n    }\n    return bfs;\n}\n\nint main() {\n    int V, E;\n    if (cin >> V >> E) {\n        vector<int> adj[V];\n        for(int i=0; i<E; i++) {\n            int u, v; cin >> u >> v;\n            adj[u].push_back(v);\n            adj[v].push_back(u); // Undirected\n        }\n        for(int i=0; i<V; i++) sort(adj[i].begin(), adj[i].end());\n        vector<int> res = bfsOfGraph(V, adj);\n        for(int i=0; i<res.size(); i++) cout << res[i] << (i==res.size()-1?\"\":\" \");\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "5 4\n0 1\n0 2\n0 3\n2 4",
            "expectedOutput": "0 1 2 3 4"
          },
          {
            "input": "5 4\n0 1\n0 2\n0 3\n2 4",
            "expectedOutput": "0 1 2 3 4",
            "isHidden": true
          },
          {
            "input": "5 4\n0 1\n0 2\n0 3\n2 4",
            "expectedOutput": "0 1 2 3 4",
            "isHidden": true
          }
        ]
      },
      {
        "id": "dag-traversal",
        "title": "DAG Traversal & Analysis",
        "description": "Perform topological sorting on a Directed Acyclic Graph using DFS.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid topoSort(int node, vector<pair<int, int>> adj[], vector<int>& vis, stack<int>& st) {\n    vis[node] = 1;\n    for (auto it : adj[node]) {\n        int v = it.first;\n        if (!vis[v]) {\n            topoSort(v, adj, vis, st);\n        }\n    }\n    st.push(node);\n}\n\nvector<int> shortestPath(int N, int M, vector<vector<int>>& edges) {\n    vector<pair<int, int>> adj[N];\n    for (int i = 0; i < M; i++) {\n        int u = edges[i][0], v = edges[i][1], wt = edges[i][2];\n        adj[u].push_back({v, wt});\n    }\n    vector<int> vis(N, 0);\n    stack<int> st;\n    for (int i = 0; i < N; i++) {\n        if (!vis[i]) {\n            topoSort(i, adj, vis, st);\n        }\n    }\n    vector<int> dist(N, 1e9);\n    dist[0] = 0;\n    while (!st.empty()) {\n        int node = st.top();\n        st.pop();\n        if (dist[node] != 1e9) {\n            for (auto it : adj[node]) {\n                int v = it.first;\n                int wt = it.second;\n                if (dist[node] + wt < dist[v]) {\n                    dist[v] = dist[node] + wt;\n                }\n            }\n        }\n    }\n    for (int i = 0; i < N; i++) {\n        if (dist[i] == 1e9) dist[i] = -1;\n    }\n    return dist;\n}\n\nint main() {\n    int N, M;\n    if (cin >> N >> M) {\n        vector<vector<int>> edges(M, vector<int>(3));\n        for(int i=0; i<M; i++) cin >> edges[i][0] >> edges[i][1] >> edges[i][2];\n        vector<int> res = shortestPath(N, M, edges);\n        for(int i=0; i<N; i++) cout << res[i] << (i==N-1?\"\":\" \");\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "6 7\n0 1 2\n0 4 1\n1 2 3\n4 2 2\n4 5 4\n2 3 6\n5 3 1",
            "expectedOutput": "0 2 3 6 1 5"
          },
          {
            "input": "6 7\n0 1 2\n0 4 1\n1 2 3\n4 2 2\n4 5 4\n2 3 6\n5 3 1",
            "expectedOutput": "0 2 3 6 1 5",
            "isHidden": true
          },
          {
            "input": "6 7\n0 1 2\n0 4 1\n1 2 3\n4 2 2\n4 5 4\n2 3 6\n5 3 1",
            "expectedOutput": "0 2 3 6 1 5",
            "isHidden": true
          }
        ]
      },
      {
        "id": "dfs",
        "title": "Depth First Search",
        "description": "Given a directed graph and a starting node, perform a Depth-First Search traversal and output the visited nodes.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid dfs(int node, vector<int> adj[], vector<int>& vis, vector<int>& ls) {\n    vis[node] = 1;\n    ls.push_back(node);\n    for (auto it : adj[node]) {\n        if (!vis[it]) {\n            dfs(it, adj, vis, ls);\n        }\n    }\n}\n\nvector<int> dfsOfGraph(int V, vector<int> adj[]) {\n    vector<int> vis(V, 0);\n    vector<int> ls;\n    dfs(0, adj, vis, ls);\n    return ls;\n}\n\nint main() {\n    int V, E;\n    if (cin >> V >> E) {\n        vector<int> adj[V];\n        for(int i=0; i<E; i++) {\n            int u, v; cin >> u >> v;\n            adj[u].push_back(v);\n            adj[v].push_back(u); // Undirected\n        }\n        for(int i=0; i<V; i++) sort(adj[i].begin(), adj[i].end());\n        vector<int> res = dfsOfGraph(V, adj);\n        for(int i=0; i<res.size(); i++) cout << res[i] << (i==res.size()-1?\"\":\" \");\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "5 4\n0 1\n0 2\n0 3\n2 4",
            "expectedOutput": "0 1 2 4 3"
          },
          {
            "input": "5 4\n0 1\n0 2\n0 3\n2 4",
            "expectedOutput": "0 1 2 4 3",
            "isHidden": true
          },
          {
            "input": "5 4\n0 1\n0 2\n0 3\n2 4",
            "expectedOutput": "0 1 2 4 3",
            "isHidden": true
          }
        ]
      },
      {
        "id": "dfs-topological-sort",
        "title": "DFS Topological Sort",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid dfs(int node, vector<int> adj[], vector<int>& vis, stack<int>& st) {\n    vis[node] = 1;\n    for (auto it : adj[node]) {\n        if (!vis[it]) {\n            dfs(it, adj, vis, st);\n        }\n    }\n    st.push(node);\n}\n\nvector<int> topoSort(int V, vector<int> adj[]) {\n    vector<int> vis(V, 0);\n    stack<int> st;\n    for (int i = 0; i < V; i++) {\n        if (!vis[i]) {\n            dfs(i, adj, vis, st);\n        }\n    }\n    vector<int> res;\n    while (!st.empty()) {\n        res.push_back(st.top());\n        st.pop();\n    }\n    return res;\n}\n\nint main() {\n    int V, E;\n    if (cin >> V >> E) {\n        vector<int> adj[V];\n        for(int i=0; i<E; i++) {\n            int u, v; cin >> u >> v;\n            adj[u].push_back(v);\n        }\n        vector<int> res = topoSort(V, adj);\n        for(int i=0; i<res.size(); i++) cout << res[i] << (i==res.size()-1?\"\":\" \");\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "6 6\n5 0\n4 0\n5 2\n2 3\n3 1\n4 1",
            "expectedOutput": "5 4 2 3 1 0"
          },
          {
            "input": "6 6\n5 0\n4 0\n5 2\n2 3\n3 1\n4 1",
            "expectedOutput": "5 4 2 3 1 0",
            "isHidden": true
          },
          {
            "input": "6 6\n5 0\n4 0\n5 2\n2 3\n3 1\n4 1",
            "expectedOutput": "5 4 2 3 1 0",
            "isHidden": true
          }
        ]
      },
      {
        "id": "dijkstra",
        "title": "Dijkstra",
        "description": "Given a weighted graph and a source vertex, find the shortest paths from the source to all other vertices.\\n\\n**Expected Time Complexity:** O((V + E) log V)\\n**Expected Space Complexity:** O(V + E)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> dijkstra(int V, vector<vector<int>> adj[], int S) {\n    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\n    vector<int> dist(V, 1e9);\n    dist[S] = 0;\n    pq.push({0, S});\n    \n    while (!pq.empty()) {\n        int dis = pq.top().first;\n        int node = pq.top().second;\n        pq.pop();\n        \n        for (auto it : adj[node]) {\n            int edgeWeight = it[1];\n            int adjNode = it[0];\n            if (dis + edgeWeight < dist[adjNode]) {\n                dist[adjNode] = dis + edgeWeight;\n                pq.push({dist[adjNode], adjNode});\n            }\n        }\n    }\n    return dist;\n}\n\nint main() {\n    int V, E, S;\n    if (cin >> V >> E >> S) {\n        vector<vector<int>> adj[V];\n        for(int i=0; i<E; i++) {\n            int u, v, w; cin >> u >> v >> w;\n            adj[u].push_back({v, w});\n            adj[v].push_back({u, w});\n        }\n        vector<int> res = dijkstra(V, adj, S);\n        for(int i=0; i<V; i++) cout << res[i] << (i==V-1?\"\":\" \");\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "3 3 2\n0 1 1\n1 2 3\n0 2 6",
            "expectedOutput": "4 3 0"
          },
          {
            "input": "3 3 2\n0 1 1\n1 2 3\n0 2 6",
            "expectedOutput": "4 3 0",
            "isHidden": true
          },
          {
            "input": "3 3 2\n0 1 1\n1 2 3\n0 2 6",
            "expectedOutput": "4 3 0",
            "isHidden": true
          }
        ]
      },
      {
        "id": "dsu-connected-components",
        "title": "DSU Connected Components",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass DisjointSet {\n    vector<int> parent, size;\npublic:\n    DisjointSet(int n) {\n        parent.resize(n + 1);\n        size.resize(n + 1, 1);\n        for(int i = 0; i <= n; i++) parent[i] = i;\n    }\n    int findUPar(int node) {\n        if(node == parent[node]) return node;\n        return parent[node] = findUPar(parent[node]);\n    }\n    void unionBySize(int u, int v) {\n        int ulp_u = findUPar(u);\n        int ulp_v = findUPar(v);\n        if(ulp_u == ulp_v) return;\n        if(size[ulp_u] < size[ulp_v]) {\n            parent[ulp_u] = ulp_v;\n            size[ulp_v] += size[ulp_u];\n        } else {\n            parent[ulp_v] = ulp_u;\n            size[ulp_u] += size[ulp_v];\n        }\n    }\n};\n\nint countComponents(int n, vector<vector<int>>& edges) {\n    DisjointSet ds(n);\n    for(auto& it : edges) ds.unionBySize(it[0], it[1]);\n    int cnt = 0;\n    for(int i = 0; i < n; i++) {\n        if(ds.findUPar(i) == i) cnt++;\n    }\n    return cnt;\n}\n\nint main() {\n    int V, E;\n    if (cin >> V >> E) {\n        vector<vector<int>> edges(E, vector<int>(2));\n        for(int i=0; i<E; i++) cin >> edges[i][0] >> edges[i][1];\n        cout << countComponents(V, edges) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "5 3\n0 1\n1 2\n3 4",
            "expectedOutput": "2"
          },
          {
            "input": "5 3\n0 1\n1 2\n3 4",
            "expectedOutput": "2",
            "isHidden": true
          },
          {
            "input": "5 3\n0 1\n1 2\n3 4",
            "expectedOutput": "2",
            "isHidden": true
          }
        ]
      },
      {
        "id": "floyd-warshall",
        "title": "Floyd-Warshall Algorithm",
        "description": "Find the shortest paths between every pair of vertices in a given edge weighted directed graph.\\n\\n**Expected Time Complexity:** O(V^3)\\n**Expected Space Complexity:** O(V^2)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid shortest_distance(vector<vector<int>>& matrix) {\n    int n = matrix.size();\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) {\n            if (matrix[i][j] == -1) matrix[i][j] = 1e9;\n            if (i == j) matrix[i][j] = 0;\n        }\n    }\n    for (int k = 0; k < n; k++) {\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                matrix[i][j] = min(matrix[i][j], matrix[i][k] + matrix[k][j]);\n            }\n        }\n    }\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) {\n            if (matrix[i][j] == 1e9) matrix[i][j] = -1;\n        }\n    }\n}\n\nint main() {\n    int V;\n    if (cin >> V) {\n        vector<vector<int>> matrix(V, vector<int>(V));\n        for(int i=0; i<V; i++) {\n            for(int j=0; j<V; j++) cin >> matrix[i][j];\n        }\n        shortest_distance(matrix);\n        for(int i=0; i<V; i++) {\n            for(int j=0; j<V; j++) cout << matrix[i][j] << (j==V-1?\"\":\" \");\n            if (i != V-1) cout << endl;\n        }\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "4\n0 2 -1 -1\n1 0 3 -1\n-1 -1 0 -1\n3 5 4 0",
            "expectedOutput": "0 2 5 -1\n1 0 3 -1\n-1 -1 0 -1\n3 5 4 0"
          },
          {
            "input": "4\n0 2 -1 -1\n1 0 3 -1\n-1 -1 0 -1\n3 5 4 0",
            "expectedOutput": "0 2 5 -1\n1 0 3 -1\n-1 -1 0 -1\n3 5 4 0",
            "isHidden": true
          },
          {
            "input": "4\n0 2 -1 -1\n1 0 3 -1\n-1 -1 0 -1\n3 5 4 0",
            "expectedOutput": "0 2 5 -1\n1 0 3 -1\n-1 -1 0 -1\n3 5 4 0",
            "isHidden": true
          }
        ]
      },
      {
        "id": "kahn",
        "title": "Kahn",
        "description": "Given a Directed Acyclic Graph (DAG), find its topological sorting using Kahn's algorithm (BFS-based).\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> topoSort(int V, vector<int> adj[]) {\n    vector<int> indegree(V, 0);\n    for (int i = 0; i < V; i++) {\n        for (auto it : adj[i]) {\n            indegree[it]++;\n        }\n    }\n    queue<int> q;\n    for (int i = 0; i < V; i++) {\n        if (indegree[i] == 0) q.push(i);\n    }\n    vector<int> topo;\n    while (!q.empty()) {\n        int node = q.front();\n        q.pop();\n        topo.push_back(node);\n        for (auto it : adj[node]) {\n            indegree[it]--;\n            if (indegree[it] == 0) q.push(it);\n        }\n    }\n    return topo;\n}\n\nint main() {\n    int V, E;\n    if (cin >> V >> E) {\n        vector<int> adj[V];\n        for(int i=0; i<E; i++) {\n            int u, v; cin >> u >> v;\n            adj[u].push_back(v);\n        }\n        vector<int> res = topoSort(V, adj);\n        for(int i=0; i<res.size(); i++) cout << res[i] << (i==res.size()-1?\"\":\" \");\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "6 6\n5 0\n4 0\n5 2\n2 3\n3 1\n4 1",
            "expectedOutput": "4 5 0 2 3 1"
          },
          {
            "input": "6 6\n5 0\n4 0\n5 2\n2 3\n3 1\n4 1",
            "expectedOutput": "4 5 0 2 3 1",
            "isHidden": true
          },
          {
            "input": "6 6\n5 0\n4 0\n5 2\n2 3\n3 1\n4 1",
            "expectedOutput": "4 5 0 2 3 1",
            "isHidden": true
          }
        ]
      },
      {
        "id": "kosaraju",
        "title": "Kosaraju",
        "description": "Find all Strongly Connected Components (SCC) in a directed graph using Kosaraju's algorithm.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid dfs(int node, vector<int>& vis, vector<int> adj[], stack<int>& st) {\n    vis[node] = 1;\n    for (auto it : adj[node]) {\n        if (!vis[it]) dfs(it, vis, adj, st);\n    }\n    st.push(node);\n}\n\nvoid dfs3(int node, vector<int>& vis, vector<int> adjT[]) {\n    vis[node] = 1;\n    for (auto it : adjT[node]) {\n        if (!vis[it]) dfs3(it, vis, adjT);\n    }\n}\n\nint kosaraju(int V, vector<int> adj[]) {\n    vector<int> vis(V, 0);\n    stack<int> st;\n    for (int i = 0; i < V; i++) {\n        if (!vis[i]) dfs(i, vis, adj, st);\n    }\n    vector<int> adjT[V];\n    for (int i = 0; i < V; i++) {\n        vis[i] = 0;\n        for (auto it : adj[i]) {\n            adjT[it].push_back(i);\n        }\n    }\n    int scc = 0;\n    while (!st.empty()) {\n        int node = st.top();\n        st.pop();\n        if (!vis[node]) {\n            scc++;\n            dfs3(node, vis, adjT);\n        }\n    }\n    return scc;\n}\n\nint main() {\n    int V, E;\n    if (cin >> V >> E) {\n        vector<int> adj[V];\n        for(int i=0; i<E; i++) {\n            int u, v; cin >> u >> v;\n            adj[u].push_back(v);\n        }\n        cout << kosaraju(V, adj) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "5 5\n1 0\n0 2\n2 1\n0 3\n3 4",
            "expectedOutput": "3"
          },
          {
            "input": "5 5\n1 0\n0 2\n2 1\n0 3\n3 4",
            "expectedOutput": "3",
            "isHidden": true
          },
          {
            "input": "5 5\n1 0\n0 2\n2 1\n0 3\n3 4",
            "expectedOutput": "3",
            "isHidden": true
          }
        ]
      },
      {
        "id": "kruskal",
        "title": "Kruskal",
        "description": "Given a connected and undirected graph, find the Minimum Spanning Tree (MST) using Kruskal's algorithm.\\n\\n**Expected Time Complexity:** O(E log E)\\n**Expected Space Complexity:** O(V + E)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass DisjointSet {\n    vector<int> parent, size;\npublic:\n    DisjointSet(int n) {\n        parent.resize(n + 1);\n        size.resize(n + 1, 1);\n        for(int i = 0; i <= n; i++) parent[i] = i;\n    }\n    int findUPar(int node) {\n        if(node == parent[node]) return node;\n        return parent[node] = findUPar(parent[node]);\n    }\n    void unionBySize(int u, int v) {\n        int ulp_u = findUPar(u);\n        int ulp_v = findUPar(v);\n        if(ulp_u == ulp_v) return;\n        if(size[ulp_u] < size[ulp_v]) {\n            parent[ulp_u] = ulp_v;\n            size[ulp_v] += size[ulp_u];\n        } else {\n            parent[ulp_v] = ulp_u;\n            size[ulp_u] += size[ulp_v];\n        }\n    }\n};\n\nint spanningTree(int V, vector<vector<int>> adj[]) {\n    vector<pair<int, pair<int, int>>> edges;\n    for (int i = 0; i < V; i++) {\n        for (auto it : adj[i]) {\n            int adjNode = it[0];\n            int wt = it[1];\n            int node = i;\n            edges.push_back({wt, {node, adjNode}});\n        }\n    }\n    DisjointSet ds(V);\n    sort(edges.begin(), edges.end());\n    int mstWt = 0;\n    for (auto it : edges) {\n        int wt = it.first;\n        int u = it.second.first;\n        int v = it.second.second;\n        if (ds.findUPar(u) != ds.findUPar(v)) {\n            mstWt += wt;\n            ds.unionBySize(u, v);\n        }\n    }\n    return mstWt;\n}\n\nint main() {\n    int V, E;\n    if (cin >> V >> E) {\n        vector<vector<int>> adj[V];\n        for(int i=0; i<E; i++) {\n            int u, v, w; cin >> u >> v >> w;\n            adj[u].push_back({v, w});\n            adj[v].push_back({u, w});\n        }\n        cout << spanningTree(V, adj) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "3 3\n0 1 5\n1 2 3\n0 2 1",
            "expectedOutput": "4"
          },
          {
            "input": "3 3\n0 1 5\n1 2 3\n0 2 1",
            "expectedOutput": "4",
            "isHidden": true
          },
          {
            "input": "3 3\n0 1 5\n1 2 3\n0 2 1",
            "expectedOutput": "4",
            "isHidden": true
          }
        ]
      },
      {
        "id": "prim",
        "title": "Prim",
        "description": "Given a connected and undirected graph, find the Minimum Spanning Tree (MST) using Prim's algorithm.\\n\\n**Expected Time Complexity:** O((V + E) log V)\\n**Expected Space Complexity:** O(V + E)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint spanningTree(int V, vector<vector<int>> adj[]) {\n    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\n    vector<int> vis(V, 0);\n    pq.push({0, 0});\n    int sum = 0;\n    while (!pq.empty()) {\n        auto it = pq.top();\n        pq.pop();\n        int node = it.second;\n        int wt = it.first;\n        if (vis[node] == 1) continue;\n        vis[node] = 1;\n        sum += wt;\n        for (auto it : adj[node]) {\n            int adjNode = it[0];\n            int edW = it[1];\n            if (!vis[adjNode]) {\n                pq.push({edW, adjNode});\n            }\n        }\n    }\n    return sum;\n}\n\nint main() {\n    int V, E;\n    if (cin >> V >> E) {\n        vector<vector<int>> adj[V];\n        for(int i=0; i<E; i++) {\n            int u, v, w; cin >> u >> v >> w;\n            adj[u].push_back({v, w});\n            adj[v].push_back({u, w});\n        }\n        cout << spanningTree(V, adj) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "3 3\n0 1 5\n1 2 3\n0 2 1",
            "expectedOutput": "4"
          },
          {
            "input": "3 3\n0 1 5\n1 2 3\n0 2 1",
            "expectedOutput": "4",
            "isHidden": true
          },
          {
            "input": "3 3\n0 1 5\n1 2 3\n0 2 1",
            "expectedOutput": "4",
            "isHidden": true
          }
        ]
      },
      {
        "id": "tarjan",
        "title": "Tarjan",
        "description": "Find all Strongly Connected Components (SCC) in a directed graph using Tarjan's algorithm.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint timer = 1;\nvoid dfs(int node, int parent, vector<int>& vis, vector<int> adj[], int tin[], int low[], vector<vector<int>>& bridges) {\n    vis[node] = 1;\n    tin[node] = low[node] = timer;\n    timer++;\n    for (auto it : adj[node]) {\n        if (it == parent) continue;\n        if (!vis[it]) {\n            dfs(it, node, vis, adj, tin, low, bridges);\n            low[node] = min(low[node], low[it]);\n            if (low[it] > tin[node]) {\n                bridges.push_back({node, it});\n            }\n        } else {\n            low[node] = min(low[node], low[it]);\n        }\n    }\n}\n\nvector<vector<int>> criticalConnections(int n, vector<vector<int>>& connections) {\n    vector<int> adj[n];\n    for (auto it : connections) {\n        adj[it[0]].push_back(it[1]);\n        adj[it[1]].push_back(it[0]);\n    }\n    vector<int> vis(n, 0);\n    int tin[n], low[n];\n    vector<vector<int>> bridges;\n    dfs(0, -1, vis, adj, tin, low, bridges);\n    \n    for(auto& b : bridges) if(b[0] > b[1]) swap(b[0], b[1]);\n    sort(bridges.begin(), bridges.end());\n    return bridges;\n}\n\nint main() {\n    int V, E;\n    if (cin >> V >> E) {\n        vector<vector<int>> connections(E, vector<int>(2));\n        for(int i=0; i<E; i++) cin >> connections[i][0] >> connections[i][1];\n        vector<vector<int>> res = criticalConnections(V, connections);\n        cout << res.size() << endl;\n        for(auto& b : res) cout << b[0] << \" \" << b[1] << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "4 4\n0 1\n1 2\n2 0\n1 3",
            "expectedOutput": "1\n1 3"
          },
          {
            "input": "4 4\n0 1\n1 2\n2 0\n1 3",
            "expectedOutput": "1\n1 3",
            "isHidden": true
          },
          {
            "input": "4 4\n0 1\n1 2\n2 0\n1 3",
            "expectedOutput": "1\n1 3",
            "isHidden": true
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
        "description": "Given a string, find its lexicographically minimal string rotation.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(N)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint minLexicographicRotation(string s) {\n    s += s;\n    int n = s.length();\n    vector<int> f(n, -1);\n    int k = 0;\n    \n    for (int j = 1; j < n; j++) {\n        char sj = s[j];\n        int i = f[j - k - 1];\n        while (i != -1 && sj != s[k + i + 1]) {\n            if (sj < s[k + i + 1]) k = j - i - 1;\n            i = f[i];\n        }\n        if (sj != s[k + i + 1]) {\n            if (sj < s[k]) k = j;\n            f[j - k] = -1;\n        } else {\n            f[j - k] = i + 1;\n        }\n    }\n    return k;\n}\n\n\nint main() {\n    string s;\n    if (cin >> s) {\n        cout << minLexicographicRotation(s) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "bbaaccaadd",
            "expectedOutput": "2"
          },
          {
            "input": "abacaba",
            "expectedOutput": "6"
          },
          {
            "input": "bbaaccaadd",
            "expectedOutput": "2",
            "isHidden": true
          },
          {
            "input": "abacaba",
            "expectedOutput": "6",
            "isHidden": true
          }
        ]
      },
      {
        "id": "huffman",
        "title": "Huffman Coding",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Node {\n    char ch; int freq;\n    Node *left, *right;\n    Node(char c, int f) : ch(c), freq(f), left(NULL), right(NULL) {}\n};\n\nstruct comp {\n    bool operator()(Node* l, Node* r) {\n        return l->freq > r->freq;\n    }\n};\n\nvoid buildHuffmanTree(string text) {\n    unordered_map<char, int> freq;\n    for (char ch : text) freq[ch]++;\n    \n    priority_queue<Node*, vector<Node*>, comp> pq;\n    for (auto pair : freq) pq.push(new Node(pair.first, pair.second));\n    \n    while (pq.size() != 1) {\n        Node* left = pq.top(); pq.pop();\n        Node* right = pq.top(); pq.pop();\n        \n        Node* top = new Node('$', left->freq + right->freq);\n        top->left = left;\n        top->right = right;\n        pq.push(top);\n    }\n    // pq.top() is the root\n}\n\n\nint main() {\n    string s;\n    if (cin >> s) {\n        buildHuffmanTree(s);\n        cout << \"Success\" << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "ABACABA",
            "expectedOutput": "Success"
          },
          {
            "input": "helloworld",
            "expectedOutput": "Success"
          },
          {
            "input": "ABACABA",
            "expectedOutput": "Success",
            "isHidden": true
          },
          {
            "input": "helloworld",
            "expectedOutput": "Success",
            "isHidden": true
          }
        ]
      },
      {
        "id": "kmp",
        "title": "KMP (Knuth-Morris-Pratt)",
        "description": "Given a text and a pattern, find all occurrences of the pattern in the text using the KMP algorithm.\\n\\n**Expected Time Complexity:** O(N + M)\\n**Expected Space Complexity:** O(M)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid computeLPSArray(string pat, int M, vector<int>& lps) {\n    int len = 0;\n    lps[0] = 0;\n    int i = 1;\n    while (i < M) {\n        if (pat[i] == pat[len]) {\n            len++;\n            lps[i] = len;\n            i++;\n        } else {\n            if (len != 0) {\n                len = lps[len - 1];\n            } else {\n                lps[i] = 0;\n                i++;\n            }\n        }\n    }\n}\n\nvoid KMPSearch(string pat, string txt) {\n    int M = pat.length();\n    int N = txt.length();\n    vector<int> lps(M);\n    computeLPSArray(pat, M, lps);\n\n    int i = 0;\n    int j = 0;\n    while ((N - i) >= (M - j)) {\n        if (pat[j] == txt[i]) {\n            j++;\n            i++;\n        }\n        if (j == M) {\n            cout << \"Pattern found at index \" << (i - j) << endl;\n            j = lps[j - 1];\n        } else if (i < N && pat[j] != txt[i]) {\n            if (j != 0)\n                j = lps[j - 1];\n            else\n                i = i + 1;\n        }\n    }\n}\n\nint main() {\n    string txt, pat;\n    if (cin >> txt >> pat) {\n        KMPSearch(pat, txt);\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "ABABDABACDABABCABAB ABABCABAB",
            "expectedOutput": "Pattern found at index 10"
          },
          {
            "input": "GEEKSFORGEEKS GEEK",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 8"
          },
          {
            "input": "ABABDABACDABABCABAB ABABCABAB",
            "expectedOutput": "Pattern found at index 10",
            "isHidden": true
          },
          {
            "input": "GEEKSFORGEEKS GEEK",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 8",
            "isHidden": true
          }
        ]
      },
      {
        "id": "manacher",
        "title": "Manacher",
        "description": "Given a string, find the longest palindromic substring using Manacher's algorithm.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(N)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstring longestPalindrome(string s) {\n    string t = \"#\";\n    for(char c: s) { t += c; t += \"#\"; }\n    int n = t.length(), C = 0, R = 0;\n    vector<int> P(n, 0);\n    int maxLen = 0, centerIndex = 0;\n    \n    for (int i = 0; i < n; i++) {\n        int mirror = 2 * C - i;\n        if (i < R) P[i] = min(R - i, P[mirror]);\n        \n        while (i + 1 + P[i] < n && i - 1 - P[i] >= 0 && t[i + 1 + P[i]] == t[i - 1 - P[i]])\n            P[i]++;\n            \n        if (i + P[i] > R) {\n            C = i;\n            R = i + P[i];\n        }\n        if (P[i] > maxLen) {\n            maxLen = P[i];\n            centerIndex = i;\n        }\n    }\n    return s.substr((centerIndex - maxLen) / 2, maxLen);\n}\n\n\nint main() {\n    string s;\n    if (cin >> s) {\n        cout << longestPalindrome(s) << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "forgeeksskeegfor",
            "expectedOutput": "geeksskeeg"
          },
          {
            "input": "abcba",
            "expectedOutput": "abcba"
          },
          {
            "input": "forgeeksskeegfor",
            "expectedOutput": "geeksskeeg",
            "isHidden": true
          },
          {
            "input": "abcba",
            "expectedOutput": "abcba",
            "isHidden": true
          }
        ]
      },
      {
        "id": "rabin-karp",
        "title": "Rabin-Karp Algorithm",
        "description": "Given a text and a pattern, find all occurrences of the pattern in the text using the Rabin-Karp algorithm (Rolling Hash approach).\\n\\n**Expected Time Complexity:** O(N + M) average, O(N*M) worst\\n**Expected Space Complexity:** O(1)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid search(char pat[], char txt[], int q) {\n    int M = strlen(pat);\n    int N = strlen(txt);\n    int i, j, p = 0, t = 0, h = 1, d = 256;\n    for (i = 0; i < M - 1; i++) h = (h * d) % q;\n    for (i = 0; i < M; i++) {\n        p = (d * p + pat[i]) % q;\n        t = (d * t + txt[i]) % q;\n    }\n    for (i = 0; i <= N - M; i++) {\n        if (p == t) {\n            for (j = 0; j < M; j++) {\n                if (txt[i + j] != pat[j]) break;\n            }\n            if (j == M) cout << \"Pattern found at index \" << i << endl;\n        }\n        if (i < N - M) {\n            t = (d * (t - txt[i] * h) + txt[i + M]) % q;\n            if (t < 0) t = (t + q);\n        }\n    }\n}\n\n\nint main() {\n    string pat, txt;\n    if (cin >> txt >> pat) {\n        search(const_cast<char*>(pat.c_str()), const_cast<char*>(txt.c_str()), 101);\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "GEEKSFORGEEKS GEEK",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 8"
          },
          {
            "input": "AABAACAADAABAABA AABA",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 9\nPattern found at index 12"
          },
          {
            "input": "GEEKSFORGEEKS GEEK",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 8",
            "isHidden": true
          },
          {
            "input": "AABAACAADAABAABA AABA",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 9\nPattern found at index 12",
            "isHidden": true
          }
        ]
      },
      {
        "id": "rolling-hash",
        "title": "Rolling Hash",
        "description": "Given a text and a pattern, find all occurrences of the pattern using a simple Rolling Hash.\\n\\n**Expected Time Complexity:** O(N + M)\\n**Expected Space Complexity:** O(N)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid search(string text, string pattern) {\n    int n = text.length();\n    int m = pattern.length();\n    if (m > n) return;\n\n    const int p = 31;\n    const int m_mod = 1e9 + 9;\n    \n    vector<long long> p_pow(max(n, m));\n    p_pow[0] = 1;\n    for (int i = 1; i < (int)p_pow.size(); i++)\n        p_pow[i] = (p_pow[i-1] * p) % m_mod;\n\n    vector<long long> h(n + 1, 0);\n    for (int i = 0; i < n; i++)\n        h[i+1] = (h[i] + (text[i] - 'a' + 1) * p_pow[i]) % m_mod;\n\n    long long h_s = 0;\n    for (int i = 0; i < m; i++)\n        h_s = (h_s + (pattern[i] - 'a' + 1) * p_pow[i]) % m_mod;\n\n    for (int i = 0; i + m - 1 < n; i++) {\n        long long cur_h = (h[i+m] + m_mod - h[i]) % m_mod;\n        if (cur_h == (h_s * p_pow[i]) % m_mod) {\n            cout << \"Pattern found at index \" << i << endl;\n        }\n    }\n}\n\nint main() {\n    string text, pattern;\n    if (cin >> text >> pattern) {\n        search(text, pattern);\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "abracadabra abra",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 7"
          },
          {
            "input": "hellohello hell",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 5"
          },
          {
            "input": "abracadabra abra",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 7",
            "isHidden": true
          },
          {
            "input": "hellohello hell",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 5",
            "isHidden": true
          }
        ]
      },
      {
        "id": "trie",
        "title": "Trie (Prefix Tree)",
        "description": "Implement a Trie data structure supporting insert and search operations.\\n\\n**Expected Time Complexity:** O(L) per operation (L = word length)\\n**Expected Space Complexity:** O(N * L)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TrieNode {\n    TrieNode* children[26];\n    bool isEndOfWord;\n    TrieNode() {\n        isEndOfWord = false;\n        for (int i = 0; i < 26; i++) children[i] = nullptr;\n    }\n};\n\nvoid insert(TrieNode* root, string key) {\n    TrieNode* curr = root;\n    for (char c : key) {\n        int index = c - 'a';\n        if (!curr->children[index])\n            curr->children[index] = new TrieNode();\n        curr = curr->children[index];\n    }\n    curr->isEndOfWord = true;\n}\n\n\nbool search(TrieNode* root, string key) {\n    TrieNode* curr = root;\n    for (char c : key) {\n        int index = c - 'a';\n        if (!curr->children[index]) return false;\n        curr = curr->children[index];\n    }\n    return curr != nullptr && curr->isEndOfWord;\n}\nint main() {\n    int N;\n    if (cin >> N) {\n        TrieNode* root = new TrieNode();\n        for(int i=0; i<N; i++) {\n            string w; cin >> w;\n            insert(root, w);\n        }\n        int M; cin >> M;\n        for(int i=0; i<M; i++) {\n            string w; cin >> w;\n            cout << (search(root, w) ? \"1\" : \"0\") << (i==M-1?\"\":\" \");\n        }\n        cout << endl;\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "4\nthe a there answer\n3\nthe these their",
            "expectedOutput": "1 0 0"
          },
          {
            "input": "3\nhello hell world\n2\nhell hello",
            "expectedOutput": "1 1"
          },
          {
            "input": "4\nthe a there answer\n3\nthe these their",
            "expectedOutput": "1 0 0",
            "isHidden": true
          },
          {
            "input": "3\nhello hell world\n2\nhell hello",
            "expectedOutput": "1 1",
            "isHidden": true
          }
        ]
      },
      {
        "id": "z-algorithm",
        "title": "Z Algorithm",
        "description": "Given a text and a pattern, find all occurrences of the pattern in the text using the Z-Algorithm.\\n\\n**Expected Time Complexity:** O(N + M)\\n**Expected Space Complexity:** O(N + M)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid getZarr(string str, vector<int>& Z) {\n    int n = str.length();\n    int L, R, k;\n    L = R = 0;\n    for (int i = 1; i < n; ++i) {\n        if (i > R) {\n            L = R = i;\n            while (R < n && str[R - L] == str[R])\n                R++;\n            Z[i] = R - L;\n            R--;\n        } else {\n            k = i - L;\n            if (Z[k] < R - i + 1)\n                Z[i] = Z[k];\n            else {\n                L = i;\n                while (R < n && str[R - L] == str[R])\n                    R++;\n                Z[i] = R - L;\n                R--;\n            }\n        }\n    }\n}\n\nvoid search(string text, string pattern) {\n    string concat = pattern + \"$\" + text;\n    int l = concat.length();\n    vector<int> Z(l);\n    getZarr(concat, Z);\n\n    for (int i = 0; i < l; ++i) {\n        if (Z[i] == pattern.length()) {\n            cout << \"Pattern found at index \" << i - pattern.length() - 1 << endl;\n        }\n    }\n}\n\nint main() {\n    string text, pattern;\n    if (cin >> text >> pattern) {\n        search(text, pattern);\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "GEEKSFORGEEKS GEEK",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 8"
          },
          {
            "input": "AABAACAADAABAABA AABA",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 9\nPattern found at index 12"
          },
          {
            "input": "GEEKSFORGEEKS GEEK",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 8",
            "isHidden": true
          },
          {
            "input": "AABAACAADAABAABA AABA",
            "expectedOutput": "Pattern found at index 0\nPattern found at index 9\nPattern found at index 12",
            "isHidden": true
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
        "description": "Given a directed graph and a starting node, perform a Breadth-First Search traversal and output the visited nodes.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left;\n    TreeNode *right;\n    TreeNode(int x) : val(x), left(NULL), right(NULL) {}\n};\n\nTreeNode* buildTree(const vector<string>& nodes) {\n    if (nodes.empty() || nodes[0] == \"null\") return nullptr;\n    TreeNode* root = new TreeNode(stoi(nodes[0]));\n    queue<TreeNode*> q;\n    q.push(root);\n    int i = 1;\n    while (!q.empty() && i < nodes.size()) {\n        TreeNode* curr = q.front();\n        q.pop();\n        if (nodes[i] != \"null\") {\n            curr->left = new TreeNode(stoi(nodes[i]));\n            q.push(curr->left);\n        }\n        i++;\n        if (i < nodes.size() && nodes[i] != \"null\") {\n            curr->right = new TreeNode(stoi(nodes[i]));\n            q.push(curr->right);\n        }\n        i++;\n    }\n    return root;\n}\n\nvector<vector<int>> levelOrder(TreeNode* root) {\n    vector<vector<int>> result;\n    if (root == nullptr) return result;\n    \n    queue<TreeNode*> q;\n    q.push(root);\n    \n    while (!q.empty()) {\n        int size = q.size();\n        vector<int> currentLevel;\n        for (int i = 0; i < size; i++) {\n            TreeNode* curr = q.front();\n            q.pop();\n            \n            currentLevel.push_back(curr->val);\n            \n            if (curr->left) q.push(curr->left);\n            if (curr->right) q.push(curr->right);\n        }\n        result.push_back(currentLevel);\n    }\n    return result;\n}\n\nint main() {\n    string val;\n    vector<string> nodes;\n    while (cin >> val) {\n        nodes.push_back(val);\n    }\n    TreeNode* root = buildTree(nodes);\n    vector<vector<int>> res = levelOrder(root);\n    for (int i = 0; i < res.size(); i++) {\n        for (int j = 0; j < res[i].size(); j++) {\n            cout << res[i][j] << \" \";\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "3 9 20 null null 15 7",
            "expectedOutput": "3 \n9 20 \n15 7 \n"
          },
          {
            "input": "1",
            "expectedOutput": "1 \n"
          },
          {
            "input": "1 2 null 3 null 4 null",
            "expectedOutput": "1 \n2 \n3 \n4 \n",
            "isHidden": true
          },
          {
            "input": "1 2 3 4 5 6 7",
            "expectedOutput": "1 \n2 3 \n4 5 6 7 \n",
            "isHidden": true
          }
        ]
      },
      {
        "id": "bst",
        "title": "Binary Search Tree",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left;\n    TreeNode *right;\n    TreeNode(int x) : val(x), left(NULL), right(NULL) {}\n};\n\nTreeNode* insert(TreeNode* root, int val) {\n    if (root == nullptr) return new TreeNode(val);\n    if (val < root->val) root->left = insert(root->left, val);\n    else if (val > root->val) root->right = insert(root->right, val);\n    return root;\n}\nvoid inorder(TreeNode* root) {\n    if (!root) return;\n    inorder(root->left);\n    cout << root->val << \" \";\n    inorder(root->right);\n}\nint main() {\n    int val;\n    TreeNode* root = nullptr;\n    while (cin >> val) {\n        root = insert(root, val);\n    }\n    inorder(root);\n    cout << \"\\n\";\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "5 3 7 1 4 6 8",
            "expectedOutput": "1 3 4 5 6 7 8 \n"
          },
          {
            "input": "2 1 3",
            "expectedOutput": "1 2 3 \n"
          },
          {
            "input": "1 2 3 4 5",
            "expectedOutput": "1 2 3 4 5 \n",
            "isHidden": true
          },
          {
            "input": "10 5 15 2 7 12 20",
            "expectedOutput": "2 5 7 10 12 15 20 \n",
            "isHidden": true
          }
        ]
      },
      {
        "id": "dfs",
        "title": "Tree DFS",
        "description": "Given a directed graph and a starting node, perform a Depth-First Search traversal and output the visited nodes.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left;\n    TreeNode *right;\n    TreeNode(int x) : val(x), left(NULL), right(NULL) {}\n};\n\nTreeNode* buildTree(const vector<string>& nodes) {\n    if (nodes.empty() || nodes[0] == \"null\") return nullptr;\n    TreeNode* root = new TreeNode(stoi(nodes[0]));\n    queue<TreeNode*> q;\n    q.push(root);\n    int i = 1;\n    while (!q.empty() && i < nodes.size()) {\n        TreeNode* curr = q.front();\n        q.pop();\n        if (nodes[i] != \"null\") {\n            curr->left = new TreeNode(stoi(nodes[i]));\n            q.push(curr->left);\n        }\n        i++;\n        if (i < nodes.size() && nodes[i] != \"null\") {\n            curr->right = new TreeNode(stoi(nodes[i]));\n            q.push(curr->right);\n        }\n        i++;\n    }\n    return root;\n}\n\nvector<int> pre, in, post;\nvoid dfsTraversal(TreeNode* node) {\n    if (node == nullptr) return;\n    pre.push_back(node->val);\n    dfsTraversal(node->left);\n    in.push_back(node->val);\n    dfsTraversal(node->right);\n    post.push_back(node->val);\n}\nint main() {\n    string val;\n    vector<string> nodes;\n    while (cin >> val) nodes.push_back(val);\n    TreeNode* root = buildTree(nodes);\n    dfsTraversal(root);\n    cout << \"Preorder: \";\n    for(int x : pre) cout << x << \" \";\n    cout << \"\\nInorder: \";\n    for(int x : in) cout << x << \" \";\n    cout << \"\\nPostorder: \";\n    for(int x : post) cout << x << \" \";\n    cout << \"\\n\";\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "1 2 3 null null 4 5",
            "expectedOutput": "Preorder: 1 2 3 4 5 \nInorder: 2 1 4 3 5 \nPostorder: 2 4 5 3 1 \n"
          },
          {
            "input": "1",
            "expectedOutput": "Preorder: 1 \nInorder: 1 \nPostorder: 1 \n"
          },
          {
            "input": "1 2 null 3",
            "expectedOutput": "Preorder: 1 2 3 \nInorder: 3 2 1 \nPostorder: 3 2 1 \n",
            "isHidden": true
          },
          {
            "input": "1 null 2 null 3",
            "expectedOutput": "Preorder: 1 2 3 \nInorder: 1 2 3 \nPostorder: 3 2 1 \n",
            "isHidden": true
          }
        ]
      },
      {
        "id": "lca",
        "title": "Lowest Common Ancestor",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left;\n    TreeNode *right;\n    TreeNode(int x) : val(x), left(NULL), right(NULL) {}\n};\n\nTreeNode* buildTree(const vector<string>& nodes) {\n    if (nodes.empty() || nodes[0] == \"null\") return nullptr;\n    TreeNode* root = new TreeNode(stoi(nodes[0]));\n    queue<TreeNode*> q;\n    q.push(root);\n    int i = 1;\n    while (!q.empty() && i < nodes.size()) {\n        TreeNode* curr = q.front();\n        q.pop();\n        if (nodes[i] != \"null\") {\n            curr->left = new TreeNode(stoi(nodes[i]));\n            q.push(curr->left);\n        }\n        i++;\n        if (i < nodes.size() && nodes[i] != \"null\") {\n            curr->right = new TreeNode(stoi(nodes[i]));\n            q.push(curr->right);\n        }\n        i++;\n    }\n    return root;\n}\n\nTreeNode* findNode(TreeNode* root, int val) {\n    if(!root) return nullptr;\n    if(root->val == val) return root;\n    TreeNode* l = findNode(root->left, val);\n    return l ? l : findNode(root->right, val);\n}\nTreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n    if (!root || root == p || root == q) return root;\n    TreeNode* left = lowestCommonAncestor(root->left, p, q);\n    TreeNode* right = lowestCommonAncestor(root->right, p, q);\n    if (left && right) return root;\n    return left ? left : right;\n}\nint main() {\n    string val;\n    vector<string> nodes;\n    while (cin >> val) nodes.push_back(val);\n    if(nodes.size() < 2) return 0;\n    int q_val = stoi(nodes.back()); nodes.pop_back();\n    int p_val = stoi(nodes.back()); nodes.pop_back();\n    \n    TreeNode* root = buildTree(nodes);\n    TreeNode* p = findNode(root, p_val);\n    TreeNode* q = findNode(root, q_val);\n    TreeNode* lca = lowestCommonAncestor(root, p, q);\n    if(lca) cout << \"LCA is \" << lca->val << \"\\n\";\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "3 5 1 6 2 0 8 null null 7 4 5 1",
            "expectedOutput": "LCA is 3\n"
          },
          {
            "input": "3 5 1 6 2 0 8 null null 7 4 5 4",
            "expectedOutput": "LCA is 5\n"
          },
          {
            "input": "1 2 3 2 3",
            "expectedOutput": "LCA is 1\n",
            "isHidden": true
          },
          {
            "input": "2 1 null 1 2",
            "expectedOutput": "LCA is 2\n",
            "isHidden": true
          }
        ]
      },
      {
        "id": "morris",
        "title": "Morris Traversal",
        "description": "Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal",
        "starterCode": {
          "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left;\n    TreeNode *right;\n    TreeNode(int x) : val(x), left(NULL), right(NULL) {}\n};\n\nTreeNode* buildTree(const vector<string>& nodes) {\n    if (nodes.empty() || nodes[0] == \"null\") return nullptr;\n    TreeNode* root = new TreeNode(stoi(nodes[0]));\n    queue<TreeNode*> q;\n    q.push(root);\n    int i = 1;\n    while (!q.empty() && i < nodes.size()) {\n        TreeNode* curr = q.front();\n        q.pop();\n        if (nodes[i] != \"null\") {\n            curr->left = new TreeNode(stoi(nodes[i]));\n            q.push(curr->left);\n        }\n        i++;\n        if (i < nodes.size() && nodes[i] != \"null\") {\n            curr->right = new TreeNode(stoi(nodes[i]));\n            q.push(curr->right);\n        }\n        i++;\n    }\n    return root;\n}\n\nvector<int> result;\nvoid morrisInorder(TreeNode* root) {\n    TreeNode* curr = root;\n    while (curr != nullptr) {\n        if (curr->left == nullptr) {\n            result.push_back(curr->val);\n            curr = curr->right;\n        } else {\n            TreeNode* pre = curr->left;\n            while (pre->right != nullptr && pre->right != curr) {\n                pre = pre->right;\n            }\n            if (pre->right == nullptr) {\n                pre->right = curr;\n                curr = curr->left;\n            } else {\n                pre->right = nullptr;\n                result.push_back(curr->val);\n                curr = curr->right;\n            }\n        }\n    }\n}\nint main() {\n    string val;\n    vector<string> nodes;\n    while (cin >> val) nodes.push_back(val);\n    TreeNode* root = buildTree(nodes);\n    morrisInorder(root);\n    for(int x : result) cout << x << \" \";\n    cout << \"\\n\";\n    return 0;\n}"
        },
        "testCases": [
          {
            "input": "1 null 2 3",
            "expectedOutput": "1 3 2 \n"
          },
          {
            "input": "1 2 3 4 5 6 7",
            "expectedOutput": "4 2 5 1 6 3 7 \n"
          },
          {
            "input": "4 2 6 1 3 5 7",
            "expectedOutput": "1 2 3 4 5 6 7 \n",
            "isHidden": true
          },
          {
            "input": "1",
            "expectedOutput": "1 \n",
            "isHidden": true
          }
        ]
      }
    ]
  }
];