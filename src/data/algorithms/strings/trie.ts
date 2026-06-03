import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const trieData: AlgorithmModuleData = {
  id: "trie",
  title: "Trie (Prefix Tree)",
  category: "Strings",
  complexities: {
    time: "O(L) per word",
    space: "O(N * L * Alphabet Size)"
  },
  overview: {
    whatIsIt: "A Trie (Prefix Tree) is an N-ary tree data structure used for storing a dynamic set or associative array where the keys are usually strings.",
    whyUseful: "It allows for extremely fast (O(L), where L is word length) insertions, searches, and prefix queries, independent of the number of words currently in the dictionary.",
    whenToUse: "Use Tries when you need to store dictionaries, implement autocomplete, or do longest-prefix matching.",
    realWorldApplications: [
      "Autocomplete and spell-checkers",
      "IP routing (Longest prefix match)",
      "Solving Boggle or Wordament algorithms"
    ],
    advantages: [
      "Search time is O(L) instead of O(N*L) for searching through a list of strings.",
      "Predictable and consistent performance.",
      "Naturally sorts strings lexicographically."
    ],
    limitations: [
      "Can consume a lot of memory because of the pointers/arrays at each node.",
      "Cache performance can be worse than Hash Tables."
    ],
    example: {
      input: "Insert 'cat', 'car', 'dog'",
      output: "Tree structure with shared prefixes.",
      explanation: "'cat' and 'car' share the nodes 'c' and 'a'. 'dog' forms a completely separate branch."
    }
  },
  theory: {
    concept: "Unlike binary search trees, nodes in a trie do not store the key associated with that node; instead, its position in the tree defines the key with which it is associated. All the descendants of a node have a common prefix of the string associated with that node.",
    mathematicalExplanation: "Nodes represent characters. A path from the root to a node represents a prefix. An `isEndOfWord` boolean indicates if a path forms a valid word.",
    cumulativeSums: "",
    visualDiagramData: "   (root)\n   /   \\\n 'c'   'd'\n  |     |\n 'a'   'o'\n / \\    |\n'r''t' 'g'",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Start at the root node for inserting 'cat'.",
      formula: "Current = Root",
      calculation: "",
      stateChange: "Pointer initialized at root."
    },
    {
      stepNumber: 2,
      description: "Traverse or create nodes for 'c', then 'a', then 't'.",
      formula: "if (!Current.children['c']) createNode()",
      calculation: "Create 'c', 'a', 't' sequentially.",
      stateChange: "Nodes are added to the tree."
    },
    {
      stepNumber: 3,
      description: "Mark the last node as the end of a word.",
      formula: "Current.isEndOfWord = true",
      calculation: "Node 't' marked",
      stateChange: "'cat' is now recognizable as a complete word."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
struct TrieNode {
    TrieNode* children[26];
    bool isEndOfWord;
    TrieNode() {
        isEndOfWord = false;
        for (int i = 0; i < 26; i++) children[i] = nullptr;
    }
};

void insert(TrieNode* root, string key) {
    TrieNode* curr = root;
    for (char c : key) {
        int index = c - 'a';
        if (!curr->children[index])
            curr->children[index] = new TrieNode();
        curr = curr->children[index];
    }
    curr->isEndOfWord = true;
}
`,
    lines: [
      { line: 1, code: "struct TrieNode {", explanation: "Define the structure for a node in the Trie.", purpose: "Creates the basic building block of the tree.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "TrieNode* children[26];", explanation: "Array of pointers for each lowercase English letter.", purpose: "Enables O(1) character lookup at each level.", variables: ["children"], memoryEffect: "Allocates 26 pointers per node", timeComplexity: "O(1)" },
      { line: 3, code: "bool isEndOfWord;", explanation: "Boolean flag to mark the end of a valid word.", purpose: "Distinguishes between a prefix and a complete word.", variables: ["isEndOfWord"], memoryEffect: "Allocates boolean", timeComplexity: "O(1)" },
      { line: 4, code: "TrieNode() {", explanation: "Constructor for the TrieNode.", purpose: "Initializes node state safely.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 5, code: "isEndOfWord = false;", explanation: "Initially, a node does not represent the end of a word.", purpose: "Default state initialization.", variables: ["isEndOfWord"], memoryEffect: "Updates variable", timeComplexity: "O(1)" },
      { line: 6, code: "for (int i = 0; i < 26; i++) children[i] = nullptr;", explanation: "Initialize all child pointers to null.", purpose: "Prevents accessing garbage memory values.", variables: ["children", "i"], memoryEffect: "Updates array", timeComplexity: "O(1)" },
      { line: 7, code: "}", explanation: "End of constructor.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 8, code: "};", explanation: "End of struct.", purpose: "Closes struct definition.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 10, code: "void insert(TrieNode* root, string key) {", explanation: "Function to insert a string into the Trie.", purpose: "Populates the Trie with words.", variables: ["root", "key"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 11, code: "TrieNode* curr = root;", explanation: "Start traversal from the root node.", purpose: "Initializes pointer for tree traversal.", variables: ["curr"], memoryEffect: "Allocates pointer", timeComplexity: "O(1)" },
      { line: 12, code: "for (char c : key) {", explanation: "Iterate through each character of the key.", purpose: "Processes the string character by character.", variables: ["c"], memoryEffect: "None", timeComplexity: "O(L) iterations (L = key length)" },
      { line: 13, code: "int index = c - 'a';", explanation: "Calculate the integer index (0-25) for the character.", purpose: "Maps characters to array indices.", variables: ["index", "c"], memoryEffect: "Allocates integer", timeComplexity: "O(1)" },
      { line: 14, code: "if (!curr->children[index])", explanation: "Check if the path for the character already exists.", purpose: "Shares prefixes to save space when inserting overlapping words.", variables: ["curr", "index"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 15, code: "curr->children[index] = new TrieNode();", explanation: "If the path doesn't exist, create a new node.", purpose: "Extends the Trie for a new character.", variables: ["curr", "children", "index"], memoryEffect: "Allocates new TrieNode (O(1) space)", timeComplexity: "O(1)" },
      { line: 16, code: "curr = curr->children[index];", explanation: "Move the pointer to the child node.", purpose: "Traverses one level deeper into the Trie.", variables: ["curr", "index"], memoryEffect: "Updates pointer", timeComplexity: "O(1)" },
      { line: 17, code: "}", explanation: "End of character loop.", purpose: "Finishes processing the string.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 18, code: "curr->isEndOfWord = true;", explanation: "Mark the final node as the end of the inserted word.", purpose: "Completes the insertion process and registers the word.", variables: ["curr", "isEndOfWord"], memoryEffect: "Updates boolean", timeComplexity: "O(1)" },
      { line: 19, code: "}", explanation: "End of function.", purpose: "Closes function block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/strings/trie"
};
