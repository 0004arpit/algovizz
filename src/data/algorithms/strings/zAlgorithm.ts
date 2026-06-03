import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const zAlgorithmData: AlgorithmModuleData = {
  id: "z-algorithm",
  title: "Z Algorithm",
  category: "Strings",
  complexities: {
    time: "O(N + M)",
    space: "O(N + M)"
  },
  overview: {
    whatIsIt: "The Z Algorithm is a string matching algorithm that finds all occurrences of a pattern in a text in linear time by using an auxiliary array called the Z-array.",
    whyUseful: "It finds exact matches without relying on rolling hashes (like Rabin-Karp) or complex failure functions (like KMP). It just requires a single concatenated string.",
    whenToUse: "Use the Z-algorithm when you want a straightforward linear-time pattern matching algorithm that computes the longest common prefix lengths.",
    realWorldApplications: [
      "Finding exact substrings in massive texts",
      "Solving competitive programming string problems",
      "DNA sequence alignments"
    ],
    advantages: [
      "Guarantees O(N + M) worst-case time complexity.",
      "Very easy to implement compared to KMP's failure function.",
      "The Z-array has other uses (like finding palindromes)."
    ],
    limitations: [
      "Requires O(N + M) space for concatenating strings and the Z-array.",
      "Not as cache-friendly as Boyer-Moore for some practical cases."
    ],
    example: {
      input: "Pattern: 'aab', Text: 'baabaa'",
      output: "Match at index 1",
      explanation: "Concatenated: 'aab$baabaa'. Z-array values for the text portion will reach 3 (length of pattern) at index 4 of the concatenated string, indicating a match."
    }
  },
  theory: {
    concept: "The Z-array stores the length of the longest substring starting from S[i] which is also a prefix of S. For pattern matching, we construct the string P + '$' + T, and find all indices i where Z[i] == length(P).",
    mathematicalExplanation: "Z[i] is the length of the longest common prefix between S[0..n-1] and S[i..n-1]. We maintain a 'Z-box' [L, R] to compute Z-values in linear time without redundant comparisons.",
    cumulativeSums: "",
    visualDiagramData: "String: a a b $ b a a b a a\nZ-arr:  0 1 0 0 0 3 1 0 2 1",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Concatenate pattern and text with a special separator.",
      formula: "S = P + '$' + T",
      calculation: "S = 'aab$baabaa'",
      stateChange: "String is ready for Z-array computation."
    },
    {
      stepNumber: 2,
      description: "Initialize the Z-box window [L, R].",
      formula: "L = 0, R = 0",
      calculation: "Starting window at 0",
      stateChange: "Window initialized."
    },
    {
      stepNumber: 3,
      description: "Expand the Z-box and compute Z-values.",
      formula: "If i > R, compute naively and update L, R",
      calculation: "Match found: Z[i] = 3",
      stateChange: "Z-array populated."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
vector<int> getZarr(string str) {
    int n = str.length();
    vector<int> Z(n);
    int L, R, k;
    L = R = 0;
    for (int i = 1; i < n; ++i) {
        if (i > R) {
            L = R = i;
            while (R < n && str[R - L] == str[R])
                R++;
            Z[i] = R - L;
            R--;
        } else {
            k = i - L;
            if (Z[k] < R - i + 1)
                Z[i] = Z[k];
            else {
                L = i;
                while (R < n && str[R - L] == str[R])
                    R++;
                Z[i] = R - L;
                R--;
            }
        }
    }
    return Z;
}
`,
    lines: [
      { line: 1, code: "vector<int> getZarr(string str) {", explanation: "Function to compute the Z-array for a given string.", purpose: "Initializes the Z-algorithm processing.", variables: ["str"], memoryEffect: "Accesses string", timeComplexity: "O(1)" },
      { line: 2, code: "int n = str.length();", explanation: "Store the length of the string.", purpose: "Used for loop boundaries.", variables: ["n"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 3, code: "vector<int> Z(n);", explanation: "Create the Z-array of size n.", purpose: "Stores the longest common prefix lengths.", variables: ["Z"], memoryEffect: "Allocates O(N) array", timeComplexity: "O(N)" },
      { line: 4, code: "int L, R, k;", explanation: "Declare variables for the Z-box [L, R] and offset k.", purpose: "Tracks the current sliding window of matching prefix.", variables: ["L", "R", "k"], memoryEffect: "Allocates integers", timeComplexity: "O(1)" },
      { line: 5, code: "L = R = 0;", explanation: "Initialize the [L, R] Z-box to 0.", purpose: "No matching prefix is found yet.", variables: ["L", "R"], memoryEffect: "Sets values", timeComplexity: "O(1)" },
      { line: 6, code: "for (int i = 1; i < n; ++i) {", explanation: "Iterate through the string starting from the second character.", purpose: "Compute Z-values for each position.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(N) loop" },
      { line: 7, code: "if (i > R) {", explanation: "If current index i is outside the Z-box.", purpose: "Determine if we can use previously computed values.", variables: ["i", "R"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 8, code: "L = R = i;", explanation: "Reset the Z-box to start at i.", purpose: "Begin a new naive comparison window.", variables: ["L", "R", "i"], memoryEffect: "Updates variables", timeComplexity: "O(1)" },
      { line: 9, code: "while (R < n && str[R - L] == str[R])", explanation: "Naively compare characters starting from i with the prefix of the string.", purpose: "Finds the actual length of the match.", variables: ["R", "L", "str"], memoryEffect: "None", timeComplexity: "Amortized O(1)" },
      { line: 10, code: "R++;", explanation: "Expand the right boundary of the Z-box while characters match.", purpose: "Increases the matched length.", variables: ["R"], memoryEffect: "Updates integer", timeComplexity: "O(1)" },
      { line: 11, code: "Z[i] = R - L;", explanation: "Store the length of the match in the Z-array.", purpose: "Records the computed Z-value.", variables: ["Z", "i", "R", "L"], memoryEffect: "Writes to array", timeComplexity: "O(1)" },
      { line: 12, code: "R--;", explanation: "Adjust the right boundary to be inclusive of the match.", purpose: "Maintains the correct [L, R] window.", variables: ["R"], memoryEffect: "Updates integer", timeComplexity: "O(1)" },
      { line: 13, code: "} else {", explanation: "If current index i is inside the current Z-box [L, R].", purpose: "Utilize previously computed Z-values to skip comparisons.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "k = i - L;", explanation: "Calculate the corresponding position k in the prefix.", purpose: "Finds the mirrored index.", variables: ["k", "i", "L"], memoryEffect: "Updates integer", timeComplexity: "O(1)" },
      { line: 15, code: "if (Z[k] < R - i + 1)", explanation: "If the previously computed Z-value at k does not stretch beyond the right boundary R.", purpose: "Determines if we can just copy the value.", variables: ["Z", "k", "R", "i"], memoryEffect: "Reads array", timeComplexity: "O(1)" },
      { line: 16, code: "Z[i] = Z[k];", explanation: "Copy the value directly.", purpose: "Avoids redundant comparisons completely.", variables: ["Z", "i", "k"], memoryEffect: "Writes to array", timeComplexity: "O(1)" },
      { line: 17, code: "} else {", explanation: "If the previously computed Z-value touches or exceeds the right boundary R.", purpose: "Requires further naive comparison beyond R.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 18, code: "L = i;", explanation: "Update the left boundary to i.", purpose: "Start a new Z-box.", variables: ["L", "i"], memoryEffect: "Updates integer", timeComplexity: "O(1)" },
      { line: 19, code: "while (R < n && str[R - L] == str[R])", explanation: "Resume naive character comparisons from the right boundary R.", purpose: "Extend the match beyond R.", variables: ["R", "L", "str"], memoryEffect: "None", timeComplexity: "Amortized O(1)" },
      { line: 20, code: "R++;", explanation: "Expand the right boundary while characters match.", purpose: "Increases the matched length.", variables: ["R"], memoryEffect: "Updates integer", timeComplexity: "O(1)" },
      { line: 21, code: "Z[i] = R - L;", explanation: "Store the total matched length.", purpose: "Records the computed Z-value.", variables: ["Z", "i", "R", "L"], memoryEffect: "Writes to array", timeComplexity: "O(1)" },
      { line: 22, code: "R--;", explanation: "Adjust the right boundary to be inclusive.", purpose: "Maintains the correct [L, R] window.", variables: ["R"], memoryEffect: "Updates integer", timeComplexity: "O(1)" },
      { line: 26, code: "return Z;", explanation: "Return the computed Z-array.", purpose: "Outputs the result.", variables: ["Z"], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/strings/z-algorithm"
};
