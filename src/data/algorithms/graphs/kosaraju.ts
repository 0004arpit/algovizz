import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const kosarajuCode = `void dfs1(int u, vector<vector<int>>& adj, vector<bool>& visited, stack<int>& order) {
    visited[u] = true;
    for (int v : adj[u])
        if (!visited[v]) dfs1(v, adj, visited, order);
    order.push(u);
}

void dfs2(int u, vector<vector<int>>& radj, vector<bool>& visited, vector<int>& comp) {
    visited[u] = true;
    comp.push_back(u);
    for (int v : radj[u])
        if (!visited[v]) dfs2(v, radj, visited, comp);
}

vector<vector<int>> kosaraju(int V, vector<vector<int>>& adj) {
    // Step 1: Fill order by finish time
    vector<bool> visited(V, false);
    stack<int> order;
    for (int i = 0; i < V; i++)
        if (!visited[i]) dfs1(i, adj, visited, order);

    // Step 2: Build reverse graph
    vector<vector<int>> radj(V);
    for (int u = 0; u < V; u++)
        for (int v : adj[u]) radj[v].push_back(u);

    // Step 3: DFS on reverse in finish order
    fill(visited.begin(), visited.end(), false);
    vector<vector<int>> sccs;
    while (!order.empty()) {
        int u = order.top(); order.pop();
        if (!visited[u]) {
            vector<int> comp;
            dfs2(u, radj, visited, comp);
            sccs.push_back(comp);
        }
    }
    return sccs;
}`;

export const kosarajuData: AlgorithmModuleData = {
  id: 'kosaraju',
  title: "Kosaraju's SCC",
  category: 'Graphs',
  overview: {
    whatIsIt: "Kosaraju's algorithm finds all Strongly Connected Components (SCCs) in a directed graph using two DFS passes.",
    whyUseful: 'Identifies groups of vertices where every vertex is reachable from every other vertex in the group.',
    whenToUse: 'Analyzing strongly connected regions in directed graphs, 2-SAT problems, social network analysis.',
    realWorldApplications: ['Web page clustering', 'Compiler optimization', '2-SAT solver', 'Analyzing call graphs'],
    advantages: ['Linear time O(V+E)', 'Conceptually clean two-pass approach', 'Produces SCCs in topological order'],
    limitations: ['Requires building reverse graph', 'Two full DFS passes needed'],
    example: { input: 'Directed graph with cycles', output: 'List of SCCs', explanation: 'First DFS orders by finish time, second DFS on reversed graph finds SCCs.' }
  },
  theory: { concept: '1) DFS on original graph, record finish order. 2) Build reverse graph. 3) DFS on reverse in decreasing finish order — each tree is an SCC.', mathematicalExplanation: 'Time: O(V+E). Space: O(V+E) for reverse graph.', cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: '' },
  dryRun: [
    { stepNumber: 1, description: 'First DFS: Visit all vertices, push to stack on finish.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Build reverse graph by reversing all edges.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'Pop from stack, run DFS on reverse graph. Each DFS tree = one SCC.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'Repeat until stack is empty. All SCCs found.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: kosarajuCode,
    lines: [
      { line: 1, code: 'void dfs1(...)', explanation: 'First DFS to compute finish order.', purpose: '', variables: [], memoryEffect: '' },
      { line: 4, code: 'order.push(u);', explanation: 'Push vertex after all descendants processed.', purpose: '', variables: [], memoryEffect: '' },
      { line: 7, code: 'void dfs2(...)', explanation: 'Second DFS on reversed graph to find SCC.', purpose: '', variables: [], memoryEffect: '' },
      { line: 9, code: 'comp.push_back(u);', explanation: 'Add vertex to current SCC component.', purpose: '', variables: [], memoryEffect: '' },
      { line: 17, code: 'for (int v : adj[u]) radj[v].push_back(u);', explanation: 'Build reverse adjacency list.', purpose: '', variables: [], memoryEffect: '' },
      { line: 21, code: 'int u = order.top(); order.pop();', explanation: 'Process vertices in decreasing finish time.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/kosaraju'
};
