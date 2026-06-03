import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const bitmaskDPData: AlgorithmModuleData = {
  id: "bitmask-dp",
  title: "Traveling Salesman Problem (TSP)",
  category: "Dynamic Programming",
  complexities: {
    time: "O(n^2 * 2^n)",
    space: "O(n * 2^n)",
  },
  overview: {
    whatIsIt: "The Traveling Salesman Problem (TSP) asks the following question: 'Given a list of cities and the distances between each pair of cities, what is the shortest possible route that visits each city exactly once and returns to the origin city?'",
    whyUseful: "It introduces Bitmask DP. Since the number of cities is usually small (e.g., n \u2264 20), we can represent the subset of visited cities as an integer where the i-th bit is 1 if city i is visited, and 0 otherwise.",
    whenToUse: "When solving problems that require finding an optimal permutation or path covering a small set of states, and the states can be efficiently represented as bits in an integer.",
    realWorldApplications: [
      "Logistics and delivery routing (vehicle routing problem).",
      "Manufacturing (drilling holes in printed circuit boards).",
      "DNA sequencing."
    ],
    advantages: [
      "Reduces the O(n!) brute-force factorial complexity of checking all permutations down to exponential O(n^2 * 2^n), making it solvable for n up to ~20."
    ],
    limitations: [
      "Exponential time and space limits its use to small inputs. For larger instances, heuristics like Simulated Annealing, Genetic Algorithms, or 2-opt are used."
    ],
    example: {
      input: "4 cities, Distances matrix.",
      output: "Minimum cycle length.",
      explanation: "Start at city 0, visit 1, 2, 3 in the optimal order, then return to 0."
    }
  },
  theory: {
    concept: "We use a 2D DP table `dp[mask][i]` which stores the minimum cost to visit the subset of cities represented by `mask`, ending at city `i`.\n\nFrom the current state `(mask, i)`, we can transition to an unvisited city `j` by updating the mask: `next_mask = mask | (1 << j)`. The cost to reach the new state is `dp[mask][i] + dist[i][j]`.\n\nThe base case is `dp[1][0] = 0` (starting at city 0, only city 0 is visited).",
    mathematicalExplanation: "dp[mask | (1 << j)][j] = min(dp[mask | (1 << j)][j], dp[mask][i] + dist[i][j])\nFinal Answer: min(dp[(1<<n)-1][i] + dist[i][0]) for all i.",
    cumulativeSums: "",
    visualDiagramData: "Bitmask representations:\n0001: Only city 0 visited\n0011: Cities 0 and 1 visited\n1111: All 4 cities visited",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Start at city 0.",
      formula: "dp[1][0] = 0",
      calculation: "Mask 1 (0001 in binary) means city 0 is visited. Cost is 0.",
      stateChange: "Initialize base state."
    },
    {
      stepNumber: 2,
      description: "Transition from city 0 to city 1.",
      formula: "dp[1 | (1<<1)][1] = dp[1][0] + dist[0][1]",
      calculation: "Mask becomes 3 (0011). Cost is 0 + dist[0][1].",
      stateChange: "Update dp[3][1]."
    },
    {
      stepNumber: 3,
      description: "Complete the tour.",
      formula: "ans = min(dp[15][i] + dist[i][0])",
      calculation: "From the full mask 15 (1111), add the cost to return to 0.",
      stateChange: "Global minimum found."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int tsp(vector<vector<int>>& dist) {
    int n = dist.size();
    int VISITED_ALL = (1 << n) - 1;
    vector<vector<int>> dp(1 << n, vector<int>(n, INT_MAX / 2));
    
    // Base case: Start at city 0
    dp[1][0] = 0;
    
    for (int mask = 1; mask < (1 << n); mask++) {
        for (int i = 0; i < n; i++) {
            // If city i is visited in current mask
            if ((mask & (1 << i))) {
                for (int j = 0; j < n; j++) {
                    // If city j is NOT visited
                    if (!(mask & (1 << j))) {
                        int nextMask = mask | (1 << j);
                        dp[nextMask][j] = min(dp[nextMask][j], 
                                              dp[mask][i] + dist[i][j]);
                    }
                }
            }
        }
    }
    
    int minCost = INT_MAX;
    for (int i = 1; i < n; i++) {
        minCost = min(minCost, dp[VISITED_ALL][i] + dist[i][0]);
    }
    
    return minCost;
}
`,
    lines: [
      { line: 1, code: "int tsp(vector<vector<int>>& dist) {", explanation: "Function definition.", purpose: "Entry point.", variables: ["dist"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "int n = dist.size();", explanation: "Get number of cities.", purpose: "Determine bounds.", variables: ["n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "int VISITED_ALL = (1 << n) - 1;", explanation: "Create a bitmask with n 1s, representing all cities visited.", purpose: "Final target mask.", variables: ["VISITED_ALL", "n"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 4, code: "vector<vector<int>> dp(1 << n, vector<int>(n, INT_MAX / 2));", explanation: "DP table of size 2^n by n, initialized to a large number (infinity).", purpose: "dp[mask][i] stores min cost to visit subset 'mask' ending at 'i'.", variables: ["dp"], memoryEffect: "Allocates O(n * 2^n) grid", timeComplexity: "O(n * 2^n)" },
      { line: 7, code: "dp[1][0] = 0;", explanation: "Base case: cost to visit only city 0 and end at 0 is 0.", purpose: "Initialize starting state.", variables: ["dp"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 9, code: "for (int mask = 1; mask < (1 << n); mask++) {", explanation: "Iterate over all possible subsets of cities (represented as bitmasks).", purpose: "State transition loop.", variables: ["mask"], memoryEffect: "None", timeComplexity: "O(2^n) iterations" },
      { line: 10, code: "for (int i = 0; i < n; i++) {", explanation: "Iterate over all possible current ending cities.", purpose: "Current city loop.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 12, code: "if ((mask & (1 << i))) {", explanation: "Check if city i is actually visited in the current mask.", purpose: "Validate state.", variables: ["mask", "i"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 13, code: "for (int j = 0; j < n; j++) {", explanation: "Iterate over all possible next cities to visit.", purpose: "Next city loop.", variables: ["j"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 15, code: "if (!(mask & (1 << j))) {", explanation: "Check if city j is NOT visited yet in the current mask.", purpose: "Avoid visiting cities twice.", variables: ["mask", "j"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 16, code: "int nextMask = mask | (1 << j);", explanation: "Create the new mask by setting the j-th bit to 1.", purpose: "Generate next state.", variables: ["nextMask"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 17, code: "dp[nextMask][j] = min(dp[nextMask][j],", explanation: "Update the minimum cost to reach the new state.", purpose: "Relaxation.", variables: ["dp"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 18, code: "dp[mask][i] + dist[i][j]);", explanation: "Cost is current cost + distance from i to j.", purpose: "Add edge weight.", variables: ["dp", "dist"], memoryEffect: "Updates grid", timeComplexity: "O(1)" },
      { line: 19, code: "}", explanation: "End if.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 20, code: "}", explanation: "End j loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 21, code: "}", explanation: "End if.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 22, code: "}", explanation: "End i loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 23, code: "}", explanation: "End mask loop.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 25, code: "int minCost = INT_MAX;", explanation: "Variable to store the final minimum cycle cost.", purpose: "Find global minimum.", variables: ["minCost"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 26, code: "for (int i = 1; i < n; i++) {", explanation: "Check all possible ending cities (except 0).", purpose: "Evaluate all valid tours.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(n) iterations" },
      { line: 27, code: "minCost = min(minCost, dp[VISITED_ALL][i] + dist[i][0]);", explanation: "Add the cost of returning to city 0 from the last city.", purpose: "Complete the TSP cycle.", variables: ["minCost", "dp", "VISITED_ALL", "dist", "i"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 28, code: "}", explanation: "End loop.", purpose: "Closes loop.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 30, code: "return minCost;", explanation: "Return the final optimal TSP tour cost.", purpose: "Outputs answer.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 31, code: "}", explanation: "End function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/bitmask-dp"
};
