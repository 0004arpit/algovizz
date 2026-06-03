import os

dfs_data = """import { AlgorithmModuleData } from '../AlgorithmTypes';

export const treeDFSData: AlgorithmModuleData = {
  id: "tree-dfs",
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
"""

bfs_data = """import { AlgorithmModuleData } from '../AlgorithmTypes';

export const treeBFSData: AlgorithmModuleData = {
  id: "tree-bfs",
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
"""

bst_data = """import { AlgorithmModuleData } from '../AlgorithmTypes';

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
"""

lca_data = """import { AlgorithmModuleData } from '../AlgorithmTypes';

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
"""

morris_data = """import { AlgorithmModuleData } from '../AlgorithmTypes';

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
"""

files = {
    'src/data/algorithms/trees/dfs.ts': dfs_data,
    'src/data/algorithms/trees/bfs.ts': bfs_data,
    'src/data/algorithms/trees/bst.ts': bst_data,
    'src/data/algorithms/trees/lca.ts': lca_data,
    'src/data/algorithms/trees/morris.ts': morris_data,
}

for path, content in files.items():
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

