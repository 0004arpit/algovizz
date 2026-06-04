const fs = require('fs');

const descriptions = {
  // Sorting & Arrays
  'bubble-sort': 'Given an array of N integers, sort the array in ascending order using the Bubble Sort algorithm.\\n\\n**Expected Time Complexity:** O(N^2)\\n**Expected Space Complexity:** O(1)',
  'heap-sort': 'Given an array of N integers, sort the array in ascending order using the Heap Sort algorithm.\\n\\n**Expected Time Complexity:** O(N log N)\\n**Expected Space Complexity:** O(1)',
  'insertion-sort': 'Given an array of N integers, sort the array in ascending order using the Insertion Sort algorithm.\\n\\n**Expected Time Complexity:** O(N^2)\\n**Expected Space Complexity:** O(1)',
  'merge-sort': 'Given an array of N integers, sort the array in ascending order using the Merge Sort algorithm.\\n\\n**Expected Time Complexity:** O(N log N)\\n**Expected Space Complexity:** O(N)',
  'quick-sort': 'Given an array of N integers, sort the array in ascending order using the Quick Sort algorithm.\\n\\n**Expected Time Complexity:** O(N log N)\\n**Expected Space Complexity:** O(log N)',
  'selection-sort': 'Given an array of N integers, sort the array in ascending order using the Selection Sort algorithm.\\n\\n**Expected Time Complexity:** O(N^2)\\n**Expected Space Complexity:** O(1)',
  'kadanes-algorithm': 'Given an integer array, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(1)',
  'moore-voting': 'Given an array of size N, find the majority element. The majority element is the element that appears more than floor(N/2) times. You may assume that the majority element always exists in the array.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(1)',
  'prefix-sum': 'Given an array of N integers, compute its prefix sum array where prefixSum[i] is the sum of all elements from index 0 to i.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(N)',
  'sweep-line': 'Given a set of intervals, find the maximum number of overlapping intervals at any point.\\n\\n**Expected Time Complexity:** O(N log N)\\n**Expected Space Complexity:** O(N)',
  'binary-search': 'Given a sorted array of N distinct integers and a target value, return the index if the target is found. If not, return -1.\\n\\n**Expected Time Complexity:** O(log N)\\n**Expected Space Complexity:** O(1)',
  'next-greater-element': 'Given an array of N integers, find the next greater element for every element. The Next greater Element for an element x is the first greater element on the right side of x in the array. Elements for which no greater element exist, consider the next greater element as -1.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(N)',

  // DP
  '01-knapsack': 'Given N items where each item has some weight and profit associated with it and a knapsack of capacity W. Find the maximum profit that can be achieved.\\n\\n**Expected Time Complexity:** O(N * W)\\n**Expected Space Complexity:** O(N * W) or O(W)',
  'coin-change': 'Given an integer array of coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount.\\n\\n**Expected Time Complexity:** O(N * amount)\\n**Expected Space Complexity:** O(amount)',
  'edit-distance': 'Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2 (insert, delete, replace).\\n\\n**Expected Time Complexity:** O(M * N)\\n**Expected Space Complexity:** O(M * N)',
  'lcs': 'Given two strings text1 and text2, return the length of their longest common subsequence.\\n\\n**Expected Time Complexity:** O(M * N)\\n**Expected Space Complexity:** O(M * N)',
  'lis': 'Given an integer array nums, return the length of the longest strictly increasing subsequence.\\n\\n**Expected Time Complexity:** O(N^2) or O(N log N)\\n**Expected Space Complexity:** O(N)',
  'mcm': 'Given a sequence of matrices, find the most efficient way to multiply these matrices together. The problem is not actually to perform the multiplications, but merely to decide in which order to perform the multiplications.\\n\\n**Expected Time Complexity:** O(N^3)\\n**Expected Space Complexity:** O(N^2)',
  'max-path-sum': 'A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. Return the maximum path sum of any non-empty path.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(H)',
  'palindromic-partitioning': 'Given a string s, partition s such that every substring of the partition is a palindrome. Return the minimum cuts needed for a palindrome partitioning of s.\\n\\n**Expected Time Complexity:** O(N^2)\\n**Expected Space Complexity:** O(N^2)',
  'subset-sum': 'Given a set of non-negative integers and a value sum, determine if there is a subset of the given set with sum equal to given sum.\\n\\n**Expected Time Complexity:** O(N * sum)\\n**Expected Space Complexity:** O(N * sum) or O(sum)',
  'word-break': 'Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.\\n\\n**Expected Time Complexity:** O(N^3)\\n**Expected Space Complexity:** O(N)',
  'egg-dropping': 'You are given K eggs and N floors. Find the minimum number of attempts you need in order to find the critical floor from which the egg breaks.\\n\\n**Expected Time Complexity:** O(K * N^2)\\n**Expected Space Complexity:** O(K * N)',

  // Graphs
  'bfs': 'Given a directed graph and a starting node, perform a Breadth-First Search traversal and output the visited nodes.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)',
  'dfs': 'Given a directed graph and a starting node, perform a Depth-First Search traversal and output the visited nodes.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)',
  'dijkstra': 'Given a weighted graph and a source vertex, find the shortest paths from the source to all other vertices.\\n\\n**Expected Time Complexity:** O((V + E) log V)\\n**Expected Space Complexity:** O(V + E)',
  'bellman-ford': 'Given a weighted graph, find the shortest paths from a source vertex to all other vertices. This algorithm also detects negative weight cycles.\\n\\n**Expected Time Complexity:** O(V * E)\\n**Expected Space Complexity:** O(V)',
  'floyd-warshall': 'Find the shortest paths between every pair of vertices in a given edge weighted directed graph.\\n\\n**Expected Time Complexity:** O(V^3)\\n**Expected Space Complexity:** O(V^2)',
  'kruskal': "Given a connected and undirected graph, find the Minimum Spanning Tree (MST) using Kruskal's algorithm.\\n\\n**Expected Time Complexity:** O(E log E)\\n**Expected Space Complexity:** O(V + E)",
  'prim': "Given a connected and undirected graph, find the Minimum Spanning Tree (MST) using Prim's algorithm.\\n\\n**Expected Time Complexity:** O((V + E) log V)\\n**Expected Space Complexity:** O(V + E)",
  'kosaraju': "Find all Strongly Connected Components (SCC) in a directed graph using Kosaraju's algorithm.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
  'tarjan': "Find all Strongly Connected Components (SCC) in a directed graph using Tarjan's algorithm.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
  'kahn': "Given a Directed Acyclic Graph (DAG), find its topological sorting using Kahn's algorithm (BFS-based).\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)",
  'dsu': 'Implement Disjoint Set Union (DSU) to find the number of connected components in an undirected graph.\\n\\n**Expected Time Complexity:** O(E * alpha(V))\\n**Expected Space Complexity:** O(V)',
  'bipartite': 'Given an undirected graph, determine if it is bipartite. A graph is bipartite if its vertices can be divided into two disjoint sets such that every edge connects a vertex in one set to a vertex in the other.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)',
  'dag-traversal': 'Perform topological sorting on a Directed Acyclic Graph using DFS.\\n\\n**Expected Time Complexity:** O(V + E)\\n**Expected Space Complexity:** O(V)',

  // Strings
  'booth': 'Given a string, find its lexicographically minimal string rotation.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(N)',
  'huffman-coding': 'Given an array of characters and their frequencies, build a Huffman Tree and print the Huffman Codes for each character.\\n\\n**Expected Time Complexity:** O(N log N)\\n**Expected Space Complexity:** O(N)',
  'kmp': 'Given a text and a pattern, find all occurrences of the pattern in the text using the KMP algorithm.\\n\\n**Expected Time Complexity:** O(N + M)\\n**Expected Space Complexity:** O(M)',
  'manacher': "Given a string, find the longest palindromic substring using Manacher's algorithm.\\n\\n**Expected Time Complexity:** O(N)\\n**Expected Space Complexity:** O(N)",
  'rabin-karp': 'Given a text and a pattern, find all occurrences of the pattern in the text using the Rabin-Karp algorithm (Rolling Hash approach).\\n\\n**Expected Time Complexity:** O(N + M) average, O(N*M) worst\\n**Expected Space Complexity:** O(1)',
  'rolling-hash': 'Given a text and a pattern, find all occurrences of the pattern using a simple Rolling Hash.\\n\\n**Expected Time Complexity:** O(N + M)\\n**Expected Space Complexity:** O(N)',
  'trie': 'Implement a Trie data structure supporting insert and search operations.\\n\\n**Expected Time Complexity:** O(L) per operation (L = word length)\\n**Expected Space Complexity:** O(N * L)',
  'z-algorithm': 'Given a text and a pattern, find all occurrences of the pattern in the text using the Z-Algorithm.\\n\\n**Expected Time Complexity:** O(N + M)\\n**Expected Space Complexity:** O(N + M)'
};

