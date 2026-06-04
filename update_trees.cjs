const fs = require('fs');

let content = fs.readFileSync('src/data/ideData.ts', 'utf-8');
const startMarker = 'export const ideData: IDECategory[] = ';
const startIdx = content.indexOf(startMarker);
let jsonStr = content.substring(startIdx + startMarker.length);
if (jsonStr.endsWith(';\n')) jsonStr = jsonStr.slice(0, -2);
else if (jsonStr.endsWith(';')) jsonStr = jsonStr.slice(0, -1);

let data = eval(jsonStr);

const treeStructAndBuild = `struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode(int x) : val(x), left(NULL), right(NULL) {}
};

TreeNode* buildTree(const vector<string>& nodes) {
    if (nodes.empty() || nodes[0] == "null") return nullptr;
    TreeNode* root = new TreeNode(stoi(nodes[0]));
    queue<TreeNode*> q;
    q.push(root);
    int i = 1;
    while (!q.empty() && i < nodes.size()) {
        TreeNode* curr = q.front();
        q.pop();
        if (nodes[i] != "null") {
            curr->left = new TreeNode(stoi(nodes[i]));
            q.push(curr->left);
        }
        i++;
        if (i < nodes.size() && nodes[i] != "null") {
            curr->right = new TreeNode(stoi(nodes[i]));
            q.push(curr->right);
        }
        i++;
    }
    return root;
}
`;

const treeIncludes = `#include <iostream>
#include <vector>
#include <string>
#include <queue>
using namespace std;
`;

