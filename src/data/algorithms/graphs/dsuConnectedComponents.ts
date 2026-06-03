import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const dsuCode = `class DSU {
    vector<int> parent, rank;
public:
    DSU(int n) : parent(n), rank(n, 0) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);
        return parent[x];
    }
    bool unite(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;
        if (rank[px] < rank[py]) swap(px, py);
        parent[py] = px;
        if (rank[px] == rank[py]) rank[px]++;
        return true;
    }
};

int countComponents(int V, vector<pair<int,int>>& edges) {
    DSU dsu(V);
    int components = V;
    for (auto [u, v] : edges) {
        if (dsu.unite(u, v))
            components--;
    }
    return components;
}`;

export const dsuConnectedComponentsData: AlgorithmModuleData = {
  id: 'dsu-connected-components',
  title: 'DSU Connected Components',
  category: 'Graphs',
  overview: {
    whatIsIt: 'Disjoint Set Union (Union-Find) efficiently tracks connected components by grouping elements into disjoint sets with union and find operations.',
    whyUseful: 'Near O(1) amortized time per operation with path compression and union by rank.',
    whenToUse: 'Dynamic connectivity queries, Kruskal\'s MST, cycle detection in undirected graphs.',
    realWorldApplications: ['Network connectivity', 'Image processing (connected components)', 'Social network friend groups', 'Percolation theory'],
    advantages: ['Near-constant amortized time per operation', 'Supports dynamic edge additions', 'Simple implementation'],
    limitations: ['Does not support edge deletions efficiently', 'Not suitable for directed graphs'],
    example: { input: '5 vertices, edges (0,1), (1,2), (3,4)', output: '2 components: {0,1,2} and {3,4}', explanation: 'Union merges components, find determines which component a vertex belongs to.' }
  },
  theory: { concept: 'Each element points to a parent. find() follows parent pointers to root (with path compression). unite() links roots (by rank).', mathematicalExplanation: 'Time: O(α(n)) per operation (inverse Ackermann). Space: O(n).', cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: '' },
  dryRun: [
    { stepNumber: 1, description: 'Initialize: each vertex is its own component. Components = V.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Process edge (u,v): find roots of u and v.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'If different roots, unite them. Components--.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'If same root, skip (already connected). Final count = remaining components.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: dsuCode,
    lines: [
      { line: 1, code: 'class DSU', explanation: 'Disjoint Set Union data structure.', purpose: '', variables: [], memoryEffect: '' },
      { line: 4, code: 'iota(parent.begin(), parent.end(), 0);', explanation: 'Each element is its own parent initially.', purpose: '', variables: [], memoryEffect: '' },
      { line: 6, code: 'int find(int x)', explanation: 'Find root with path compression.', purpose: '', variables: [], memoryEffect: '' },
      { line: 7, code: 'if (parent[x] != x) parent[x] = find(parent[x]);', explanation: 'Path compression: point directly to root.', purpose: '', variables: [], memoryEffect: '' },
      { line: 10, code: 'bool unite(int x, int y)', explanation: 'Union by rank: merge smaller tree under larger.', purpose: '', variables: [], memoryEffect: '' },
      { line: 18, code: 'if (dsu.unite(u, v)) components--;', explanation: 'If union succeeds, one fewer component.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/dsu-connected-components'
};
