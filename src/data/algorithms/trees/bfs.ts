import { AlgorithmModuleData } from '../../../types/AlgorithmModule';

export const treeBFSData: AlgorithmModuleData = {
  id: "bfs",
  title: "Tree BFS (Level Order)",
  category: "Trees",
  visualizerPath: "/trees/bfs",
  
  overview: {
    whatIsIt: "Tree Breadth-First Search (Level Order Traversal) explores a tree level by level, visiting all nodes at the current depth before moving on to the next.",
    whyUseful: "It is the fundamental algorithm for finding the shortest path in unweighted graphs and for level-order processing of trees.",
    whenToUse: "When you need to find the shortest path or process elements grouped by their distance from the root.",
    realWorldApplications: [
      "Finding shortest path in unweighted graphs/mazes",
      "Serialization and deserialization of trees",
      "Network broadcasting",
      "Level-based hierarchical processing"
    ],
    advantages: ["Guarantees shortest path in unweighted graphs", "Will never get trapped in an infinite loop"],
    limitations: ["Uses more memory than DFS for wide trees"],
    example: {
      input: "Tree with root 1, left 2, right 3",
      output: "Level order: [[1], [2, 3]]",
      explanation: "Process level 0 (root 1), then level 1 (children 2, 3)."
    }
  },
  
  theory: {
    concept: "Unlike DFS which uses a stack (or recursion), BFS uses a Queue. It enqueues the root, then repeatedly dequeues a node, processes it, and enqueues its children. This guarantees nodes are processed exactly in order of their distance from the root.",
    mathematicalExplanation: "Time Complexity: O(V) since every node is enqueued and dequeued exactly once. Space Complexity: O(W) where W is the maximum width of the tree.",
    cumulativeSums: "",
    visualDiagramData: "",
    rangeQueryExplanation: ""
  },
  
  dryRun: [
    { stepNumber: 1, description: "Initialize a queue and enqueue the root node.", formula: "", calculation: "", stateChange: "Queue: [Root]" },
    { stepNumber: 2, description: "While queue is not empty, check the size to process a single level.", formula: "", calculation: "", stateChange: "Queue size represents nodes in the current level." },
    { stepNumber: 3, description: "Dequeue the front node.", formula: "", calculation: "", stateChange: "Node becomes current (blue)." },
    { stepNumber: 4, description: "Process the node and add its children to the queue.", formula: "", calculation: "", stateChange: "Children are added to queue. Current node is marked visited." },
    { stepNumber: 5, description: "Repeat until the queue is empty.", formula: "", calculation: "", stateChange: "All levels are processed sequentially." }
  ],
  
  codeExplanation: {
    language: "cpp",
    code: `void levelOrder(TreeNode* root) {
    if (root == nullptr) return;
    
    queue<TreeNode*> q;
    q.push(root);
    
    int level = 0;
    while (!q.empty()) {
        int size = q.size();
        
        // Process all nodes at current level
        for (int i = 0; i < size; i++) {
            TreeNode* curr = q.front();
            q.pop();
            
            result[level].push_back(curr->val);
            
            if (curr->left) q.push(curr->left);
            if (curr->right) q.push(curr->right);
        }
        level++;
    }
}`,
    lines: [
      { line: 2, code: "if (root == nullptr) return;", explanation: "Handle edge case: if tree is empty, return immediately.", purpose: "", variables: [], memoryEffect: "" },
      { line: 4, code: "queue<TreeNode*> q;", explanation: "Initialize a queue of TreeNode pointers.", purpose: "", variables: [], memoryEffect: "" },
      { line: 5, code: "q.push(root);", explanation: "Push the root node into the queue to start.", purpose: "", variables: [], memoryEffect: "" },
      { line: 8, code: "while (!q.empty()) {", explanation: "Loop continues as long as there are nodes to process in the queue.", purpose: "", variables: [], memoryEffect: "" },
      { line: 9, code: "int size = q.size();", explanation: "Capture the current size of the queue. This is the number of nodes at the current level.", purpose: "", variables: [], memoryEffect: "" },
      { line: 12, code: "for (int i = 0; i < size; i++) {", explanation: "Iterate exactly 'size' times to process only the nodes of the current level.", purpose: "", variables: [], memoryEffect: "" },
      { line: 13, code: "TreeNode* curr = q.front(); q.pop();", explanation: "Dequeue the front node from the queue.", purpose: "", variables: [], memoryEffect: "" },
      { line: 16, code: "result[level].push_back(curr->val);", explanation: "Process the node (e.g., add to result array for the current level).", purpose: "", variables: [], memoryEffect: "" },
      { line: 18, code: "if (curr->left) q.push(curr->left);", explanation: "Enqueue the left and right children if they exist. They will be processed in the next level.", purpose: "", variables: [], memoryEffect: "" }
    ]
  }
};
