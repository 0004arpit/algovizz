import json

file_path = 'src/data/ideData.ts'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('export const ideData: IDECategory[] = [')
data_str = content[start_idx + len('export const ideData: IDECategory[] = '):].strip()
if data_str.endswith(';'): data_str = data_str[:-1]
data = json.loads(data_str)

for cat in data:
    for algo in cat['algorithms']:
        if algo['id'] == 'max-path-sum':
            algo['starterCode']['cpp'] = """#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <queue>
#include <unordered_map>
#include <cstring>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

int globalMax;
int dfs(TreeNode* node);

int maxPathSum(TreeNode* root) {
    globalMax = -9999999;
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

TreeNode* buildTree(vector<string>& nodes) {
    if (nodes.empty() || nodes[0] == "null") return nullptr;
    TreeNode* root = new TreeNode(stoi(nodes[0]));
    queue<TreeNode*> q; q.push(root);
    int i = 1;
    while(!q.empty() && i < nodes.size()) {
        TreeNode* curr = q.front(); q.pop();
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

int main() {
    string s;
    vector<string> nodes;
    while (cin >> s) {
        nodes.push_back(s);
    }
    if (!nodes.empty()) {
        TreeNode* root = buildTree(nodes);
        cout << maxPathSum(root) << endl;
    }
    return 0;
}"""

new_data_str = json.dumps(data, indent=2)
new_content = content[:start_idx] + 'export const ideData: IDECategory[] = ' + new_data_str + ';\n'

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)