let treesCat = data.find(c => c.category === 'Trees');
if (treesCat) {
  // BFS
  let bfs = treesCat.algorithms.find(a => a.id === 'bfs');
  if (bfs) {
    bfs.starterCode.cpp = `${treeIncludes}
${treeStructAndBuild}
vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> result;
    if (root == nullptr) return result;
    
    queue<TreeNode*> q;
    q.push(root);
    
    while (!q.empty()) {
        int size = q.size();
        vector<int> currentLevel;
        for (int i = 0; i < size; i++) {
            TreeNode* curr = q.front();
            q.pop();
            
            currentLevel.push_back(curr->val);
            
            if (curr->left) q.push(curr->left);
            if (curr->right) q.push(curr->right);
        }
        result.push_back(currentLevel);
    }
    return result;
}

int main() {
    string val;
    vector<string> nodes;
    while (cin >> val) {
        nodes.push_back(val);
    }
    TreeNode* root = buildTree(nodes);
    vector<vector<int>> res = levelOrder(root);
    for (int i = 0; i < res.size(); i++) {
        for (int j = 0; j < res[i].size(); j++) {
            cout << res[i][j] << " ";
        }
        cout << "\\n";
    }
    return 0;
}`;
    bfs.testCases = [
      { input: '3 9 20 null null 15 7', expectedOutput: '3 \n9 20 \n15 7 \n' },
      { input: '1', expectedOutput: '1 \n' },
      { input: '1 2 null 3 null 4 null', expectedOutput: '1 \n2 \n3 \n4 \n', isHidden: true },
      { input: '1 2 3 4 5 6 7', expectedOutput: '1 \n2 3 \n4 5 6 7 \n', isHidden: true }
    ];
  }

  // BST
  let bst = treesCat.algorithms.find(a => a.id === 'bst');
  if (bst) {
    bst.starterCode.cpp = `${treeIncludes}
struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode(int x) : val(x), left(NULL), right(NULL) {}
};

TreeNode* insert(TreeNode* root, int val) {
    if (root == nullptr) return new TreeNode(val);
    if (val < root->val) root->left = insert(root->left, val);
    else if (val > root->val) root->right = insert(root->right, val);
    return root;
}
void inorder(TreeNode* root) {
    if (!root) return;
    inorder(root->left);
    cout << root->val << " ";
    inorder(root->right);
}
int main() {
    int val;
    TreeNode* root = nullptr;
    while (cin >> val) {
        root = insert(root, val);
    }
    inorder(root);
    cout << "\\n";
    return 0;
}`;
    bst.testCases = [
      { input: '5 3 7 1 4 6 8', expectedOutput: '1 3 4 5 6 7 8 \n' },
      { input: '2 1 3', expectedOutput: '1 2 3 \n' },
      { input: '1 2 3 4 5', expectedOutput: '1 2 3 4 5 \n', isHidden: true },
      { input: '10 5 15 2 7 12 20', expectedOutput: '2 5 7 10 12 15 20 \n', isHidden: true }
    ];
  }

  // DFS
  let dfs = treesCat.algorithms.find(a => a.id === 'dfs');
  if (dfs) {
    dfs.starterCode.cpp = `${treeIncludes}
${treeStructAndBuild}
vector<int> pre, in, post;
void dfsTraversal(TreeNode* node) {
    if (node == nullptr) return;
    pre.push_back(node->val);
    dfsTraversal(node->left);
    in.push_back(node->val);
    dfsTraversal(node->right);
    post.push_back(node->val);
}
int main() {
    string val;
    vector<string> nodes;
    while (cin >> val) nodes.push_back(val);
    TreeNode* root = buildTree(nodes);
    dfsTraversal(root);
    cout << "Preorder: ";
    for(int x : pre) cout << x << " ";
    cout << "\\nInorder: ";
    for(int x : in) cout << x << " ";
    cout << "\\nPostorder: ";
    for(int x : post) cout << x << " ";
    cout << "\\n";
    return 0;
}`;
    dfs.testCases = [
      { input: '1 2 3 null null 4 5', expectedOutput: 'Preorder: 1 2 3 4 5 \nInorder: 2 1 4 3 5 \nPostorder: 2 4 5 3 1 \n' },
      { input: '1', expectedOutput: 'Preorder: 1 \nInorder: 1 \nPostorder: 1 \n' },
      { input: '1 2 null 3', expectedOutput: 'Preorder: 1 2 3 \nInorder: 3 2 1 \nPostorder: 3 2 1 \n', isHidden: true },
      { input: '1 null 2 null 3', expectedOutput: 'Preorder: 1 2 3 \nInorder: 1 2 3 \nPostorder: 3 2 1 \n', isHidden: true }
    ];
  }

  // LCA
  let lca = treesCat.algorithms.find(a => a.id === 'lca');
  if (lca) {
    lca.starterCode.cpp = `${treeIncludes}
${treeStructAndBuild}
TreeNode* findNode(TreeNode* root, int val) {
    if(!root) return nullptr;
    if(root->val == val) return root;
    TreeNode* l = findNode(root->left, val);
    return l ? l : findNode(root->right, val);
}
TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}
int main() {
    string val;
    vector<string> nodes;
    while (cin >> val) nodes.push_back(val);
    if(nodes.size() < 2) return 0;
    int q_val = stoi(nodes.back()); nodes.pop_back();
    int p_val = stoi(nodes.back()); nodes.pop_back();
    
    TreeNode* root = buildTree(nodes);
    TreeNode* p = findNode(root, p_val);
    TreeNode* q = findNode(root, q_val);
    TreeNode* lca = lowestCommonAncestor(root, p, q);
    if(lca) cout << "LCA is " << lca->val << "\\n";
    return 0;
}`;
    lca.testCases = [
      { input: '3 5 1 6 2 0 8 null null 7 4 5 1', expectedOutput: 'LCA is 3\n' },
      { input: '3 5 1 6 2 0 8 null null 7 4 5 4', expectedOutput: 'LCA is 5\n' },
      { input: '1 2 3 2 3', expectedOutput: 'LCA is 1\n', isHidden: true },
      { input: '2 1 null 1 2', expectedOutput: 'LCA is 2\n', isHidden: true }
    ];
  }

  // Morris
  let morris = treesCat.algorithms.find(a => a.id === 'morris');
  if (morris) {
    morris.starterCode.cpp = `${treeIncludes}
${treeStructAndBuild}
vector<int> result;
void morrisInorder(TreeNode* root) {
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
}
int main() {
    string val;
    vector<string> nodes;
    while (cin >> val) nodes.push_back(val);
    TreeNode* root = buildTree(nodes);
    morrisInorder(root);
    for(int x : result) cout << x << " ";
    cout << "\\n";
    return 0;
}`;
    morris.testCases = [
      { input: '1 null 2 3', expectedOutput: '1 3 2 \n' },
      { input: '1 2 3 4 5 6 7', expectedOutput: '4 2 5 1 6 3 7 \n' },
      { input: '4 2 6 1 3 5 7', expectedOutput: '1 2 3 4 5 6 7 \n', isHidden: true },
      { input: '1', expectedOutput: '1 \n', isHidden: true }
    ];
  }
}

let newDataStr = JSON.stringify(data, null, 2);
let newContent = content.substring(0, startIdx) + startMarker + newDataStr + ';';
fs.writeFileSync('src/data/ideData.ts', newContent, 'utf-8');
console.log('Successfully updated tree algorithms!');
