import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const boothData: AlgorithmModuleData = {
  id: "booth",
  title: "Booth's Algorithm",
  category: "Strings",
  complexities: {
    time: "O(n)",
    space: "O(n)"
  },
  overview: {
    whatIsIt: "Booth's algorithm is an elegant and efficient linear-time algorithm used to find the lexicographically minimal string rotation of a given string.",
    whyUseful: "When comparing circular strings or deciding if two strings are cyclic permutations of each other, finding a canonical form (like the lexicographically minimal rotation) is crucial.",
    whenToUse: "Use Booth's algorithm when you need to find the alphabetically first representation of a cyclic sequence or string in optimal O(N) time.",
    realWorldApplications: [
      "DNA sequence alignment for circular genomes",
      "Graph isomorphism (finding canonical labels for cyclic graphs)",
      "Data compression (BWT - Burrows-Wheeler Transform relies on string rotations)"
    ],
    advantages: [
      "Runs in strict O(N) time complexity.",
      "Extremely fast and space-efficient compared to naive O(N^2) sorting."
    ],
    limitations: [
      "Algorithm requires concatenating the string to itself (doubling space to O(N)).",
      "Logic using the failure function can be tricky to implement correctly."
    ],
    example: {
      input: "S = 'bbaaccaadd'",
      output: "Minimal rotation is 'aaccaaddbb' (starting at index 2)",
      explanation: "By checking all cyclic shifts (bbaaccaadd, baaccaaddb, aaccaaddbb, ...), 'aaccaaddbb' is the lexicographically smallest."
    }
  },
  theory: {
    concept: "Booth's algorithm works by concatenating the string to itself (S + S) to simulate circular rotations. It then computes a failure function (similar to the one in KMP) but adapted to keep track of the lexicographically smallest substring of length N encountered so far.",
    mathematicalExplanation: "Let S be a string of length N. We create S' = S + S. We maintain an index 'best' indicating the start of the minimal rotation found so far, and compute the failure function array f. When a smaller character is found, 'best' is updated.",
    cumulativeSums: "",
    visualDiagramData: "S  = banana\nS' = bananabanana\nbest = 0 (b), compare with 1 (a). 'a' < 'b', so best = 1 (ananab)\n...",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Concatenate S to itself to simulate rotations.",
      formula: "S' = S + S",
      calculation: "S = 'cba', S' = 'cbacba'",
      stateChange: "String is doubled."
    },
    {
      stepNumber: 2,
      description: "Initialize best index to 0.",
      formula: "best = 0",
      calculation: "best points to 'c'",
      stateChange: "best = 0"
    },
    {
      stepNumber: 3,
      description: "Compare characters and update failure function.",
      formula: "S'[k] vs S'[best + k - j]",
      calculation: "'b' < 'c'",
      stateChange: "best updates to 1"
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int minLexicographicRotation(string s) {
    s += s;
    int n = s.length();
    vector<int> f(n, -1);
    int k = 0;
    
    for (int j = 1; j < n; j++) {
        char sj = s[j];
        int i = f[j - k - 1];
        while (i != -1 && sj != s[k + i + 1]) {
            if (sj < s[k + i + 1]) k = j - i - 1;
            i = f[i];
        }
        if (sj != s[k + i + 1]) {
            if (sj < s[k]) k = j;
            f[j - k] = -1;
        } else {
            f[j - k] = i + 1;
        }
    }
    return k;
}
`,
    lines: [
      { line: 1, code: "int minLexicographicRotation(string s) {", explanation: "Function to find the starting index of the lexicographically minimal rotation of a string.", purpose: "Initializes the process.", variables: ["s"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "s += s;", explanation: "Concatenate the string to itself.", purpose: "Simulates cyclic rotations linearly without modulo arithmetic.", variables: ["s"], memoryEffect: "String size doubles (O(N) space)", timeComplexity: "O(N)" },
      { line: 3, code: "int n = s.length();", explanation: "Store the new length (2N).", purpose: "Defines the loop bounds.", variables: ["n"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 4, code: "vector<int> f(n, -1);", explanation: "Initialize the failure function array with -1.", purpose: "Stores lengths of longest common prefixes matching previous rotations.", variables: ["f"], memoryEffect: "Allocates O(N) integer array", timeComplexity: "O(N)" },
      { line: 5, code: "int k = 0;", explanation: "Initialize 'k', which stores the starting index of the best rotation found so far.", purpose: "Tracks the minimum lexicographic rotation.", variables: ["k"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 7, code: "for (int j = 1; j < n; j++) {", explanation: "Iterate through the string starting from the second character.", purpose: "Examines each character to evaluate new rotations.", variables: ["j"], memoryEffect: "None", timeComplexity: "O(N) iterations" },
      { line: 8, code: "char sj = s[j];", explanation: "Store the current character.", purpose: "Avoids repeated array access.", variables: ["sj", "s", "j"], memoryEffect: "Allocates char", timeComplexity: "O(1)" },
      { line: 9, code: "int i = f[j - k - 1];", explanation: "Get the failure function value for the previous character relative to the current best rotation 'k'.", purpose: "Determines how much of the current prefix matches the best rotation.", variables: ["i", "f", "j", "k"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 10, code: "while (i != -1 && sj != s[k + i + 1]) {", explanation: "If there's a mismatch, backtrack using the failure function until a match is found or we reach -1.", purpose: "Re-evaluates the matching prefix.", variables: ["i", "sj", "s", "k"], memoryEffect: "None", timeComplexity: "Amortized O(1)" },
      { line: 11, code: "if (sj < s[k + i + 1]) k = j - i - 1;", explanation: "If the current character is lexicographically smaller than the expected character in the best rotation, update 'k'.", purpose: "Discovers a new, strictly smaller rotation.", variables: ["k", "j", "i", "sj", "s"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 12, code: "i = f[i];", explanation: "Backtrack 'i' to the previous failure value.", purpose: "Shrinks the matching prefix.", variables: ["i", "f"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 13, code: "}", explanation: "End of backtracking loop.", purpose: "Closes while loop.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "if (sj != s[k + i + 1]) {", explanation: "After backtracking, check if the characters still don't match (meaning i reached -1).", purpose: "Handles complete mismatches.", variables: ["sj", "s", "k", "i"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 15, code: "if (sj < s[k]) k = j;", explanation: "If the current character is smaller than the very first character of the best rotation, start a new best rotation at 'j'.", purpose: "Updates the best rotation to a completely new candidate.", variables: ["k", "sj", "s", "j"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 16, code: "f[j - k] = -1;", explanation: "Set the failure function for the new offset to -1 since there is no match.", purpose: "Resets the failure state.", variables: ["f", "j", "k"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 17, code: "} else {", explanation: "If the characters match.", purpose: "Handles successful extension of the prefix.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 18, code: "f[j - k] = i + 1;", explanation: "Increment the matched prefix length and store it in the failure function.", purpose: "Records the successful match.", variables: ["f", "j", "k", "i"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 19, code: "}", explanation: "End of match/mismatch branch.", purpose: "Closes if block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 20, code: "}", explanation: "End of main loop.", purpose: "Closes for loop.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 21, code: "return k;", explanation: "Return the index of the best rotation.", purpose: "Outputs the result.", variables: ["k"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 22, code: "}", explanation: "End of function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/strings/booth"
};
