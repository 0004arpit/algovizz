import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const dijkstraCode = `void dijkstra(int src, vector<vector<pair<int,int>>>& adj) {
    int n = adj.size();
    vector<int> dist(n, INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;

    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();

        if (d > dist[u]) continue;

        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
}`;

export const dijkstraData: AlgorithmModuleData = {
  id: 'dijkstra',
  title: "Dijkstra's Algorithm",
  category: 'Graphs',
  overview: {
    whatIsIt: "Dijkstra's Algorithm is a greedy algorithm that finds the shortest path from a source vertex to all other vertices in a weighted graph with non-negative edge weights.",
    whyUseful: 'It efficiently computes shortest paths in networks, making it fundamental for routing, navigation, and network optimization.',
    whenToUse: 'When you need shortest paths in a graph with non-negative edge weights.',
    realWorldApplications: [
      'GPS navigation and route planning',
      'Network routing protocols (OSPF)',
      'Social network analysis',
      'Game AI pathfinding'
    ],
    advantages: [
      'Efficient with priority queue: O((V+E) log V)',
      'Guarantees optimal shortest paths',
      'Works well for sparse graphs'
    ],
    limitations: [
      'Cannot handle negative edge weights',
      'Not suitable for graphs with negative cycles'
    ],
    example: {
      input: 'Weighted graph with edges (0→1, w=4), (0→2, w=1), (2→1, w=2)',
      output: 'Shortest distances from 0: [0, 3, 1]',
      explanation: 'Path to 1 via 2 costs 1+2=3, cheaper than direct edge of weight 4.'
    }
  },
  theory: {
    concept: "Dijkstra's algorithm maintains a set of vertices whose shortest distance from the source is known. It repeatedly selects the unvisited vertex with the smallest tentative distance and relaxes all its neighbors.",
    mathematicalExplanation: 'Time: O((V+E) log V) with binary heap. Space: O(V) for distance array and priority queue.',
    cumulativeSums: '',
    visualDiagramData: 'Priority queue based greedy relaxation.',
    rangeQueryExplanation: ''
  },
  dryRun: [
    { stepNumber: 1, description: 'Initialize dist[src]=0, all others=∞. Push (0, src) to PQ.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Pop minimum (0, src). Relax all neighbors of src.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'For each neighbor v of src: if dist[src]+w < dist[v], update dist[v].', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'Repeat until PQ is empty. All shortest distances are finalized.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp',
    code: dijkstraCode,
    lines: [
      { line: 1, code: 'void dijkstra(int src, ...)', explanation: 'Function takes source vertex and weighted adjacency list.', purpose: '', variables: [], memoryEffect: '' },
      { line: 3, code: 'vector<int> dist(n, INT_MAX);', explanation: 'Initialize all distances to infinity.', purpose: '', variables: [], memoryEffect: '' },
      { line: 4, code: 'priority_queue<...> pq;', explanation: 'Min-heap to always process the closest unvisited node.', purpose: '', variables: [], memoryEffect: '' },
      { line: 6, code: 'dist[src] = 0;', explanation: 'Distance from source to itself is 0.', purpose: '', variables: [], memoryEffect: '' },
      { line: 7, code: 'pq.push({0, src});', explanation: 'Push source with distance 0 into priority queue.', purpose: '', variables: [], memoryEffect: '' },
      { line: 9, code: 'while (!pq.empty())', explanation: 'Process nodes until no more to explore.', purpose: '', variables: [], memoryEffect: '' },
      { line: 10, code: 'auto [d, u] = pq.top();', explanation: 'Extract the node with minimum distance.', purpose: '', variables: [], memoryEffect: '' },
      { line: 13, code: 'if (d > dist[u]) continue;', explanation: 'Skip if we already found a better path.', purpose: '', variables: [], memoryEffect: '' },
      { line: 15, code: 'for (auto [v, w] : adj[u])', explanation: 'Iterate through all neighbors of u.', purpose: '', variables: [], memoryEffect: '' },
      { line: 16, code: 'if (dist[u] + w < dist[v])', explanation: 'Check if path through u is shorter.', purpose: '', variables: [], memoryEffect: '' },
      { line: 17, code: 'dist[v] = dist[u] + w;', explanation: 'Relax the edge — update shorter distance.', purpose: '', variables: [], memoryEffect: '' },
      { line: 18, code: 'pq.push({dist[v], v});', explanation: 'Push updated distance into priority queue.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/dijkstra'
};
