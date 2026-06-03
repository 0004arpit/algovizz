import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

export const treeDFSData: AlgorithmModuleData = {
  id: "dfs",
  title: "Tree DFS",
  category: "Trees",
  visualizerPath: "/trees/dfs",
  
  overview: {
    whatIsIt: "Tree Depth-First Search (DFS) is a fundamental traversal technique used to explore all nodes of a tree by going as deep as possible before backtracking.",
    whyUseful: "It's the basis for pre-order, in-order, and post-order traversals.",
    whenToUse: "When you want to explore all possible paths or when working with tree structures.",
    realWorldApplications: [
      "Path finding algorithms",
      "Topological sorting",
      "Solving puzzles with only one solution",
      "Network analysis"
    ],
    advantages: ["Simple to implement", "Uses less memory than BFS for deep trees"],
    limitations: ["Can get stuck in infinite loops in graphs without visited arrays", "Not optimal for finding shortest path"],
    example: {
      input: "Tree with root 1, left 2, right 3",
      output: "Pre-order: 1, 2, 3",
      explanation: "Visit root, then left subtree, then right subtree."
    }
  },
  
  theory: {
    concept: "In a DFS traversal, we start at the root node and explore as far as possible along each branch before backtracking. For binary trees, we can process the node before its children (Pre-order), between its children (In-order), or after its children (Post-order).",
    mathematicalExplanation: "Time Complexity: O(V + E) where V is the number of vertices and E is the number of edges. Space Complexity: O(h) where h is the maximum depth of the tree.",
    cumulativeSums: "",
    visualDiagramData: "",
    rangeQueryExplanation: ""
  },
  
  dryRun: [
    { stepNumber: 1, description: "Start at the root node.", formula: "", calculation: "", stateChange: "Root node is marked as current (blue)." },
    { stepNumber: 2, description: "Process the current node (Pre-order).", formula: "", calculation: "", stateChange: "Node value is added to the pre-order list." },
    { stepNumber: 3, description: "Recursively traverse the left subtree.", formula: "", calculation: "", stateChange: "Current node moves to the left child." },
    { stepNumber: 4, description: "If no left child, backtrack to the parent.", formula: "", calculation: "", stateChange: "Current node moves back up the tree." },
    { stepNumber: 5, description: "Process the node again (In-order).", formula: "", calculation: "", stateChange: "Node value is added to the in-order list." },
    { stepNumber: 6, description: "Recursively traverse the right subtree.", formula: "", calculation: "", stateChange: "Current node moves to the right child." },
    { stepNumber: 7, description: "If no right child, backtrack to the parent.", formula: "", calculation: "", stateChange: "Current node moves back up." },
    { stepNumber: 8, description: "Process the node a final time (Post-order).", formula: "", calculation: "", stateChange: "Node value is added to the post-order list." }
  ],
  
  codeExplanation: {
    language: "cpp",
    code: `void dfs(TreeNode* node) {
    if (node == nullptr) return;
    
    // Pre-order: process node before children
    preorder.push_back(node->val);
    
    // Traverse left
    dfs(node->left);
    
    // In-order: process node between children
    inorder.push_back(node->val);
    
    // Traverse right
    dfs(node->right);
    
    // Post-order: process node after children
    postorder.push_back(node->val);
}`,
    lines: [
      { line: 1, code: "void dfs(TreeNode* node) {", explanation: "Define a recursive function `dfs` that takes a pointer to a `TreeNode`.", purpose: "", variables: [], memoryEffect: "" },
      { line: 2, code: "if (node == nullptr) return;", explanation: "Base case: if the current node is null, we've reached a leaf's child, so return.", purpose: "", variables: [], memoryEffect: "" },
      { line: 5, code: "preorder.push_back(node->val);", explanation: "Pre-order processing: Add the node's value to the `preorder` list before visiting any children.", purpose: "", variables: [], memoryEffect: "" },
      { line: 8, code: "dfs(node->left);", explanation: "Recursively call `dfs` on the left child.", purpose: "", variables: [], memoryEffect: "" },
      { line: 11, code: "inorder.push_back(node->val);", explanation: "In-order processing: Add the node's value to the `inorder` list after visiting the left child but before the right.", purpose: "", variables: [], memoryEffect: "" },
      { line: 14, code: "dfs(node->right);", explanation: "Recursively call `dfs` on the right child.", purpose: "", variables: [], memoryEffect: "" },
      { line: 17, code: "postorder.push_back(node->val);", explanation: "Post-order processing: Add the node's value to the `postorder` list after visiting both children.", purpose: "", variables: [], memoryEffect: "" }
    ]
  }
};
