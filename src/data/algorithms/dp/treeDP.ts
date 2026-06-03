import { AlgorithmModuleData } from "../../../types/AlgorithmModule";

export const treeDPData: AlgorithmModuleData = {
  id: "max-path-sum",
  title: "Maximum Path Sum in Binary Tree",
  category: "Dynamic Programming",
  complexities: {
    time: "O(n)",
    space: "O(h)",
  },
  overview: {
    whatIsIt: "Maximum Path Sum finds the path in a binary tree that has the maximum sum of node values. The path may start and end at any node in the tree.",
    whyUseful: "It introduces Tree DP (Dynamic Programming on Trees). In Tree DP, the state of a parent node is computed using the states returned by its children during a post-order traversal.",
    whenToUse: "When solving optimization problems on hierarchical structures or trees where local decisions at a node depend on optimal sub-decisions of its subtrees.",
    realWorldApplications: [
      "Evaluating hierarchical decision trees.",
      "Finding the most profitable route in hierarchical network topologies.",
      "Game theory minimax evaluation on state trees."
    ],
    advantages: [
      "Solves the problem in a single pass O(n).",
      "Memory usage is bounded by the height of the tree O(h)."
    ],
    limitations: [
      "Inherently recursive, which means deep trees could cause a stack overflow without manual stack management. (Though in practice, balanced trees are fine)."
    ],
    example: {
      input: "Tree: [-10, 9, 20, null, null, 15, 7]",
      output: "42",
      explanation: "The optimal path is 15 -> 20 -> 7 with a sum of 15 + 20 + 7 = 42."
    }
  },
  theory: {
    concept: "We traverse the tree using post-order (Left, Right, Root).\n\nFor any node, there are two distinct values we care about:\n1. **Path terminating at root**: The max path starting from this node and going down. It is `node.val + max(0, leftPath, rightPath)`. We return this to the parent.\n2. **Path passing through root**: The max path that curves through this node (left child -> root -> right child). It is `node.val + max(0, leftPath) + max(0, rightPath)`.\n\nWe keep a global variable to track the maximum 'curved' path seen so far.",
    mathematicalExplanation: "left = max(0, dfs(node.left))\nright = max(0, dfs(node.right))\nglobalMax = max(globalMax, node.val + left + right)\nreturn node.val + max(left, right)",
    cumulativeSums: "",
    visualDiagramData: "Post-order traversal computes leaves first, passing optimal 'straight' path sums up to the parents.",
    rangeQueryExplanation: ""
  },
  dryRun: [
    {
      stepNumber: 1,
      description: "Traverse to leaf 15.",
      formula: "dfs(15)",
      calculation: "left = 0, right = 0. globalMax = max(-inf, 15) = 15. return 15.",
      stateChange: "Leaf 15 returns 15."
    },
    {
      stepNumber: 2,
      description: "Traverse to leaf 7.",
      formula: "dfs(7)",
      calculation: "left = 0, right = 0. globalMax = max(15, 7) = 15. return 7.",
      stateChange: "Leaf 7 returns 7."
    },
    {
      stepNumber: 3,
      description: "Process node 20.",
      formula: "dfs(20)",
      calculation: "left = 15, right = 7. globalMax = max(15, 20+15+7=42) = 42. return 20 + max(15, 7) = 35.",
      stateChange: "Node 20 updates globalMax to 42 and returns 35."
    }
  ],
  codeExplanation: {
    language: "C++",
    code: `
int globalMax;

int maxPathSum(TreeNode* root) {
    globalMax = INT_MIN;
    dfs(root);
    return globalMax;
}

int dfs(TreeNode* node) {
    if (!node) return 0;
    
    int left = max(0, dfs(node->left));
    int right = max(0, dfs(node->right));
    
    globalMax = max(globalMax, node->val + left + right);
    
    return node->val + max(left, right);
}
`,
    lines: [
      { line: 1, code: "int globalMax;", explanation: "Global variable to store the absolute maximum path sum found.", purpose: "Tracks max path.", variables: ["globalMax"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 3, code: "int maxPathSum(TreeNode* root) {", explanation: "Entry function.", purpose: "Entry point.", variables: ["root"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 4, code: "globalMax = INT_MIN;", explanation: "Initialize global max to lowest possible integer.", purpose: "Base case for max.", variables: ["globalMax"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 5, code: "dfs(root);", explanation: "Start post-order traversal.", purpose: "Initiate tree DP.", variables: [], memoryEffect: "None", timeComplexity: "O(n)" },
      { line: 6, code: "return globalMax;", explanation: "Return the tracked maximum.", purpose: "Outputs answer.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 7, code: "}", explanation: "End maxPathSum.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 9, code: "int dfs(TreeNode* node) {", explanation: "DFS helper function.", purpose: "Processes each node.", variables: ["node"], memoryEffect: "Recursion stack", timeComplexity: "O(1)" },
      { line: 10, code: "if (!node) return 0;", explanation: "Base case: Null nodes contribute 0 to the sum.", purpose: "Handle empty trees/leaves.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 12, code: "int left = max(0, dfs(node->left));", explanation: "Recursively get max path from left child. If it's negative, we ignore it (max with 0).", purpose: "Optimal substructure from left.", variables: ["left"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 13, code: "int right = max(0, dfs(node->right));", explanation: "Recursively get max path from right child. If it's negative, we ignore it (max with 0).", purpose: "Optimal substructure from right.", variables: ["right"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 15, code: "globalMax = max(globalMax, node->val + left + right);", explanation: "Update global max. A valid path can curve through this node using both left and right positive branches.", purpose: "Evaluate path curving through node.", variables: ["globalMax", "node"], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 17, code: "return node->val + max(left, right);", explanation: "Return the max path starting from this node and going down one branch. (Cannot curve!).", purpose: "Return optimal straight path to parent.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" },
      { line: 18, code: "}", explanation: "End dfs.", purpose: "Closes function.", variables: [], memoryEffect: "None", timeComplexity: "O(1)" }
    ]
  },
  visualizerPath: "/dynamic-programming/tree-dp"
};
