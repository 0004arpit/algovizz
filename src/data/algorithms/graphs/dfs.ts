import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const dfsCode = `void dfs(int u, vector<vector<int>>& adj, vector<bool>& visited) {
    visited[u] = true;
    
    // Process node u here
    
    for (int v : adj[u]) {
        if (!visited[v]) {
            dfs(v, adj, visited);
        }
    }
}`;

export const dfsData: AlgorithmModuleData = {
  id: 'dfs',
  title: 'Depth First Search',
  category: 'Graphs',
  overview: {
    whatIsIt: 'Depth First Search (DFS) is a graph traversal algorithm that explores as far as possible along each branch before backtracking.',
    whyUseful: 'It naturally explores paths to their end, making it perfect for finding paths, detecting cycles, and exploring all possibilities in a decision tree.',
    whenToUse: 'When you want to explore all possible paths, detect cycles, find connected components, or perform topological sorting.',
    realWorldApplications: [
      'Solving mazes (exploring one path until a dead end, then backtracking)',
      'Analyzing networks for cycles or strongly connected components',
      'Pathfinding where you need any valid path, not necessarily the shortest',
      'Topological sorting for scheduling dependent tasks'
    ],
    advantages: [
      'Uses less memory than BFS since it only needs to store a single path from the root to a leaf node.',
      'Can easily be implemented using recursion.',
      'Excellent for exhaustive searches and generating permutations.'
    ],
    limitations: [
      'Does not guarantee finding the shortest path.',
      'Can get trapped in infinite loops in infinite graphs or graphs with cycles if visited nodes are not tracked.',
      'Recursion depth can lead to stack overflow on very deep graphs.'
    ],
    example: {
      input: 'Graph with edges (0-1), (0-2), (1-3)',
      output: 'DFS Traversal starting from 0: 0, 1, 3, 2 (or 0, 2, 1, 3)',
      explanation: 'Starting at 0, it visits neighbor 1, then immediately goes deeper to visit neighbor 3 before backtracking to visit 2.'
    }
  },
  theory: {
    concept: 'DFS starts at the root node and explores as far as possible along each branch before backtracking. It uses a Stack (or the call stack via recursion) to remember where to backtrack.',
    mathematicalExplanation: 'Time Complexity: O(V + E) where V is the number of vertices and E is the number of edges. Space Complexity: O(V) for the visited array and recursion stack in the worst case.',
    cumulativeSums: '',
    visualDiagramData: 'Stack-based deep traversal.',
    rangeQueryExplanation: ''
  },
  dryRun: [
    {
      stepNumber: 1,
      description: 'Start at node 0. Call dfs(0). visited[0] = true.',
      formula: '', calculation: '', stateChange: ''
    },
    {
      stepNumber: 2,
      description: 'Iterate neighbors of 0. First neighbor is 1. Since 1 is unvisited, call dfs(1).',
      formula: '', calculation: '', stateChange: ''
    },
    {
      stepNumber: 3,
      description: 'Inside dfs(1): visited[1] = true. Iterate neighbors of 1. First neighbor is 3. Since 3 is unvisited, call dfs(3).',
      formula: '', calculation: '', stateChange: ''
    },
    {
      stepNumber: 4,
      description: 'Inside dfs(3): visited[3] = true. No unvisited neighbors. Return to dfs(1).',
      formula: '', calculation: '', stateChange: ''
    }
  ],
  codeExplanation: {
    language: 'cpp',
    code: dfsCode,
    lines: [
      { line: 1, code: 'void dfs(int u, vector<vector<int>>& adj, vector<bool>& visited) {', explanation: 'Recursive function taking current node u, adjacency list, and visited array.', purpose: '', variables: [], memoryEffect: '' },
      { line: 2, code: 'visited[u] = true;', explanation: 'Mark the current node as visited immediately to avoid infinite loops.', purpose: '', variables: [], memoryEffect: '' },
      { line: 4, code: '// Process node u here', explanation: 'Perform any required operation on the node.', purpose: '', variables: [], memoryEffect: '' },
      { line: 6, code: 'for (int v : adj[u]) {', explanation: 'Iterate through all neighbors of the current node u.', purpose: '', variables: [], memoryEffect: '' },
      { line: 7, code: 'if (!visited[v]) {', explanation: 'Check if neighbor v is unvisited.', purpose: '', variables: [], memoryEffect: '' },
      { line: 8, code: 'dfs(v, adj, visited);', explanation: 'Recursively call DFS on the unvisited neighbor v.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/dfs'
};
