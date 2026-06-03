import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const dagCode = `vector<int> dagShortestPath(int src, int V, vector<vector<pair<int,int>>>& adj) {
    // Step 1: Topological sort
    vector<bool> visited(V, false);
    stack<int> topoOrder;

    function<void(int)> dfs = [&](int u) {
        visited[u] = true;
        for (auto [v, w] : adj[u])
            if (!visited[v]) dfs(v);
        topoOrder.push(u);
    };

    for (int i = 0; i < V; i++)
        if (!visited[i]) dfs(i);

    // Step 2: Relax edges in topological order
    vector<int> dist(V, INT_MAX);
    dist[src] = 0;

    while (!topoOrder.empty()) {
        int u = topoOrder.top();
        topoOrder.pop();

        if (dist[u] != INT_MAX) {
            for (auto [v, w] : adj[u]) {
                if (dist[u] + w < dist[v])
                    dist[v] = dist[u] + w;
            }
        }
    }
    return dist;
}`;

export const dagTraversalData: AlgorithmModuleData = {
  id: 'dag-traversal',
  title: 'DAG Traversal & Analysis',
  category: 'Graphs',
  overview: {
    whatIsIt: 'DAG (Directed Acyclic Graph) traversal combines topological sorting with edge relaxation to find shortest paths in O(V+E) time.',
    whyUseful: 'Faster than Dijkstra for DAGs. Handles negative weights. Useful for critical path analysis.',
    whenToUse: 'Shortest/longest paths in DAGs, project scheduling (PERT/CPM), dynamic programming on DAGs.',
    realWorldApplications: ['Project scheduling (Critical Path Method)', 'Spreadsheet computation ordering', 'Dynamic programming formulation', 'Data pipeline orchestration'],
    advantages: ['O(V+E) — faster than Dijkstra', 'Handles negative weights', 'Can find longest path by negating weights'],
    limitations: ['Only works on DAGs (no cycles)', 'Requires topological sort first'],
    example: { input: 'DAG with weighted edges', output: 'Shortest distances from source', explanation: 'Topological sort ensures we process vertices in dependency order for correct relaxation.' }
  },
  theory: { concept: '1) Compute topological order. 2) Initialize distances. 3) Process vertices in topological order, relaxing outgoing edges.', mathematicalExplanation: 'Time: O(V+E). Space: O(V).', cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: '' },
  dryRun: [
    { stepNumber: 1, description: 'Compute topological sort of the DAG.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Initialize dist[src]=0, all others=∞.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'Process each vertex in topological order. Relax outgoing edges.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'After processing all vertices, dist[] has shortest paths.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: dagCode,
    lines: [
      { line: 1, code: 'vector<int> dagShortestPath(...)', explanation: 'Finds shortest paths in a DAG from source.', purpose: '', variables: [], memoryEffect: '' },
      { line: 3, code: '// Step 1: Topological sort', explanation: 'First compute topological ordering using DFS.', purpose: '', variables: [], memoryEffect: '' },
      { line: 8, code: 'topoOrder.push(u);', explanation: 'Push to stack after processing descendants.', purpose: '', variables: [], memoryEffect: '' },
      { line: 13, code: 'dist[src] = 0;', explanation: 'Source distance is zero.', purpose: '', variables: [], memoryEffect: '' },
      { line: 16, code: 'int u = topoOrder.top();', explanation: 'Process vertices in topological order.', purpose: '', variables: [], memoryEffect: '' },
      { line: 20, code: 'if (dist[u] + w < dist[v])', explanation: 'Relax edge if shorter path found.', purpose: '', variables: [], memoryEffect: '' },
      { line: 21, code: 'dist[v] = dist[u] + w;', explanation: 'Update shorter distance.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/dag-traversal'
};
