import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

export const morrisData: AlgorithmModuleData = {
  id: "morris",
  title: "Morris Traversal",
  category: "Trees",
  visualizerPath: "/trees/morris",
  
  overview: {
    whatIsIt: "Morris Traversal is a highly optimized tree traversal algorithm that achieves O(1) space complexity by temporarily modifying the tree structure (creating threads).",
    whyUseful: "It does not use a stack or recursion, making it ideal for extremely memory-constrained environments.",
    whenToUse: "When you must perform a tree traversal with strictly O(1) auxiliary space.",
    realWorldApplications: [
      "Memory-constrained environments",
      "Embedded systems programming",
      "In-place tree processing",
      "Flattening binary trees"
    ],
    advantages: ["O(1) Auxiliary space complexity", "Linear time complexity"],
    limitations: ["Modifies the tree temporarily", "Cannot be used if the tree is read-only", "Slightly higher constant factor in time complexity due to finding predecessors"],
    example: {
      input: "Tree with root 1, left 2, right 3",
      output: "Inorder: 2, 1, 3",
      explanation: "Thread is created from 2 to 1, then we visit 2, 1, 3."
    }
  },
  
  theory: {
    concept: "The algorithm establishes a temporary link (thread) from a node's in-order predecessor back to the node itself. This allows returning to the parent without a stack. Once the parent is reached again, the temporary link is removed, restoring the original tree structure.",
    mathematicalExplanation: "Time Complexity: O(n) where n is the number of nodes. Although we traverse edges multiple times, every edge is traversed at most 3 times. Space Complexity: O(1) auxiliary space.",
    cumulativeSums: "",
    visualDiagramData: "",
    rangeQueryExplanation: ""
  },
  
  dryRun: [
    { stepNumber: 1, description: "Initialize current to root.", formula: "", calculation: "", stateChange: "Current node is highlighted." },
    { stepNumber: 2, description: "If current has no left child, process current and move right.", formula: "", calculation: "", stateChange: "Node is added to output, current moves right." },
    { stepNumber: 3, description: "If current has a left child, find the inorder predecessor.", formula: "", calculation: "", stateChange: "Predecessor is identified (rightmost node in left subtree)." },
    { stepNumber: 4, description: "If predecessor's right is null, make a thread to current and move left.", formula: "", calculation: "", stateChange: "Thread edge appears. Current moves left." },
    { stepNumber: 5, description: "If predecessor's right points to current, remove thread, process current, move right.", formula: "", calculation: "", stateChange: "Thread is removed. Node processed. Current moves right." }
  ],
  
  codeExplanation: {
    language: "cpp",
    code: `void morrisInorder(TreeNode* root) {
    TreeNode* curr = root;
    
    while (curr != nullptr) {
        if (curr->left == nullptr) {
            result.push_back(curr->val);
            curr = curr->right;
        } else {
            TreeNode* pre = curr->left;
            while (pre->right != nullptr && pre->right != curr) {
                pre = pre->right;
            }
            
            if (pre->right == nullptr) {
                pre->right = curr;
                curr = curr->left;
            } else {
                pre->right = nullptr;
                result.push_back(curr->val);
                curr = curr->right;
            }
        }
    }
}`,
    lines: [
      { line: 2, code: "TreeNode* curr = root;", explanation: "Initialize current node pointer to the root.", purpose: "", variables: [], memoryEffect: "" },
      { line: 4, code: "while (curr != nullptr) {", explanation: "Continue traversal until current becomes null.", purpose: "", variables: [], memoryEffect: "" },
      { line: 5, code: "if (curr->left == nullptr) {", explanation: "Case 1: No left child. We can safely process current node and move right.", purpose: "", variables: [], memoryEffect: "" },
      { line: 6, code: "result.push_back(curr->val);", explanation: "Add value to result (In-order processing).", purpose: "", variables: [], memoryEffect: "" },
      { line: 7, code: "curr = curr->right;", explanation: "Move to the right child.", purpose: "", variables: [], memoryEffect: "" },
      { line: 8, code: "} else {", explanation: "Case 2: Current has a left child. We must find its in-order predecessor.", purpose: "", variables: [], memoryEffect: "" },
      { line: 9, code: "TreeNode* pre = curr->left;", explanation: "Start at the left child.", purpose: "", variables: [], memoryEffect: "" },
      { line: 10, code: "while (pre->right != nullptr && pre->right != curr) {", explanation: "Traverse as far right as possible. Stop if right is null or right already points to curr.", purpose: "", variables: [], memoryEffect: "" },
      { line: 14, code: "if (pre->right == nullptr) {", explanation: "If predecessor's right is null, we haven't visited the left subtree yet.", purpose: "", variables: [], memoryEffect: "" },
      { line: 15, code: "pre->right = curr;", explanation: "Create the thread: link predecessor's right back to curr.", purpose: "", variables: [], memoryEffect: "" },
      { line: 16, code: "curr = curr->left;", explanation: "Move curr to the left child to process the left subtree.", purpose: "", variables: [], memoryEffect: "" },
      { line: 17, code: "} else {", explanation: "If predecessor's right is curr, we've finished visiting the left subtree.", purpose: "", variables: [], memoryEffect: "" },
      { line: 18, code: "pre->right = nullptr;", explanation: "Remove the thread, restoring the tree.", purpose: "", variables: [], memoryEffect: "" },
      { line: 19, code: "result.push_back(curr->val);", explanation: "Process current node.", purpose: "", variables: [], memoryEffect: "" },
      { line: 20, code: "curr = curr->right;", explanation: "Move curr to the right child.", purpose: "", variables: [], memoryEffect: "" }
    ]
  }
};
