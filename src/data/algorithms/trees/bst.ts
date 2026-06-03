import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

export const bstData: AlgorithmModuleData = {
  id: "bst",
  title: "Binary Search Tree",
  category: "Trees",
  visualizerPath: "/trees/bst",
  
  overview: {
    whatIsIt: "A Binary Search Tree is a node-based binary tree data structure which has the following properties: The left subtree of a node contains only nodes with keys lesser than the node's key. The right subtree of a node contains only nodes with keys greater than the node's key.",
    whyUseful: "It enables efficient searching, insertion, and deletion operations, akin to a binary search on a dynamic dataset.",
    whenToUse: "When you need to maintain a dynamically changing dataset and perform fast lookups.",
    realWorldApplications: [
      "Implementing dictionaries and sets",
      "Database indexing",
      "Auto-complete features",
      "Dynamic sorting"
    ],
    advantages: ["Fast average time complexity for search, insert, and delete", "Elements are kept sorted"],
    limitations: ["Worst case time complexity degrades to O(n) if the tree becomes skewed"],
    example: {
      input: "Insert 5, 3, 7 into empty BST",
      output: "Root is 5, left child is 3, right child is 7",
      explanation: "3 goes to the left of 5, and 7 goes to the right of 5."
    }
  },
  
  theory: {
    concept: "In a BST, every node strictly divides its descendants. This allows O(log n) time complexity for search, insert, and delete operations on average, effectively performing a binary search on a dynamic dataset.",
    mathematicalExplanation: "Time Complexity: O(log n) average case, O(n) worst case (if tree becomes skewed/unbalanced like a linked list). Space Complexity: O(n) to store the nodes. O(h) recursive stack space during operations.",
    cumulativeSums: "",
    visualDiagramData: "",
    rangeQueryExplanation: ""
  },
  
  dryRun: [
    { stepNumber: 1, description: "Start at the root node.", formula: "", calculation: "", stateChange: "Root node is highlighted." },
    { stepNumber: 2, description: "Compare target value with current node's value.", formula: "", calculation: "", stateChange: "Node turns blue." },
    { stepNumber: 3, description: "If target is less, traverse left. If greater, traverse right.", formula: "", calculation: "", stateChange: "Current node moves to the respective child." },
    { stepNumber: 4, description: "If inserting and a null pointer is reached, create the new node.", formula: "", calculation: "", stateChange: "New node is rendered and linked." },
    { stepNumber: 5, description: "If searching and a null pointer is reached, the target doesn't exist.", formula: "", calculation: "", stateChange: "Traversal stops." }
  ],
  
  codeExplanation: {
    language: "cpp",
    code: `TreeNode* insert(TreeNode* root, int val) {
    if (root == nullptr) {
        return new TreeNode(val);
    }
    
    if (val < root->val) {
        root->left = insert(root->left, val);
    } else if (val > root->val) {
        root->right = insert(root->right, val);
    }
    
    return root;
}`,
    lines: [
      { line: 1, code: "TreeNode* insert(TreeNode* root, int val) {", explanation: "Function takes the root of the subtree and the value to insert.", purpose: "", variables: [], memoryEffect: "" },
      { line: 2, code: "if (root == nullptr) {", explanation: "Base case: if we reach an empty spot, we found where the node belongs.", purpose: "", variables: [], memoryEffect: "" },
      { line: 3, code: "return new TreeNode(val);", explanation: "Create and return the new node.", purpose: "", variables: [], memoryEffect: "" },
      { line: 6, code: "if (val < root->val) {", explanation: "If value is less than current node's value, it must go in the left subtree.", purpose: "", variables: [], memoryEffect: "" },
      { line: 7, code: "root->left = insert(root->left, val);", explanation: "Recursively insert into the left subtree and update the left pointer.", purpose: "", variables: [], memoryEffect: "" },
      { line: 8, code: "} else if (val > root->val) {", explanation: "If value is greater, it must go in the right subtree.", purpose: "", variables: [], memoryEffect: "" },
      { line: 9, code: "root->right = insert(root->right, val);", explanation: "Recursively insert into the right subtree and update the right pointer.", purpose: "", variables: [], memoryEffect: "" },
      { line: 12, code: "return root;", explanation: "Return the unchanged root pointer for this subtree.", purpose: "", variables: [], memoryEffect: "" }
    ]
  }
};
