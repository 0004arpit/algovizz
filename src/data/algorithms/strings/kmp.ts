import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const kmpData: AlgorithmModuleData = {
  id: "kmp",
  title: "KMP (Knuth-Morris-Pratt)",
  category: "Strings",
  complexities: {
    time: "O(N + M)",
    space: "O(M)"
  },
  overview: {
    whatIsIt: "The Knuth-Morris-Pratt (KMP) algorithm is a linear-time string matching algorithm that finds all occurrences of a pattern within a given text.",
    whyUseful: "It avoids the redundant comparisons of the naive O(N*M) approach by precomputing a Longest Prefix Suffix (LPS) array for the pattern.",
    whenToUse: "Use KMP when searching for a small pattern inside a very large text, especially when the text contains many repetitive overlapping sequences.",
    realWorldApplications: [
      "Text editors (Ctrl+F search)",
      "DNA sequence pattern matching",
      "Network intrusion detection systems (matching signatures)"
    ],
    advantages: [
      "Guarantees O(N + M) worst-case time complexity.",
      "Requires only O(M) auxiliary space for the LPS array.",
      "Never moves the text pointer backward."
    ],
    limitations: [
      "Can be slower in practice than Boyer-Moore for large alphabets (e.g., plain English text).",
      "Slightly complex to understand and implement compared to naive matching."
    ],
    example: {
      input: "Text: 'ABABDABACDABABCABAB', Pattern: 'ABABCABAB'",
      output: "Match found at index 10",
      explanation: "KMP builds an LPS array for the pattern to skip comparisons and efficiently locate the exact match at index 10."
    }
  },
  theory: {
    concept: "KMP uses a preprocessing array called LPS (Longest Prefix which is also Suffix). When a mismatch occurs, the LPS array tells us exactly how far to backtrack the pattern pointer without ever backtracking the text pointer.",
    mathematicalExplanation: "Let LPS[i] be the length of the longest proper prefix of pattern P[0..i] which is also a suffix of P[0..i]. If a mismatch occurs at P[j], the next comparison is made with P[LPS[j-1]].",
    cumulativeSums: "",
    visualDiagramData: "Pattern: A B A B C\nLPS:     0 0 1 2 0",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Precompute the LPS array for the pattern.",
      formula: "LPS[i] = len",
      calculation: "Pattern 'ABA' -> LPS = [0, 0, 1]",
      stateChange: "LPS array is populated."
    },
    {
      stepNumber: 2,
      description: "Start comparing pattern with text from left to right.",
      formula: "if T[i] == P[j] then i++, j++",
      calculation: "Match 'A' and 'A'",
      stateChange: "Both pointers advance."
    },
    {
      stepNumber: 3,
      description: "On mismatch, use LPS to shift the pattern.",
      formula: "j = LPS[j-1]",
      calculation: "Mismatch at j=2, jump j to LPS[1] = 0",
      stateChange: "j pointer moves back, i stays."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
void computeLPSArray(string pat, int M, int* lps) {
    int len = 0;
    lps[0] = 0;
    int i = 1;
    while (i < M) {
        if (pat[i] == pat[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
}
`,
    lines: [
      { line: 1, code: "void computeLPSArray(string pat, int M, int* lps) {", explanation: "Function to compute the Longest Prefix Suffix (LPS) array for the given pattern.", purpose: "Preprocesses the pattern to determine failure fallback positions.", variables: ["pat", "M", "lps"], memoryEffect: "Accesses array memory", timeComplexity: "O(1)" },
      { line: 2, code: "int len = 0;", explanation: "Length of the previous longest prefix suffix.", purpose: "Tracks the length of the current matching prefix.", variables: ["len"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 3, code: "lps[0] = 0;", explanation: "LPS of the first character is always 0 since proper prefix cannot be the whole string.", purpose: "Base case initialization.", variables: ["lps"], memoryEffect: "Modifies array", timeComplexity: "O(1)" },
      { line: 4, code: "int i = 1;", explanation: "Start iterating the pattern from the second character.", purpose: "Iterator initialization.", variables: ["i"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 5, code: "while (i < M) {", explanation: "Loop until the end of the pattern is reached.", purpose: "Traverse each character in the pattern to compute its LPS.", variables: ["i", "M"], memoryEffect: "None", timeComplexity: "O(M) total loop executions" },
      { line: 6, code: "if (pat[i] == pat[len]) {", explanation: "Check if the current character matches the character after the longest prefix.", purpose: "Determine if the matching prefix can be extended.", variables: ["pat", "i", "len"], memoryEffect: "Reads array elements", timeComplexity: "O(1)" },
      { line: 7, code: "len++;", explanation: "Increment the prefix length since a match was found.", purpose: "Extend the prefix length.", variables: ["len"], memoryEffect: "Updates integer", timeComplexity: "O(1)" },
      { line: 8, code: "lps[i] = len;", explanation: "Store the extended prefix length at the current index in the LPS array.", purpose: "Record the failure function value.", variables: ["lps", "i", "len"], memoryEffect: "Writes to array", timeComplexity: "O(1)" },
      { line: 9, code: "i++;", explanation: "Move to the next character in the pattern.", purpose: "Advance the loop iterator.", variables: ["i"], memoryEffect: "Updates integer", timeComplexity: "O(1)" },
      { line: 10, code: "} else {", explanation: "If there is a mismatch.", purpose: "Handle the failure to extend the prefix.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 11, code: "if (len != 0) {", explanation: "If the current prefix length is greater than 0.", purpose: "Check if we can fallback to a shorter valid prefix.", variables: ["len"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 12, code: "len = lps[len - 1];", explanation: "Fallback the prefix length to the previous valid LPS value.", purpose: "Avoid redundant comparisons by jumping to the last known valid state.", variables: ["len", "lps"], memoryEffect: "Reads array element", timeComplexity: "O(1)" },
      { line: 13, code: "} else {", explanation: "If the prefix length is 0 and there's a mismatch.", purpose: "Handle the case where no prefix matches at all.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "lps[i] = 0;", explanation: "Set the LPS value for the current index to 0.", purpose: "Record that no proper prefix suffix exists for this position.", variables: ["lps", "i"], memoryEffect: "Writes to array", timeComplexity: "O(1)" },
      { line: 15, code: "i++;", explanation: "Advance to the next character.", purpose: "Continue scanning the pattern.", variables: ["i"], memoryEffect: "Updates integer", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/strings/kmp"
};
