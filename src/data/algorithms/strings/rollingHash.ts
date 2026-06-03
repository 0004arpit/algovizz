import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const rollingHashData: AlgorithmModuleData = {
  id: "rolling-hash",
  title: "Rolling Hash",
  category: "Strings",
  complexities: {
    time: "O(1) updates",
    space: "O(1)"
  },
  overview: {
    whatIsIt: "A Rolling Hash is a hash function where the input is hashed in a window that moves through the data. It allows calculating the hash of a shifted window in O(1) time.",
    whyUseful: "It prevents recalculating the hash from scratch for every substring, saving O(M) time per shift where M is the window size.",
    whenToUse: "Use a rolling hash for substring search (like Rabin-Karp), finding duplicate substrings, and matching DNA sequences.",
    realWorldApplications: [
      "Rsync (network synchronization algorithm uses rolling hashes to find identical blocks)",
      "Plagiarism detection",
      "Data deduplication"
    ],
    advantages: [
      "O(1) updates when moving a sliding window.",
      "Maps large variable length strings into fixed size integers."
    ],
    limitations: [
      "Prone to hash collisions.",
      "Requires picking a good prime modulus and base multiplier."
    ],
    example: {
      input: "String: 'ABCD', Window Size = 3",
      output: "Hash('BCD') = (Hash('ABC') - 'A'*base^2) * base + 'D'",
      explanation: "By keeping the previous hash, removing the old character 'A' and adding the new character 'D', the new hash is computed in constant time."
    }
  },
  theory: {
    concept: "The polynomial rolling hash evaluates a string like a number in base 'P'. For example, 'abc' = (a*P^2 + b*P^1 + c*P^0) % MOD. When shifting the window, we subtract the highest power term, multiply by P, and add the new character.",
    mathematicalExplanation: "H_new = ( H_old - c_out * P^(M-1) ) * P + c_in (modulo M)",
    cumulativeSums: "",
    visualDiagramData: "H('ABC') -> Remove 'A' -> H('BC') -> Shift -> H('BC0') -> Add 'D' -> H('BCD')",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Compute the initial hash of the first window.",
      formula: "H = c1*P^2 + c2*P^1 + c3*P^0",
      calculation: "Calculate Hash('ABC')",
      stateChange: "Initial hash is ready."
    },
    {
      stepNumber: 2,
      description: "Remove the outgoing character from the hash.",
      formula: "H = H - c_out * P^(M-1)",
      calculation: "Subtract 'A' component",
      stateChange: "Hash now represents 'BC'"
    },
    {
      stepNumber: 3,
      description: "Shift remaining characters and add incoming character.",
      formula: "H = H * P + c_in",
      calculation: "Multiply by P, add 'D'",
      stateChange: "Hash now represents 'BCD' in O(1)"
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
long long compute_hash(string const& s) {
    const int p = 31;
    const int m = 1e9 + 9;
    long long hash_value = 0;
    long long p_pow = 1;
    for (char c : s) {
        hash_value = (hash_value + (c - 'a' + 1) * p_pow) % m;
        p_pow = (p_pow * p) % m;
    }
    return hash_value;
}
`,
    lines: [
      { line: 1, code: "long long compute_hash(string const& s) {", explanation: "Function to compute the polynomial rolling hash of a given string.", purpose: "Initializes the hashing process.", variables: ["s"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "const int p = 31;", explanation: "The base for the polynomial. Typically a prime roughly equal to the alphabet size.", purpose: "Prevents frequent collisions.", variables: ["p"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 3, code: "const int m = 1e9 + 9;", explanation: "A large prime modulus to prevent integer overflow.", purpose: "Keeps hashes inside standard integer types.", variables: ["m"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 4, code: "long long hash_value = 0;", explanation: "Initialize the cumulative hash value.", purpose: "Stores the final hash result.", variables: ["hash_value"], memoryEffect: "Allocates long long", timeComplexity: "O(1)" },
      { line: 5, code: "long long p_pow = 1;", explanation: "Initialize the power multiplier for the current character's position.", purpose: "Used to scale the character's value.", variables: ["p_pow"], memoryEffect: "Allocates long long", timeComplexity: "O(1)" },
      { line: 6, code: "for (char c : s) {", explanation: "Iterate over each character in the string.", purpose: "Process string to build hash.", variables: ["c"], memoryEffect: "None", timeComplexity: "O(N) iterations" },
      { line: 7, code: "hash_value = (hash_value + (c - 'a' + 1) * p_pow) % m;", explanation: "Add the current character's numerical value multiplied by its positional power.", purpose: "Constructs the polynomial mathematically.", variables: ["hash_value", "c", "p_pow", "m"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 8, code: "p_pow = (p_pow * p) % m;", explanation: "Multiply the power by base 'p' for the next character's position.", purpose: "Prepares the multiplier for the next iteration.", variables: ["p_pow", "p", "m"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 9, code: "}", explanation: "End of iteration.", purpose: "Closes loop block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 10, code: "return hash_value;", explanation: "Return the final computed hash.", purpose: "Outputs the result.", variables: ["hash_value"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 11, code: "}", explanation: "End of function.", purpose: "Closes function block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/strings/rolling-hash"
};
