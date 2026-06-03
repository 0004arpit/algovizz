import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const huffmanData: AlgorithmModuleData = {
  id: "huffman",
  title: "Huffman Coding",
  category: "Strings",
  complexities: {
    time: "O(N log N)",
    space: "O(N)"
  },
  overview: {
    whatIsIt: "Huffman Coding is a lossless data compression algorithm. It assigns variable-length codes to input characters, with shorter codes assigned to more frequent characters.",
    whyUseful: "It achieves optimal prefix coding (meaning no code is a prefix of another), which guarantees the compressed data can be decoded unambiguously without separators.",
    whenToUse: "Use Huffman coding when you want to compress text data (like zip files, jpeg compression metadata, or gzip files) based on frequency analysis.",
    realWorldApplications: [
      "ZIP and GZIP file compression",
      "JPEG image compression (for AC/DC coefficients)",
      "MP3 audio compression"
    ],
    advantages: [
      "Provides optimal prefix-free codes.",
      "Lossless compression (original data can be perfectly reconstructed).",
      "Fast encoding and decoding phases."
    ],
    limitations: [
      "Requires two passes: one to count frequencies, one to compress (unless adaptive Huffman is used).",
      "Must transmit the Huffman Tree along with the compressed data, adding overhead for very short strings."
    ],
    example: {
      input: "A_DEAD_DAD_CEDED_A_BAD_BABE_A_BEADED_ABACA_BED",
      output: "Frequencies: D:10, A:11, ... 'A' gets code '11', 'D' gets '10'",
      explanation: "More frequent letters like A and D get shorter binary codes, while less frequent letters get longer ones, reducing the total bits used."
    }
  },
  theory: {
    concept: "We calculate the frequency of each character and build a Priority Queue of nodes. We repeatedly extract the two nodes with the lowest frequencies, and merge them into a new parent node. We do this until one node (the root) remains, forming the Huffman Tree.",
    mathematicalExplanation: "Left edges represent '0', right edges represent '1'. A character's code is the path from root to its leaf. The expected length sum(freq * len) is minimized.",
    cumulativeSums: "",
    visualDiagramData: "   (Root 10)\n   0/    \\1\n (A:4)   (Node 6)\n         0/    \\1\n       (B:2)  (C:4)",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Count character frequencies.",
      formula: "freq[c]++",
      calculation: "A=5, B=2, R=2",
      stateChange: "Frequency map is built."
    },
    {
      stepNumber: 2,
      description: "Insert all characters into a min priority queue.",
      formula: "PQ.push(Node(c, freq))",
      calculation: "PQ = [(B,2), (R,2), (A,5)]",
      stateChange: "Min-Heap is ready."
    },
    {
      stepNumber: 3,
      description: "Merge two lowest frequency nodes until 1 node remains.",
      formula: "Merge(PQ.pop(), PQ.pop())",
      calculation: "Merge B(2) and R(2) into Node(4)",
      stateChange: "Tree structure is grown bottom-up."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
struct Node {
    char ch; int freq;
    Node *left, *right;
    Node(char c, int f) : ch(c), freq(f), left(NULL), right(NULL) {}
};

struct comp {
    bool operator()(Node* l, Node* r) {
        return l->freq > r->freq;
    }
};

void buildHuffmanTree(string text) {
    unordered_map<char, int> freq;
    for (char ch : text) freq[ch]++;
    
    priority_queue<Node*, vector<Node*>, comp> pq;
    for (auto pair : freq) pq.push(new Node(pair.first, pair.second));
    
    while (pq.size() != 1) {
        Node* left = pq.top(); pq.pop();
        Node* right = pq.top(); pq.pop();
        
        Node* top = new Node('$', left->freq + right->freq);
        top->left = left;
        top->right = right;
        pq.push(top);
    }
    // pq.top() is the root
}
`,
    lines: [
      { line: 1, code: "struct Node {", explanation: "Define a tree node structure.", purpose: "Used to build the Huffman Tree.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 2, code: "char ch; int freq;", explanation: "Store the character and its frequency.", purpose: "Holds data for the leaf and internal nodes.", variables: ["ch", "freq"], memoryEffect: "Allocates data", timeComplexity: "O(1)" },
      { line: 3, code: "Node *left, *right;", explanation: "Pointers to left and right children.", purpose: "Creates the binary tree structure.", variables: ["left", "right"], memoryEffect: "Allocates pointers", timeComplexity: "O(1)" },
      { line: 4, code: "Node(char c, int f) : ch(c), freq(f), left(NULL), right(NULL) {}", explanation: "Constructor to initialize a node.", purpose: "Sets up a node safely.", variables: ["c", "f"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 5, code: "};", explanation: "End of Node struct.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 7, code: "struct comp {", explanation: "Define a custom comparator for the priority queue.", purpose: "Ensures the priority queue acts as a min-heap.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 8, code: "bool operator()(Node* l, Node* r) {", explanation: "Overload the function call operator.", purpose: "Compares two nodes.", variables: ["l", "r"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 9, code: "return l->freq > r->freq;", explanation: "Return true if left frequency is greater than right.", purpose: "Places the smallest frequency at the top.", variables: ["l", "r"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 10, code: "}", explanation: "End of comparator function.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 11, code: "};", explanation: "End of comp struct.", purpose: "Closes block.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 13, code: "void buildHuffmanTree(string text) {", explanation: "Function to build the Huffman Tree from text.", purpose: "Main execution block.", variables: ["text"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 14, code: "unordered_map<char, int> freq;", explanation: "Create a hash map to count character frequencies.", purpose: "Stores character counts.", variables: ["freq"], memoryEffect: "Allocates hash map", timeComplexity: "O(1)" },
      { line: 15, code: "for (char ch : text) freq[ch]++;", explanation: "Count the frequency of each character in the text.", purpose: "Populates the frequency map.", variables: ["ch", "freq", "text"], memoryEffect: "Updates hash map", timeComplexity: "O(N)" },
      { line: 17, code: "priority_queue<Node*, vector<Node*>, comp> pq;", explanation: "Initialize a min-heap using the custom comparator.", purpose: "Allows extracting the two lowest frequency nodes in O(log N) time.", variables: ["pq"], memoryEffect: "Allocates O(N) heap space", timeComplexity: "O(1)" },
      { line: 18, code: "for (auto pair : freq) pq.push(new Node(pair.first, pair.second));", explanation: "Push all unique characters as leaf nodes into the priority queue.", purpose: "Populates the min-heap.", variables: ["pair", "freq", "pq"], memoryEffect: "Allocates Node objects", timeComplexity: "O(K log K) where K is unique chars" },
      { line: 20, code: "while (pq.size() != 1) {", explanation: "Loop until only one node remains in the queue.", purpose: "Builds the tree bottom-up.", variables: ["pq"], memoryEffect: "None", timeComplexity: "O(K) iterations" },
      { line: 21, code: "Node* left = pq.top(); pq.pop();", explanation: "Extract the node with the lowest frequency.", purpose: "Gets the left child.", variables: ["left", "pq"], memoryEffect: "None", timeComplexity: "O(log K)" },
      { line: 22, code: "Node* right = pq.top(); pq.pop();", explanation: "Extract the node with the second lowest frequency.", purpose: "Gets the right child.", variables: ["right", "pq"], memoryEffect: "None", timeComplexity: "O(log K)" },
      { line: 24, code: "Node* top = new Node('$', left->freq + right->freq);", explanation: "Create an internal node linking the two lowest nodes.", purpose: "Combines the two lowest frequencies.", variables: ["top", "left", "right"], memoryEffect: "Allocates new Node", timeComplexity: "O(1)" },
      { line: 25, code: "top->left = left;", explanation: "Set the left child.", purpose: "Builds the tree edge.", variables: ["top", "left"], memoryEffect: "Updates pointer", timeComplexity: "O(1)" },
      { line: 26, code: "top->right = right;", explanation: "Set the right child.", purpose: "Builds the tree edge.", variables: ["top", "right"], memoryEffect: "Updates pointer", timeComplexity: "O(1)" },
      { line: 27, code: "pq.push(top);", explanation: "Push the combined internal node back into the priority queue.", purpose: "Prepares for the next merge.", variables: ["pq", "top"], memoryEffect: "None", timeComplexity: "O(log K)" },
      { line: 28, code: "}", explanation: "End of tree building loop.", purpose: "Closes loop.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 30, code: "}", explanation: "End of function.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/strings/huffman"
};
