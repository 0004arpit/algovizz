import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const tarjanCode = `int timer = 0;
void tarjanDFS(int u, vector<vector<int>>& adj, vector<int>& disc, vector<int>& low,
               vector<bool>& onStack, stack<int>& st, vector<vector<int>>& sccs) {
    disc[u] = low[u] = timer++;
    st.push(u);
    onStack[u] = true;

    for (int v : adj[u]) {
        if (disc[v] == -1) {
            tarjanDFS(v, adj, disc, low, onStack, st, sccs);
            low[u] = min(low[u], low[v]);
        } else if (onStack[v]) {
            low[u] = min(low[u], disc[v]);
        }
    }

    if (low[u] == disc[u]) {
        vector<int> comp;
        while (true) {
            int v = st.top(); st.pop();
            onStack[v] = false;
            comp.push_back(v);
            if (v == u) break;
        }
        sccs.push_back(comp);
    }
}`;

export const tarjanData: AlgorithmModuleData = {
  id: 'tarjan',
  title: "Tarjan's SCC",
  category: 'Graphs',
  overview: {
    whatIsIt: "Tarjan's algorithm finds all Strongly Connected Components in a directed graph using a single DFS pass with discovery and low-link values.",
    whyUseful: 'Single-pass algorithm that is more memory-efficient than Kosaraju since it doesn\'t require building a reverse graph.',
    whenToUse: 'Finding SCCs, articulation points, bridges in graphs.',
    realWorldApplications: ['Compiler dependency analysis', 'Circuit analysis', 'Model checking', 'Database query optimization'],
    advantages: ['Single DFS pass', 'No need for reverse graph', 'Finds SCCs in reverse topological order'],
    limitations: ['More complex implementation than Kosaraju', 'Requires careful tracking of low-link values'],
    example: { input: 'Directed graph', output: 'SCCs identified by root nodes where disc[u]==low[u]', explanation: 'Vertices where disc==low are roots of SCCs. Pop stack to get SCC members.' }
  },
  theory: { concept: 'Track discovery time and low-link for each vertex. Low-link is the smallest discovery time reachable. If low[u]==disc[u], u is the root of an SCC.', mathematicalExplanation: 'Time: O(V+E). Space: O(V).', cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: '' },
  dryRun: [
    { stepNumber: 1, description: 'DFS from vertex 0. Assign disc and low values.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Push vertices to stack. Update low values from children.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'If on-stack neighbor found, update low from disc.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'If low[u]==disc[u], pop stack until u to form SCC.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: tarjanCode,
    lines: [
      { line: 2, code: 'disc[u] = low[u] = timer++;', explanation: 'Assign discovery time and initialize low-link.', purpose: '', variables: [], memoryEffect: '' },
      { line: 3, code: 'st.push(u); onStack[u] = true;', explanation: 'Push to stack and mark as on-stack.', purpose: '', variables: [], memoryEffect: '' },
      { line: 6, code: 'if (disc[v] == -1)', explanation: 'Unvisited neighbor: recurse.', purpose: '', variables: [], memoryEffect: '' },
      { line: 8, code: 'low[u] = min(low[u], low[v]);', explanation: 'Update low-link from child.', purpose: '', variables: [], memoryEffect: '' },
      { line: 9, code: 'else if (onStack[v])', explanation: 'Back edge to on-stack vertex.', purpose: '', variables: [], memoryEffect: '' },
      { line: 10, code: 'low[u] = min(low[u], disc[v]);', explanation: 'Update low-link from back edge.', purpose: '', variables: [], memoryEffect: '' },
      { line: 13, code: 'if (low[u] == disc[u])', explanation: 'u is root of an SCC.', purpose: '', variables: [], memoryEffect: '' },
      { line: 16, code: 'int v = st.top(); st.pop();', explanation: 'Pop vertices to form the SCC.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/tarjan'
};
