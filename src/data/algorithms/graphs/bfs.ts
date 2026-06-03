import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const bfsCode = `void bfs(int start, vector<vector<int>>& adj) {
    int n = adj.size();
    vector<bool> visited(n, false);
    queue<int> q;

    visited[start] = true;
    q.push(start);

    while (!q.empty()) {
        int u = q.front();
        q.pop();

        for (int v : adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
        }
    }
}`;

export const bfsData: AlgorithmModuleData = {
  id: 'bfs',
  title: 'Breadth First Search',
  category: 'Graphs',
  overview: {
    whatIsIt: 'Breadth First Search (BFS) is a fundamental graph traversal algorithm that explores the graph level by level, moving outwards from a starting node.',
    whyUseful: 'It guarantees finding the shortest path (in terms of number of edges) from the source to any reachable node in an unweighted graph.',
    whenToUse: 'When you need to find the shortest path in unweighted graphs or explore nodes closest to the source first.',
    realWorldApplications: [
      'Finding the shortest path in unweighted graphs (e.g., GPS navigation)',
      'Crawling search engines (building web indices layer by layer)',
      'Social networking features (finding friends within distance K)',
      "Solving puzzles (like finding the minimum moves to solve a Rubik's cube or a maze)"
    ],
    advantages: [
      'Always finds the shortest path in unweighted graphs.',
      'Optimal for discovering all nodes within a certain distance.',
      'Never gets trapped in an infinite loop if we keep track of visited nodes.'
    ],
    limitations: [
      'Consumes more memory than DFS because it stores all nodes of a level in the queue.',
      "Not suitable for weighted graphs (where Dijkstra's is needed)."
    ],
    example: {
      input: 'Graph with edges (0-1), (0-2), (1-3)',
      output: 'BFS Traversal starting from 0: 0, 1, 2, 3',
      explanation: 'Starting at 0, it visits its immediate neighbors (1 and 2), then moves to the next level to visit 3.'
    }
  },
  theory: {
    concept: 'BFS starts at a chosen root node and explores all of its neighbor nodes at the present depth before moving on to the nodes at the next depth level.',
    mathematicalExplanation: 'Time Complexity: O(V + E) where V is the number of vertices and E is the number of edges. Space Complexity: O(V) for the queue and visited array.',
    cumulativeSums: '',
    visualDiagramData: 'Queue-based level-by-level traversal.',
    rangeQueryExplanation: ''
  },
  dryRun: [
    {
      stepNumber: 1,
      description: 'Start at node 0. Queue = [0], Visited = {0}.',
      formula: '', calculation: '', stateChange: ''
    },
    {
      stepNumber: 2,
      description: 'Pop 0. Neighbors of 0 are 1, 2. They are unvisited.',
      formula: '', calculation: '', stateChange: ''
    },
    {
      stepNumber: 3,
      description: 'Mark 1, 2 as visited and push to Queue. Queue = [1, 2], Visited = {0, 1, 2}.',
      formula: '', calculation: '', stateChange: ''
    },
    {
      stepNumber: 4,
      description: 'Pop 1. Neighbors of 1 is 3 (unvisited). Mark 3 visited, push to Queue. Queue = [2, 3], Visited = {0, 1, 2, 3}.',
      formula: '', calculation: '', stateChange: ''
    }
  ],
  codeExplanation: {
    language: 'cpp',
    code: bfsCode,
    lines: [
      { line: 1, code: 'void bfs(int start, vector<vector<int>>& adj) {', explanation: 'Function takes the starting node and the adjacency list.', purpose: '', variables: [], memoryEffect: '' },
      { line: 3, code: 'vector<bool> visited(n, false);', explanation: 'Initialize visited array with false.', purpose: '', variables: [], memoryEffect: '' },
      { line: 4, code: 'queue<int> q;', explanation: 'Initialize queue to hold nodes for exploration.', purpose: '', variables: [], memoryEffect: '' },
      { line: 6, code: 'visited[start] = true;', explanation: 'Mark the start node as visited.', purpose: '', variables: [], memoryEffect: '' },
      { line: 7, code: 'q.push(start);', explanation: 'Push the start node to the queue.', purpose: '', variables: [], memoryEffect: '' },
      { line: 9, code: 'while (!q.empty()) {', explanation: 'Continue while there are nodes left to explore.', purpose: '', variables: [], memoryEffect: '' },
      { line: 10, code: 'int u = q.front();', explanation: 'Get the front node from the queue.', purpose: '', variables: [], memoryEffect: '' },
      { line: 11, code: 'q.pop();', explanation: 'Remove the front node from the queue.', purpose: '', variables: [], memoryEffect: '' },
      { line: 13, code: 'for (int v : adj[u]) {', explanation: 'Iterate through all adjacent nodes of u.', purpose: '', variables: [], memoryEffect: '' },
      { line: 14, code: 'if (!visited[v]) {', explanation: 'If the adjacent node v is not visited...', purpose: '', variables: [], memoryEffect: '' },
      { line: 15, code: 'visited[v] = true;', explanation: 'Mark v as visited.', purpose: '', variables: [], memoryEffect: '' },
      { line: 16, code: 'q.push(v);', explanation: 'Add v to the queue for future exploration.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/bfs'
};
