import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const kruskalCode = `struct Edge { int u, v, w; };

int find(int x, vector<int>& parent) {
    if (parent[x] != x) parent[x] = find(parent[x], parent);
    return parent[x];
}

void unite(int x, int y, vector<int>& parent, vector<int>& rank) {
    int px = find(x, parent), py = find(y, parent);
    if (px == py) return;
    if (rank[px] < rank[py]) swap(px, py);
    parent[py] = px;
    if (rank[px] == rank[py]) rank[px]++;
}

vector<Edge> kruskal(int V, vector<Edge>& edges) {
    sort(edges.begin(), edges.end(), [](auto& a, auto& b) {
        return a.w < b.w;
    });
    vector<int> parent(V), rank(V, 0);
    iota(parent.begin(), parent.end(), 0);
    vector<Edge> mst;

    for (auto& e : edges) {
        if (find(e.u, parent) != find(e.v, parent)) {
            unite(e.u, e.v, parent, rank);
            mst.push_back(e);
        }
    }
    return mst;
}`;

export const kruskalData: AlgorithmModuleData = {
  id: 'kruskal',
  title: "Kruskal's MST",
  category: 'Graphs',
  overview: {
    whatIsIt: "Kruskal's algorithm finds the Minimum Spanning Tree (MST) of a connected, weighted, undirected graph by greedily adding the cheapest edge that doesn't form a cycle.",
    whyUseful: 'MST minimizes the total cost of connecting all vertices, crucial in network design.',
    whenToUse: 'When you need the minimum cost to connect all nodes, especially in sparse graphs.',
    realWorldApplications: ['Network cable layout', 'Circuit design', 'Clustering analysis', 'Approximation algorithms for NP-hard problems'],
    advantages: ['Efficient for sparse graphs: O(E log E)', 'Simple greedy approach', 'Uses elegant Union-Find structure'],
    limitations: ['Requires sorting all edges first', 'Less efficient for dense graphs than Prim\'s'],
    example: { input: 'Weighted undirected graph', output: 'Set of edges forming MST', explanation: 'Sort edges by weight, add cheapest that doesn\'t create cycle.' }
  },
  theory: { concept: 'Sort edges by weight. Use Union-Find (DSU) to detect cycles. Add each edge if it connects two different components.', mathematicalExplanation: 'Time: O(E log E) for sorting + O(E α(V)) for union-find. Space: O(V).', cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: '' },
  dryRun: [
    { stepNumber: 1, description: 'Sort all edges by weight in ascending order.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Pick cheapest edge. If it connects two different components, add to MST.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'If it creates a cycle (same component), skip it.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'Repeat until MST has V-1 edges.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: kruskalCode,
    lines: [
      { line: 1, code: 'sort(edges...)', explanation: 'Sort all edges by weight.', purpose: '', variables: [], memoryEffect: '' },
      { line: 3, code: 'vector<int> parent(V)', explanation: 'Initialize DSU parent array.', purpose: '', variables: [], memoryEffect: '' },
      { line: 6, code: 'for (auto& e : edges)', explanation: 'Process each edge in sorted order.', purpose: '', variables: [], memoryEffect: '' },
      { line: 7, code: 'if (find(e.u) != find(e.v))', explanation: 'Check if edge connects different components.', purpose: '', variables: [], memoryEffect: '' },
      { line: 8, code: 'unite(e.u, e.v, ...)', explanation: 'Merge the two components.', purpose: '', variables: [], memoryEffect: '' },
      { line: 9, code: 'mst.push_back(e);', explanation: 'Add edge to MST.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/kruskal'
};
