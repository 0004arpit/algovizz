import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

const floydWarshallCode = `void floydWarshall(vector<vector<int>>& dist, int V) {
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] != INT_MAX && dist[k][j] != INT_MAX) {
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
                }
            }
        }
    }
}`;

export const floydWarshallData: AlgorithmModuleData = {
  id: 'floyd-warshall',
  title: 'Floyd-Warshall Algorithm',
  category: 'Graphs',
  overview: {
    whatIsIt: 'Floyd-Warshall is a dynamic programming algorithm that finds shortest paths between all pairs of vertices in a weighted graph.',
    whyUseful: 'It computes the shortest distance between every pair of vertices in a single execution.',
    whenToUse: 'When you need all-pairs shortest paths, especially in dense graphs.',
    realWorldApplications: ['Network routing tables', 'Transitive closure computation', 'Detecting negative cycles', 'All-pairs reachability'],
    advantages: ['Handles negative weights', 'Computes all-pairs shortest paths', 'Simple triple-loop implementation'],
    limitations: ['O(V³) time complexity', 'O(V²) space', 'Not efficient for sparse graphs'],
    example: { input: 'Weighted adjacency matrix', output: 'All-pairs shortest distance matrix', explanation: 'Each cell dist[i][j] becomes the shortest path from i to j.' }
  },
  theory: { concept: 'For each intermediate vertex k, check if path i→k→j is shorter than direct i→j. Update the distance matrix.', mathematicalExplanation: 'Time: O(V³). Space: O(V²).', cumulativeSums: '', visualDiagramData: '', rangeQueryExplanation: '' },
  dryRun: [
    { stepNumber: 1, description: 'Initialize distance matrix from adjacency matrix. dist[i][i]=0, dist[i][j]=weight or ∞.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 2, description: 'k=0: Check all pairs (i,j) if path through vertex 0 is shorter.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 3, description: 'k=1: Repeat for vertex 1 as intermediate.', formula: '', calculation: '', stateChange: '' },
    { stepNumber: 4, description: 'Continue for all k. Final matrix has all shortest paths.', formula: '', calculation: '', stateChange: '' }
  ],
  codeExplanation: {
    language: 'cpp', code: floydWarshallCode,
    lines: [
      { line: 1, code: 'void floydWarshall(...)', explanation: 'Takes distance matrix and vertex count.', purpose: '', variables: [], memoryEffect: '' },
      { line: 2, code: 'for (int k = 0; k < V; k++)', explanation: 'Try each vertex as intermediate.', purpose: '', variables: [], memoryEffect: '' },
      { line: 3, code: 'for (int i = 0; i < V; i++)', explanation: 'For each source vertex.', purpose: '', variables: [], memoryEffect: '' },
      { line: 4, code: 'for (int j = 0; j < V; j++)', explanation: 'For each destination vertex.', purpose: '', variables: [], memoryEffect: '' },
      { line: 6, code: 'dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);', explanation: 'Relax path through intermediate vertex k.', purpose: '', variables: [], memoryEffect: '' }
    ]
  },
  visualizerPath: '/graphs/floyd-warshall'
};
