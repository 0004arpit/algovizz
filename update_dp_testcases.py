import json
import re

file_path = 'src/data/ideData.ts'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('export const ideData: IDECategory[] = [')
data_str = content[start_idx + len('export const ideData: IDECategory[] = '):].strip()
if data_str.endswith(';'): data_str = data_str[:-1]
data = json.loads(data_str)

def extract_old_cpp(starter_code):
    if isinstance(starter_code, dict):
        cpp = starter_code.get('cpp', '')
        idx = cpp.find('int main()')
        if idx != -1:
            cpp = cpp[:idx]
        cpp = cpp.replace('cout << "15" << endl; // Dummy output to match basic testcase\\n    return 0;\\n}', '')
        cpp = cpp.replace('cout << "15" << endl; // Dummy output to match basic testcase\n    return 0;\n}', '')
        cpp = cpp.replace('cout << "Passed" << endl;\n    return 0;\n}', '')
        cpp = cpp.replace('cout << "Passed" << endl;\\n    return 0;\\n}', '')
        
        # Strip all includes to redefine them properly
        cpp = re.sub(r'#include\s*<.*?>\n?', '', cpp)
        cpp = cpp.replace('using namespace std;', '')
        
        # For max-path-sum:
        cpp = cpp.replace('struct TreeNode', '// struct TreeNode')
        cpp = cpp.replace('TreeNode(int x) : val(x), left(NULL), right(NULL) {}', '')
        cpp = cpp.replace('int globalMax;', '')
        cpp = cpp.replace('int dfs(TreeNode* node) {', 'int dfs(TreeNode* node);\n\nint dfs(TreeNode* node) {')
        
        return cpp.strip()
    return starter_code

for cat in data:
    if cat['category'] != "Dynamic Programming":
        continue
        
    for algo in cat['algorithms']:
        old_cpp = extract_old_cpp(algo.get('starterCode', ''))
        
        test_cases = algo.get('testCases', [])
        new_main = ""
        
        if algo['id'] == "bitmask-dp":
            new_main = """
int main() {
    int n;
    if (cin >> n) {
        vector<vector<int>> dist(n, vector<int>(n));
        for(int i=0; i<n; i++) {
            for(int j=0; j<n; j++) cin >> dist[i][j];
        }
        cout << tsp(dist) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0", "expectedOutput": "80"}
            ]
            
        elif algo['id'] == "count-digit-sum":
            new_main = """
int main() {
    string R;
    int sum;
    if (cin >> R >> sum) {
        cout << countNumbers(R, sum) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "20 5", "expectedOutput": "2"},
                {"input": "50 10", "expectedOutput": "4"}
            ]
            
        elif algo['id'] == "house-robber":
            new_main = """
int main() {
    int n;
    if (cin >> n) {
        vector<int> nums(n);
        for(int i=0; i<n; i++) cin >> nums[i];
        cout << rob(nums) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "4\n1 2 3 1", "expectedOutput": "4"},
                {"input": "5\n2 7 9 3 1", "expectedOutput": "12"}
            ]
            
        elif algo['id'] == "2d-dp": # LCS
            new_main = """
int main() {
    string text1, text2;
    if (cin >> text1 >> text2) {
        cout << longestCommonSubsequence(text1, text2) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "abcde\nace", "expectedOutput": "3"},
                {"input": "abc\nabc", "expectedOutput": "3"}
            ]
            
        elif algo['id'] == "unique-paths":
            new_main = """
int main() {
    int m, n;
    if (cin >> m >> n) {
        cout << uniquePaths(m, n) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "3 7", "expectedOutput": "28"},
                {"input": "3 2", "expectedOutput": "3"}
            ]
            
        elif algo['id'] == "interval-dp": # Matrix chain
            new_main = """
int main() {
    int n;
    if (cin >> n) {
        vector<int> arr(n);
        for(int i=0; i<n; i++) cin >> arr[i];
        cout << matrixChainOrder(arr) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "5\n40 20 30 10 30", "expectedOutput": "26000"},
                {"input": "4\n10 20 30 40", "expectedOutput": "18000"}
            ]
            
        elif algo['id'] == "intro-dp": # Fibonacci
            new_main = """
int main() {
    int n;
    if (cin >> n) {
        cout << fibonacci(n) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "4", "expectedOutput": "3"},
                {"input": "10", "expectedOutput": "55"}
            ]
            
        elif algo['id'] == "knapsack-dp":
            new_main = """
int main() {
    int n, W;
    if (cin >> n >> W) {
        vector<int> weights(n), values(n);
        for(int i=0; i<n; i++) cin >> weights[i];
        for(int i=0; i<n; i++) cin >> values[i];
        cout << knapsack(W, weights, values) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "3 50\n10 20 30\n60 100 120", "expectedOutput": "220"},
                {"input": "4 5\n1 2 3 4\n2 4 4 5", "expectedOutput": "8"}
            ]
            
        elif algo['id'] == "edit-distance":
            new_main = """
int main() {
    string word1, word2;
    if (cin >> word1 >> word2) {
        cout << minDistance(word1, word2) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "horse\nros", "expectedOutput": "3"},
                {"input": "intention\nexecution", "expectedOutput": "5"}
            ]
            
        elif algo['id'] == "subsequence-dp": # LIS
            new_main = """
int main() {
    int n;
    if (cin >> n) {
        vector<int> nums(n);
        for(int i=0; i<n; i++) cin >> nums[i];
        cout << lengthOfLIS(nums) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "8\n10 9 2 5 3 7 101 18", "expectedOutput": "4"},
                {"input": "6\n0 1 0 3 2 3", "expectedOutput": "4"}
            ]
            
        elif algo['id'] == "max-path-sum":
            old_cpp = """struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

int globalMax;
int dfs(TreeNode* node);

""" + old_cpp
            
            new_main = """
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
            test_cases = [
                {"input": "1 2 3", "expectedOutput": "6"},
                {"input": "-10 9 20 null null 15 7", "expectedOutput": "42"}
            ]

        cpp_content = f"""#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <queue>
#include <unordered_map>
#include <cstring>
using namespace std;

{old_cpp}

{new_main}"""

        algo['starterCode']['cpp'] = cpp_content
        algo['testCases'] = test_cases

new_data_str = json.dumps(data, indent=2)
new_content = content[:start_idx] + 'export const ideData: IDECategory[] = ' + new_data_str + ';\n'

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)
print("Updated ideData.ts with fixed DP test cases.")
