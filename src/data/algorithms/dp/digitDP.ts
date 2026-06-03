import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const digitDPData: AlgorithmModuleData = {
  id: "count-digit-sum",
  title: "Count Numbers with Given Digit Sum",
  category: "Dynamic Programming",
  complexities: {
    time: "O(idx \u00d7 sum \u00d7 2)",
    space: "O(idx \u00d7 sum \u00d7 2)",
  },
  overview: {
    whatIsIt: "Digit DP is a specific technique used to count or evaluate numbers in a given range [L, R] that satisfy a certain property. This specific problem counts how many numbers from 0 to R have a digit sum exactly equal to a given target.",
    whyUseful: "It introduces state transitions over the digits of a number. By keeping track of whether we are bounded by the digits of R (the `tight` boolean), we can solve counting problems over astronomically large ranges (up to 10^18 or more) in fractional milliseconds.",
    whenToUse: "Whenever you see a problem asking 'How many numbers in the range [L, R] have property X?', and R is very large (e.g., R = 10^18, so an O(R) loop would TLE).",
    realWorldApplications: [
      "Competitive programming counting problems.",
      "Odometer or counter analysis where specific digits are restricted.",
      "Analyzing properties of very large numeric ranges."
    ],
    advantages: [
      "Extremely fast. Time complexity is proportional to the number of digits, not the value of the number itself."
    ],
    limitations: [
      "The DP state must be carefully designed to capture all necessary constraints without blowing up the state space."
    ],
    example: {
      input: "R = '20', targetSum = 5",
      output: "2",
      explanation: "Numbers up to 20 with sum 5 are: 5 and 14."
    }
  },
  theory: {
    concept: "We build a DP table `dp[idx][sum][tight]`.\n- `idx`: the current digit position from left to right.\n- `sum`: the sum of digits accumulated so far.\n- `tight`: a boolean indicating if the digits we have placed so far exactly match the prefix of R. If tight=1, the next digit can only go up to R[idx]. If tight=0, the next digit can go up to 9.\n\nWe recursively place digits 0..limit and memoize the results.",
    mathematicalExplanation: "limit = tight ? R[idx] : 9\nans = \u2211(dfs(idx+1, sum+d, tight && (d == limit))) for d from 0 to limit",
    cumulativeSums: "",
    visualDiagramData: "DFS Tree on digits with memoization.",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Start at index 0, sum 0, tight 1.",
      formula: "dfs(0, 0, 1)",
      calculation: "R = '20', so R[0] = '2'. limit = 2.",
      stateChange: "Branch to digits 0, 1, and 2."
    },
    {
      stepNumber: 2,
      description: "Branch digit 0.",
      formula: "dfs(1, 0+0, tight && (0 == 2))",
      calculation: "dfs(1, 0, 0)",
      stateChange: "Next limit will be 9 (not tight)."
    },
    {
      stepNumber: 3,
      description: "Branch digit 2.",
      formula: "dfs(1, 0+2, tight && (2 == 2))",
      calculation: "dfs(1, 2, 1)",
      stateChange: "Next limit will be R[1] = 0 (tight)."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
string R;
int target;
int dp[20][180][2];

int dfs(int idx, int sum, int tight) {
    if (sum > target) return 0;
    if (idx == R.length()) return sum == target;
    
    if (dp[idx][sum][tight] != -1) 
        return dp[idx][sum][tight];
        
    int limit = tight ? R[idx] - '0' : 9;
    int ans = 0;
    
    for (int d = 0; d <= limit; d++) {
        int newTight = tight && (d == limit);
        ans += dfs(idx + 1, sum + d, newTight);
    }
    
    return dp[idx][sum][tight] = ans;
}

int countNumbers(string rightBound, int targetSum) {
    R = rightBound;
    target = targetSum;
    memset(dp, -1, sizeof(dp));
    return dfs(0, 0, 1);
}
`,
    lines: [
      { line: 1, code: "string R;", explanation: "Upper bound number as string.", purpose: "Global state.", variables: ["R"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "int target;", explanation: "Target digit sum.", purpose: "Global state.", variables: ["target"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "int dp[20][180][2];", explanation: "DP memoization table. Max 20 digits, max sum 180, tight can be 0 or 1.", purpose: "Store computed states.", variables: ["dp"], memoryEffect: "Allocates 3D array", timeComplexity: "O(1)" },
      { line: 5, code: "int dfs(int idx, int sum, int tight) {", explanation: "Recursive DFS function.", purpose: "Explore state space.", variables: ["idx", "sum", "tight"], memoryEffect: "Recursion stack", timeComplexity: "O(1)" },
      { line: 6, code: "if (sum > target) return 0;", explanation: "Pruning: If sum exceeds target, no point continuing.", purpose: "Optimization.", variables: ["sum", "target"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 7, code: "if (idx == R.length()) return sum == target;", explanation: "Base case: If we reached the end of the number, check if sum matches.", purpose: "Termination condition.", variables: ["idx", "R", "sum", "target"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 9, code: "if (dp[idx][sum][tight] != -1)", explanation: "Memoization check: If this state is already computed...", purpose: "Avoid redundant work.", variables: ["dp", "idx", "sum", "tight"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 10, code: "return dp[idx][sum][tight];", explanation: "...return the stored answer.", purpose: "Return cached result.", variables: ["dp"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 12, code: "int limit = tight ? R[idx] - '0' : 9;", explanation: "Determine the maximum digit we can place here. If tight, bounded by R's digit. Else 9.", purpose: "Enforce upper bound constraint.", variables: ["limit", "tight", "R", "idx"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 13, code: "int ans = 0;", explanation: "Accumulator for valid numbers from this state.", purpose: "Store branch results.", variables: ["ans"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 15, code: "for (int d = 0; d <= limit; d++) {", explanation: "Try placing every valid digit d at the current position.", purpose: "Branch over possible digits.", variables: ["d", "limit"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 16, code: "int newTight = tight && (d == limit);", explanation: "The new state is tight ONLY IF it was already tight AND we picked the maximum possible digit.", purpose: "Update constraint state.", variables: ["newTight", "tight", "d", "limit"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 17, code: "ans += dfs(idx + 1, sum + d, newTight);", explanation: "Recursively explore the next digit position with the updated sum and tight flag.", purpose: "Traverse tree.", variables: ["ans", "idx", "sum", "d", "newTight"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 18, code: "}", explanation: "End loop.", purpose: "Closes loop.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 20, code: "return dp[idx][sum][tight] = ans;", explanation: "Store the computed answer in the DP table and return it.", purpose: "Memoize and return.", variables: ["dp", "idx", "sum", "tight", "ans"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 21, code: "}", explanation: "End dfs.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 23, code: "int countNumbers(string rightBound, int targetSum) {", explanation: "Wrapper function.", purpose: "Entry point.", variables: ["rightBound", "targetSum"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 24, code: "R = rightBound;", explanation: "Initialize global R.", purpose: "Setup.", variables: ["R", "rightBound"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 25, code: "target = targetSum;", explanation: "Initialize global target.", purpose: "Setup.", variables: ["target", "targetSum"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 26, code: "memset(dp, -1, sizeof(dp));", explanation: "Fill DP table with -1 (uncomputed).", purpose: "Clear cache.", variables: ["dp"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 27, code: "return dfs(0, 0, 1);", explanation: "Start DFS from index 0, sum 0, and tight=1 (since we are bounded by R).", purpose: "Start recursion.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 28, code: "}", explanation: "End countNumbers.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/digit-dp"
};