let content = fs.readFileSync('src/data/ideData.ts', 'utf-8');
const startMarker = 'export const ideData: IDECategory[] = ';
const startIdx = content.indexOf(startMarker);
let jsonStr = content.substring(startIdx + startMarker.length);
if (jsonStr.endsWith(';\\n')) jsonStr = jsonStr.slice(0, -2);
else if (jsonStr.endsWith(';')) jsonStr = jsonStr.slice(0, -1);

let data = eval(jsonStr);

// Apply descriptions & Fix newline bugs in testCases
data.forEach(cat => {
  cat.algorithms.forEach(alg => {
    // 1. Set description
    if (descriptions[alg.id]) {
      alg.description = descriptions[alg.id];
    } else {
      alg.description = 'Given an input, produce the correct output.\\n\\n**Expected Time Complexity:** Optimal\\n**Expected Space Complexity:** Optimal';
    }
    
    // 2. Fix literal '\\n' in expectedOutput
    if (alg.testCases) {
      alg.testCases.forEach(tc => {
        if (typeof tc.expectedOutput === "string") {
          tc.expectedOutput = tc.expectedOutput.replace(/\\\\n/g, '\\n');
        }
      });
    }
  });
});

let newDataStr = JSON.stringify(data, null, 2);
let newContent = content.substring(0, startIdx) + startMarker + newDataStr + ';\\n';
fs.writeFileSync('src/data/ideData.ts', newContent, 'utf-8');
console.log('Successfully updated descriptions and fixed test case newlines!');
