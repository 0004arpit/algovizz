import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const kahnCode = `vector<int> kahnTopologicalSort(int V, vector<vector<int>>& adj) {
    vector<int> inDegree(V, 0);
    for (int u = 0; u < V; u++)
        for (int v : adj[u])
            inDegree[v]++;

    queue<int> q;
    for (int i = 0; i < V; i++)
        if (inDegree[i] == 0)
            q.push(i);

    vector<int> result;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        result.push_back(u);

        for (int v : adj[u]) {
            inDegree[v]--;
            if (inDegree[v] == 0)
                q.push(v);
        }
    }
    return result;
}`;

export const kahnData: AlgorithmModuleData = {
  id: 'kahn',
  title: "Kahn's Topological Sort",
  category: 'Graphs',
  overview: {
    whatIsIt: "Kahn's algorithm performs topological sorting of a DAG using BFS. It processes vertices with zero in-degree first.",
    whyUseful: 'It produces a linear ordering of vertices where every directed edge u→v has u before v. Also detects cycles.',
    whenToUse: 'Task scheduling, build systems, course prerequisite ordering, dependency resolution.',
    realWorldApplications: ['Build systems (Make, Gradle)', 'Package dependency resolution', 'Course scheduling', 'Spreadsheet cell evaluation order'],
    advantages: ['Detects cycles (if result size < V)', 'BFS-based — intuitive', 'O(V+E) time'],
    limitations: ['Only works on DAGs', 'Multiple valid orderings possible'],
    example: { input: 'DAG with edges 0→1, 0→2, 1→3, 2→3', output: 'Topological order: [0, 1, 2, 3] or [0, 2, 1, 3]', explanation: 'Process 0 first (in-degree 0), then 1 and 2, finally 3.' }
  },
  theory: { concept: 'Compute in-degrees. Enqueue all zero in-degree vertices. Dequeue, reduce in-degrees of neighbors, enqueue new zeros.', mathematicalExplanation: 'Time: O(V+E). Space: O(V).', cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: '' },
  dryRun: [
    { stepNumber: 1, description: 'Compute in-degree of all vertices.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'Enqueue all vertices with in-degree 0.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'Dequeue vertex, add to result. Decrease in-degree of neighbors.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'When neighbor in-degree becomes 0, enqueue it. Repeat.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: kahnCode,
    lines: [
      { line: 1, code: 'vector<int> kahnTopologicalSort(...)', explanation: 'Returns topological ordering of vertices.', purpose: '', variables: [], memoryEffect: '' },
      { line: 2, code: 'vector<int> inDegree(V, 0);', explanation: 'Initialize in-degree count for all vertices.', purpose: '', variables: [], memoryEffect: '' },
      { line: 4, code: 'inDegree[v]++;', explanation: 'Count incoming edges for each vertex.', purpose: '', variables: [], memoryEffect: '' },
      { line: 7, code: 'if (inDegree[i] == 0) q.push(i);', explanation: 'Start with vertices having no dependencies.', purpose: '', variables: [], memoryEffect: '' },
      { line: 11, code: 'int u = q.front(); q.pop();', explanation: 'Process next available vertex.', purpose: '', variables: [], memoryEffect: '' },
      { line: 13, code: 'result.push_back(u);', explanation: 'Add to topological order.', purpose: '', variables: [], memoryEffect: '' },
      { line: 15, code: 'inDegree[v]--;', explanation: 'Remove edge u→v conceptually.', purpose: '', variables: [], memoryEffect: '' },
      { line: 16, code: 'if (inDegree[v] == 0)', explanation: 'If v has no more dependencies, it is ready.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/kahn'
};
