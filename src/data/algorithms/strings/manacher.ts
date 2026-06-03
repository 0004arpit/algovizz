import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const manacherData: AlgorithmModuleData = {
  id: "manacher",
  title: "Manacher's Algorithm",
  category: "Strings",
  complexities: {
    time: "O(N)",
    space: "O(N)"
  },
  overview: {
    whatIsIt: "Manacher's Algorithm is a linear time algorithm to find the longest palindromic substring within a given string.",
    whyUseful: "A naive expand-around-center approach takes O(N^2) time. Manacher's cleverly uses the property of palindromic symmetry to skip redundant expansions, achieving strict O(N) time.",
    whenToUse: "Use when you need to process large strings to find palindromes, or when solving competitive programming problems regarding substrings that are palindromes.",
    realWorldApplications: [
      "DNA sequence analysis (finding inverted repeats)",
      "Text processing and natural language algorithms",
      "Data compression heuristics"
    ],
    advantages: [
      "Strictly O(N) time complexity.",
      "Handles both even and odd length palindromes uniformly by inserting delimiter characters."
    ],
    limitations: [
      "Requires preprocessing the string to insert separators (e.g., '#' between every char).",
      "Somewhat difficult to understand the boundary logic compared to naive approaches."
    ],
    example: {
      input: "babad",
      output: "Longest palindrome is 'bab' or 'aba'",
      explanation: "By leveraging symmetry around previous palindromes, the algorithm avoids expanding characters that are guaranteed to match."
    }
  },
  theory: {
    concept: "We maintain a 'Center' (C) and 'Right boundary' (R) of the palindrome that reaches furthest to the right. When analyzing a character, if it lies within the boundary R, we can mirror its properties from the left side of the center.",
    mathematicalExplanation: "P[i] = min(R - i, P[mirror]) if i < R. Then, expand around i. Update C and R if the new palindrome extends beyond R.",
    cumulativeSums: "",
    visualDiagramData: "String: # b # a # b # a # d #\nP-arr:  0 1 0 3 0 3 0 1 0 1 0\n(Max P is 3, corresponding to 'bab' or 'aba')",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Preprocess string with boundaries.",
      formula: "S' = '#' + S[0] + '#' ...",
      calculation: "S = 'aba', S' = '#a#b#a#'",
      stateChange: "String is transformed."
    },
    {
      stepNumber: 2,
      description: "Initialize variables.",
      formula: "C = 0, R = 0, P[i] = 0",
      calculation: "Starting at index 0",
      stateChange: "Variables initialized."
    },
    {
      stepNumber: 3,
      description: "Expand around center and mirror.",
      formula: "if i < R, P[i] = min(R - i, P[mirror])",
      calculation: "Mirror symmetry skips known matches.",
      stateChange: "P array is computed."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
string longestPalindrome(string s) {
    string t = "#";
    for(char c: s) { t += c; t += "#"; }
    int n = t.length(), C = 0, R = 0;
    vector<int> P(n, 0);
    int maxLen = 0, centerIndex = 0;
    
    for (int i = 0; i < n; i++) {
        int mirror = 2 * C - i;
        if (i < R) P[i] = min(R - i, P[mirror]);
        
        while (i + 1 + P[i] < n && i - 1 - P[i] >= 0 && t[i + 1 + P[i]] == t[i - 1 - P[i]])
            P[i]++;
            
        if (i + P[i] > R) {
            C = i;
            R = i + P[i];
        }
        if (P[i] > maxLen) {
            maxLen = P[i];
            centerIndex = i;
        }
    }
    return s.substr((centerIndex - maxLen) / 2, maxLen);
}
`,
    lines: [
      { line: 1, code: "string longestPalindrome(string s) {", explanation: "Function to find the longest palindromic substring using Manacher's Algorithm.", purpose: "Initializes the process.", variables: ["s"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "string t = \"#\";", explanation: "Start constructing a new string with a separator.", purpose: "Handles both even and odd length palindromes uniformly.", variables: ["t"], memoryEffect: "Allocates string", timeComplexity: "O(1)" },
      { line: 3, code: "for(char c: s) { t += c; t += \"#\"; }", explanation: "Insert '#' between all characters and at the ends.", purpose: "Completes the transformation of the string.", variables: ["t", "c"], memoryEffect: "Allocates memory for new string", timeComplexity: "O(N)" },
      { line: 4, code: "int n = t.length(), C = 0, R = 0;", explanation: "Initialize variables: length (n), Center (C), and Right boundary (R).", purpose: "Sets up the state for the algorithm.", variables: ["n", "C", "R"], memoryEffect: "Allocates integers", timeComplexity: "O(1)" },
      { line: 5, code: "vector<int> P(n, 0);", explanation: "Create an array to store the palindrome radius at each character.", purpose: "Stores the longest palindrome radius centered at each position.", variables: ["P"], memoryEffect: "Allocates O(N) array", timeComplexity: "O(N)" },
      { line: 6, code: "int maxLen = 0, centerIndex = 0;", explanation: "Track the maximum palindrome length and its center index.", purpose: "Stores the final answer details.", variables: ["maxLen", "centerIndex"], memoryEffect: "Allocates integers", timeComplexity: "O(1)" },
      { line: 8, code: "for (int i = 0; i < n; i++) {", explanation: "Iterate through every character of the transformed string.", purpose: "Finds the palindrome radius for every position.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(N) iterations" },
      { line: 9, code: "int mirror = 2 * C - i;", explanation: "Calculate the mirror index of 'i' around the current center 'C'.", purpose: "Finds the corresponding position on the left side of the center.", variables: ["mirror", "C", "i"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 10, code: "if (i < R) P[i] = min(R - i, P[mirror]);", explanation: "Leverage palindrome symmetry. If we are inside the right boundary, our minimum palindrome length is known.", purpose: "Guarantees linear time complexity by avoiding redundant checks.", variables: ["i", "R", "P", "mirror"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 12, code: "while (i + 1 + P[i] < n && i - 1 - P[i] >= 0 && t[i + 1 + P[i]] == t[i - 1 - P[i]])", explanation: "Attempt to expand the palindrome centered at 'i' by comparing characters on both sides.", purpose: "Expands the palindrome naive way beyond known bounds.", variables: ["i", "P", "n", "t"], memoryEffect: "None", timeComplexity: "Amortized O(1)" },
      { line: 13, code: "P[i]++;", explanation: "Increment the palindrome radius for a successful match.", purpose: "Increases the recorded palindrome length.", variables: ["P", "i"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 15, code: "if (i + P[i] > R) {", explanation: "Check if the newly expanded palindrome reaches further right than the current boundary 'R'.", purpose: "Determines if the center needs to be updated.", variables: ["i", "P", "R"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 16, code: "C = i;", explanation: "Update the center 'C' to the current index.", purpose: "Shifts the center of symmetry.", variables: ["C", "i"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 17, code: "R = i + P[i];", explanation: "Update the right boundary 'R'.", purpose: "Extends the reach of known symmetries.", variables: ["R", "i", "P"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 18, code: "}", explanation: "End of boundary update check.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 19, code: "if (P[i] > maxLen) {", explanation: "Check if the current palindrome is the longest found so far.", purpose: "Maintains the global maximum.", variables: ["P", "maxLen"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 20, code: "maxLen = P[i];", explanation: "Update the maximum length.", purpose: "Records new max length.", variables: ["maxLen", "P"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 21, code: "centerIndex = i;", explanation: "Update the index where the maximum palindrome occurs.", purpose: "Records new max center.", variables: ["centerIndex", "i"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 22, code: "}", explanation: "End of global maximum check.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 23, code: "}", explanation: "End of main character loop.", purpose: "Closes loop.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 24, code: "return s.substr((centerIndex - maxLen) / 2, maxLen);", explanation: "Extract the longest palindromic substring from the original string using the calculated center and length.", purpose: "Returns the final result.", variables: ["s", "centerIndex", "maxLen"], memoryEffect: "Allocates result string", timeComplexity: "O(maxLen)" },
      { line: 25, code: "}", explanation: "End of function.", purpose: "Closes function block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/strings/manacher"
};
