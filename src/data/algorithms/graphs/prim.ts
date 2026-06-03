import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const primCode = `void prim(int V, vector<vector<pair<int,int>>>& adj) {
    vector<int> key(V, INT_MAX);
    vector<bool> inMST(V, false);
    vector<int> parent(V, -1);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;

    key[0] = 0;
    pq.push({0, 0});

    while (!pq.empty()) {
        int u = pq.top().second;
        pq.pop();
        inMST[u] = true;

        for (auto [v, w] : adj[u]) {
            if (!inMST[v] && w < key[v]) {
                key[v] = w;
                parent[v] = u;
                pq.push({w, v});
            }
        }
    }
}`;

export const primData: AlgorithmModuleData = {
  id: 'prim',
  title: "Prim's MST",
  category: 'Graphs',
  overview: {
    whatIsIt: "Prim's algorithm grows a MST from a starting vertex by always adding the cheapest edge connecting the tree to a non-tree vertex.",
    whyUseful: 'Efficiently finds MST, especially in dense graphs with adjacency matrix representation.',
    whenToUse: 'When building MST from dense graphs or when you need to grow the tree from a specific vertex.',
    realWorldApplications: ['Network infrastructure planning', 'Cluster analysis', 'Image segmentation', 'Maze generation'],
    advantages: ['Better for dense graphs', 'O((V+E) log V) with binary heap', 'Naturally builds connected tree'],
    limitations: ['Requires connected graph', 'Needs priority queue for efficiency'],
    example: { input: 'Weighted undirected graph', output: 'MST edges with parent array', explanation: 'Start from vertex 0, greedily add cheapest connecting edge.' }
  },
  theory: { concept: "Start with any vertex. At each step, add the minimum-weight edge connecting a vertex in the tree to one outside. Repeat until all vertices are included.", mathematicalExplanation: 'Time: O((V+E) log V) with binary heap. Space: O(V).', cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: '' },
  dryRun: [
    { stepNumber: 1, description: 'Initialize key[0]=0, all others=∞. Push (0, 0) to PQ.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Pop vertex 0. Check all neighbors, update keys if edge weight is smaller.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'Pop next minimum vertex. Add to MST. Update neighbor keys.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'Continue until all vertices in MST.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: primCode,
    lines: [
      { line: 1, code: 'void prim(...)', explanation: 'Takes vertex count and weighted adjacency list.', purpose: '', variables: [], memoryEffect: '' },
      { line: 2, code: 'vector<int> key(V, INT_MAX);', explanation: 'Minimum weight edge to connect each vertex to MST.', purpose: '', variables: [], memoryEffect: '' },
      { line: 3, code: 'vector<bool> inMST(V, false);', explanation: 'Track which vertices are in the MST.', purpose: '', variables: [], memoryEffect: '' },
      { line: 7, code: 'key[0] = 0;', explanation: 'Start from vertex 0 with key 0.', purpose: '', variables: [], memoryEffect: '' },
      { line: 10, code: 'int u = pq.top().second;', explanation: 'Extract vertex with minimum key.', purpose: '', variables: [], memoryEffect: '' },
      { line: 12, code: 'inMST[u] = true;', explanation: 'Mark u as part of MST.', purpose: '', variables: [], memoryEffect: '' },
      { line: 14, code: 'if (!inMST[v] && w < key[v])', explanation: 'If neighbor not in MST and edge is cheaper, update.', purpose: '', variables: [], memoryEffect: '' },
      { line: 15, code: 'key[v] = w;', explanation: 'Update minimum key for vertex v.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/prim'
};
