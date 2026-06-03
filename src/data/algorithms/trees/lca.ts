import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

export const lcaData: AlgorithmModuleData = {
  id: "lca",
  title: "Lowest Common Ancestor",
  category: "Trees",
  visualizerPath: "/trees/lca",
  
  overview: {
    whatIsIt: "The Lowest Common Ancestor (LCA) of two nodes p and q in a tree is the lowest node that has both p and q as descendants.",
    whyUseful: "Finding it is a classic problem that tests understanding of tree traversal and recursion.",
    whenToUse: "When determining the closest shared ancestor of two nodes in hierarchical data.",
    realWorldApplications: [
      "Computing distance between two nodes in a tree",
      "Finding common managers in organizational hierarchies",
      "Git merge base calculation",
      "Routing in networks"
    ],
    advantages: ["Elegant recursive solution", "Runs in linear time"],
    limitations: ["Requires O(h) space for recursion stack", "Assumes nodes are present in the tree"],
    example: {
      input: "Tree, p=2, q=3",
      output: "LCA is node 1",
      explanation: "1 is the parent of both 2 and 3."
    }
  },
  
  theory: {
    concept: "We traverse the tree recursively. If the current node is either p or q, we return the current node. Then we look at the left and right subtrees. If both return a non-null node, it means p and q are in different subtrees, so the current node is the LCA. If only one returns a non-null node, both p and q are in that subtree, so we pass that non-null result up.",
    mathematicalExplanation: "Time Complexity: O(n) where n is the number of nodes in the tree. Space Complexity: O(h) where h is the height of the tree for the recursion stack.",
    cumulativeSums: "",
    visualDiagramData: "",
    rangeQueryExplanation: ""
  },
  
  dryRun: [
    { stepNumber: 1, description: "Start DFS at the root node.", formula: "", calculation: "", stateChange: "Current node is highlighted." },
    { stepNumber: 2, description: "Check if current node matches p or q.", formula: "", calculation: "", stateChange: "Node flashes or changes color if there is a match." },
    { stepNumber: 3, description: "Recursively search the left subtree.", formula: "", calculation: "", stateChange: "Traversal proceeds down the left branch." },
    { stepNumber: 4, description: "Recursively search the right subtree.", formula: "", calculation: "", stateChange: "Traversal proceeds down the right branch." },
    { stepNumber: 5, description: "Evaluate results from left and right children.", formula: "", calculation: "", stateChange: "If both are non-null, this is the LCA. Otherwise, pass the non-null result upwards." }
  ],
  
  codeExplanation: {
    language: "cpp",
    code: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (root == nullptr || root == p || root == q) {
        return root;
    }
    
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    
    if (left != nullptr && right != nullptr) {
        return root;
    }
    
    return left != nullptr ? left : right;
}`,
    lines: [
      { line: 1, code: "TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {", explanation: "Function takes the root and the two target nodes, p and q.", purpose: "", variables: [], memoryEffect: "" },
      { line: 2, code: "if (root == nullptr || root == p || root == q) {", explanation: "Base case: if root is null, or matches p or q, we return root immediately. A node can be its own ancestor.", purpose: "", variables: [], memoryEffect: "" },
      { line: 6, code: "TreeNode* left = lowestCommonAncestor(root->left, p, q);", explanation: "Recursively search for p and q in the left subtree.", purpose: "", variables: [], memoryEffect: "" },
      { line: 7, code: "TreeNode* right = lowestCommonAncestor(root->right, p, q);", explanation: "Recursively search for p and q in the right subtree.", purpose: "", variables: [], memoryEffect: "" },
      { line: 9, code: "if (left != nullptr && right != nullptr) {", explanation: "If both left and right recursive calls return non-null, it means p and q are on opposite sides of the current node.", purpose: "", variables: [], memoryEffect: "" },
      { line: 10, code: "return root;", explanation: "Thus, the current node is their lowest common ancestor.", purpose: "", variables: [], memoryEffect: "" },
      { line: 13, code: "return left != nullptr ? left : right;", explanation: "Otherwise, one subtree contains both nodes (or neither). We return the non-null result.", purpose: "", variables: [], memoryEffect: "" }
    ]
  }
};
