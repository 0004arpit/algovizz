import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const rabinKarpData: AlgorithmModuleData = {
  id: "rabin-karp",
  title: "Rabin-Karp Algorithm",
  category: "Strings",
  complexities: {
    time: "O(N + M) average, O(N*M) worst",
    space: "O(1)"
  },
  overview: {
    whatIsIt: "Rabin-Karp is a string matching algorithm that uses hashing to find any one of a set of pattern strings in a text.",
    whyUseful: "Instead of checking every character directly, it computes a hash value for the pattern and checks it against the hash value of every substring of the text in O(1) rolling time.",
    whenToUse: "Excellent for multiple pattern search (plagiarism detection) or when searching for a pattern in very large documents.",
    realWorldApplications: [
      "Plagiarism detection (matching multiple substrings simultaneously)",
      "Finding multiple patterns in a stream of text",
      "Bioinformatics sequence matching"
    ],
    advantages: [
      "Can easily be extended to search for multiple patterns at once.",
      "Constant time O(1) rolling hash update."
    ],
    limitations: [
      "Worst-case time complexity is O(N*M) due to hash collisions (Spurious hits).",
      "Requires careful choice of prime modulo and base to avoid collisions."
    ],
    example: {
      input: "Text: 'GEEKS FOR GEEKS', Pattern: 'GEEK'",
      output: "Match at 0 and 10",
      explanation: "The hash of 'GEEK' matches the hash of 'GEEK' at index 0 and 10. A direct comparison confirms the match."
    }
  },
  theory: {
    concept: "The core of Rabin-Karp is the Rolling Hash function. It treats the pattern and substrings as numbers in a base-d numeral system and computes their modulo. The hash for a shifting window can be updated in O(1).",
    mathematicalExplanation: "Hash(T[i+1...i+M]) = (d * (Hash(T[i...i+M-1]) - T[i] * h) + T[i+M]) % q, where h = d^(M-1) % q.",
    cumulativeSums: "",
    visualDiagramData: "Hash('ABC') = 65*256^2 + 66*256^1 + 67*256^0\nSlide window: Hash('BCD') computed from Hash('ABC') in O(1).",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Compute the hash for the pattern and the first window of text.",
      formula: "pHash, tHash",
      calculation: "pHash = Hash(P), tHash = Hash(T[0..M-1])",
      stateChange: "Hashes initialized."
    },
    {
      stepNumber: 2,
      description: "Compare hashes.",
      formula: "if pHash == tHash",
      calculation: "Compare characters 1-by-1 to handle collisions.",
      stateChange: "Match found if characters are identical."
    },
    {
      stepNumber: 3,
      description: "Slide the window and update tHash.",
      formula: "tHash = (d*(tHash - T[i]*h) + T[i+M]) % q",
      calculation: "O(1) arithmetic update",
      stateChange: "Window shifts right."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
void search(char pat[], char txt[], int q) {
    int M = strlen(pat);
    int N = strlen(txt);
    int i, j, p = 0, t = 0, h = 1, d = 256;
    for (i = 0; i < M - 1; i++) h = (h * d) % q;
    for (i = 0; i < M; i++) {
        p = (d * p + pat[i]) % q;
        t = (d * t + txt[i]) % q;
    }
    for (i = 0; i <= N - M; i++) {
        if (p == t) {
            for (j = 0; j < M; j++) {
                if (txt[i + j] != pat[j]) break;
            }
            if (j == M) cout << "Pattern found at " << i;
        }
        if (i < N - M) {
            t = (d * (t - txt[i] * h) + txt[i + M]) % q;
            if (t < 0) t = (t + q);
        }
    }
}
`,
    lines: [
      { line: 1, code: "void search(char pat[], char txt[], int q) {", explanation: "Function to search for a pattern in text using Rabin-Karp hashing.", purpose: "Initializes the searching process.", variables: ["pat", "txt", "q"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "int M = strlen(pat);", explanation: "Length of the pattern.", purpose: "Used as the window size.", variables: ["M"], memoryEffect: "Allocates integer", timeComplexity: "O(M)" },
      { line: 3, code: "int N = strlen(txt);", explanation: "Length of the text.", purpose: "Used for loop boundaries.", variables: ["N"], memoryEffect: "Allocates integer", timeComplexity: "O(N)" },
      { line: 4, code: "int i, j, p = 0, t = 0, h = 1, d = 256;", explanation: "Initialize variables for loop counters, hashes (p, t), multiplier (h), and alphabet size (d).", purpose: "Sets up initial states.", variables: ["i", "j", "p", "t", "h", "d"], memoryEffect: "Allocates integers", timeComplexity: "O(1)" },
      { line: 5, code: "for (i = 0; i < M - 1; i++) h = (h * d) % q;", explanation: "Calculate the multiplier 'h' for the leading digit.", purpose: "Used to remove the leading character in O(1).", variables: ["h", "i"], memoryEffect: "None", timeComplexity: "O(M)" },
      { line: 6, code: "for (i = 0; i < M; i++) {", explanation: "Loop to calculate initial hash values for pattern and the first window of text.", purpose: "Initializes the rolling hashes.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(M)" },
      { line: 7, code: "p = (d * p + pat[i]) % q;", explanation: "Compute pattern hash.", purpose: "Build polynomial hash for the pattern.", variables: ["p", "pat"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 8, code: "t = (d * t + txt[i]) % q;", explanation: "Compute text window hash.", purpose: "Build initial polynomial hash for the text.", variables: ["t", "txt"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 9, code: "}", explanation: "End of initial hash loop.", purpose: "Finishes initialization.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 10, code: "for (i = 0; i <= N - M; i++) {", explanation: "Slide the pattern over text one by one.", purpose: "Check all possible windows of size M in the text.", variables: ["i"], memoryEffect: "None", timeComplexity: "O(N-M) iterations" },
      { line: 11, code: "if (p == t) {", explanation: "If hash values of current window of text and pattern match.", purpose: "Detect a potential match.", variables: ["p", "t"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 12, code: "for (j = 0; j < M; j++) {", explanation: "Naively compare characters to confirm the match.", purpose: "Handle hash collisions (spurious hits).", variables: ["j"], memoryEffect: "None", timeComplexity: "O(M) worst case" },
      { line: 13, code: "if (txt[i + j] != pat[j]) break;", explanation: "Break the loop if characters don't match.", purpose: "Stop comparing early.", variables: ["txt", "pat"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "}", explanation: "End of naive match loop.", purpose: "Finishes comparison.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 15, code: "if (j == M) cout << \"Pattern found at \" << i;", explanation: "If all characters matched, report success.", purpose: "Output the index of the valid match.", variables: ["j", "M", "i"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 16, code: "}", explanation: "End of match check.", purpose: "Closes the block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 17, code: "if (i < N - M) {", explanation: "Check if there are still characters left in the text to slide the window.", purpose: "Prevent out-of-bounds array access.", variables: ["i", "N", "M"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 18, code: "t = (d * (t - txt[i] * h) + txt[i + M]) % q;", explanation: "Rolling hash update formula.", purpose: "Subtracts leading digit, multiplies by base, adds trailing digit in O(1) time.", variables: ["t", "txt", "i"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 19, code: "if (t < 0) t = (t + q);", explanation: "Ensure the hash value is positive.", purpose: "Correct negative modulo results.", variables: ["t"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 20, code: "}", explanation: "End of rolling hash update.", purpose: "Closes the block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 21, code: "}", explanation: "End of sliding window loop.", purpose: "Finishes execution.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/strings/rabin-karp"
};
