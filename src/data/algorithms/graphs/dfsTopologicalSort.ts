import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const dfsTopoCode = `void dfsTopoHelper(int u, vector<vector<int>>& adj, vector<bool>& visited, stack<int>& st) {
    visited[u] = true;
    for (int v : adj[u]) {
        if (!visited[v])
            dfsTopoHelper(v, adj, visited, st);
    }
    st.push(u);
}

vector<int> dfsTopologicalSort(int V, vector<vector<int>>& adj) {
    vector<bool> visited(V, false);
    stack<int> st;

    for (int i = 0; i < V; i++)
        if (!visited[i])
            dfsTopoHelper(i, adj, visited, st);

    vector<int> result;
    while (!st.empty()) {
        result.push_back(st.top());
        st.pop();
    }
    return result;
}`;

export const dfsTopologicalSortData: AlgorithmModuleData = {
  id: 'dfs-topological-sort',
  title: 'DFS Topological Sort',
  category: 'Graphs',
  overview: {
    whatIsIt: 'DFS-based Topological Sort uses DFS post-order traversal to produce a valid topological ordering of a DAG.',
    whyUseful: 'A vertex is pushed to the stack only after all its descendants are processed, guaranteeing correct ordering.',
    whenToUse: 'Dependency resolution, scheduling tasks with prerequisites.',
    realWorldApplications: ['Compiler instruction ordering', 'Task scheduling', 'Build dependency resolution', 'Data processing pipelines'],
    advantages: ['Simple recursive implementation', 'Naturally handles disconnected DAGs', 'O(V+E) time'],
    limitations: ['Does not detect cycles directly (needs separate cycle detection)', 'Stack overflow risk for deep recursion'],
    example: { input: 'DAG with edges 5→0, 5→2, 4→0, 4→1, 2→3, 3→1', output: '[5, 4, 2, 3, 1, 0]', explanation: 'DFS finishes deepest nodes first, reverse gives topological order.' }
  },
  theory: { concept: 'Run DFS from each unvisited vertex. When DFS finishes a vertex (all descendants explored), push it to a stack. Pop the stack for the result.', mathematicalExplanation: 'Time: O(V+E). Space: O(V).', cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: '' },
  dryRun: [
    { stepNumber: 1, description: 'Start DFS from unvisited vertices.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Recursively visit all neighbors.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'After all neighbors done, push current vertex to stack.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'Pop stack to get topological order.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: dfsTopoCode,
    lines: [
      { line: 1, code: 'void dfsTopoHelper(int u, ...)', explanation: 'DFS helper that pushes vertex after processing descendants.', purpose: '', variables: [], memoryEffect: '' },
      { line: 2, code: 'visited[u] = true;', explanation: 'Mark current vertex as visited.', purpose: '', variables: [], memoryEffect: '' },
      { line: 4, code: 'if (!visited[v]) dfsTopoHelper(v, ...)', explanation: 'Recursively visit unvisited neighbors.', purpose: '', variables: [], memoryEffect: '' },
      { line: 6, code: 'st.push(u);', explanation: 'Push to stack after all descendants are done.', purpose: '', variables: [], memoryEffect: '' },
      { line: 10, code: 'for (int i = 0; i < V; i++)', explanation: 'Ensure all components are visited.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/dfs-topological-sort'
};
