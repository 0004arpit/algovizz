import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const bellmanFordCode = `void bellmanFord(int src, int V, vector<tuple<int,int,int>>& edges) {
    vector<int> dist(V, INT_MAX);
    dist[src] = 0;

    for (int i = 0; i < V - 1; i++) {
        for (auto [u, v, w] : edges) {
            if (dist[u] != INT_MAX && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
            }
        }
    }

    // Check for negative cycles
    for (auto [u, v, w] : edges) {
        if (dist[u] != INT_MAX && dist[u] + w < dist[v]) {
            // Negative cycle detected
        }
    }
}`;

export const bellmanFordData: AlgorithmModuleData = {
  id: 'bellman-ford',
  title: 'Bellman-Ford Algorithm',
  category: 'Graphs',
  overview: {
    whatIsIt: 'The Bellman-Ford algorithm computes shortest paths from a single source vertex to all other vertices in a weighted graph, even with negative edge weights.',
    whyUseful: 'Unlike Dijkstra, it can handle negative edge weights and detect negative weight cycles.',
    whenToUse: 'When the graph may contain negative edge weights or you need to detect negative cycles.',
    realWorldApplications: [
      'Currency arbitrage detection in financial markets',
      'Network routing with variable link costs',
      'Constraint satisfaction problems',
      'Detecting negative cycles in economic models'
    ],
    advantages: ['Handles negative edge weights', 'Detects negative weight cycles', 'Simple to implement'],
    limitations: ['Slower than Dijkstra: O(V×E)', 'Not efficient for large dense graphs'],
    example: { input: 'Graph with negative weights', output: 'Shortest distances or negative cycle detection', explanation: 'Relaxes all edges V-1 times to find shortest paths.' }
  },
  theory: {
    concept: 'Bellman-Ford relaxes all edges V-1 times. After V-1 iterations, all shortest paths with at most V-1 edges are found. A V-th iteration detects negative cycles.',
    mathematicalExplanation: 'Time: O(V×E). Space: O(V).',
    cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: ''
  },
  dryRun: [
    { stepNumber: 1, description: 'Initialize dist[src]=0, all others=∞.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Iteration 1: Relax all edges. Update distances where shorter path found.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'Repeat V-1 times total.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'V-th pass: if any distance still decreases, negative cycle exists.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: bellmanFordCode,
    lines: [
      { line: 1, code: 'void bellmanFord(...)', explanation: 'Takes source, vertex count, and edge list.', purpose: '', variables: [], memoryEffect: '' },
      { line: 2, code: 'vector<int> dist(V, INT_MAX);', explanation: 'Initialize all distances to infinity.', purpose: '', variables: [], memoryEffect: '' },
      { line: 3, code: 'dist[src] = 0;', explanation: 'Source distance is 0.', purpose: '', variables: [], memoryEffect: '' },
      { line: 5, code: 'for (int i = 0; i < V-1; i++)', explanation: 'Repeat V-1 times to guarantee shortest paths.', purpose: '', variables: [], memoryEffect: '' },
      { line: 6, code: 'for (auto [u,v,w] : edges)', explanation: 'Iterate through all edges.', purpose: '', variables: [], memoryEffect: '' },
      { line: 7, code: 'if (dist[u] + w < dist[v])', explanation: 'Check if path through u is shorter.', purpose: '', variables: [], memoryEffect: '' },
      { line: 8, code: 'dist[v] = dist[u] + w;', explanation: 'Relax the edge.', purpose: '', variables: [], memoryEffect: '' },
      { line: 12, code: '// Check for negative cycles', explanation: 'One more pass to detect negative cycles.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/bellman-ford'
};
