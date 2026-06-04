import json

file_path = 'src/data/ideData.ts'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('export const ideData: IDECategory[] = [')
data_str = content[start_idx + len('export const ideData: IDECategory[] = '):].strip()
if data_str.endswith(';'): data_str = data_str[:-1]
data = json.loads(data_str)

for cat in data:
    if cat['category'] == "Arrays":
        existing_ids = {a['id'] for a in cat['algorithms']}
        
        if "binary-search" not in existing_ids:
            cat['algorithms'].append({
                "id": "binary-search",
                "title": "Binary Search",
                "description": "Find a target element in a sorted array.",
                "starterCode": {
                    "cpp": """#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <queue>
#include <unordered_map>
using namespace std;

int binarySearch(vector<int>& arr, int target) {
    int low = 0;
    int high = arr.size() - 1;

    while(low <= high) {
        int mid = low + (high - low) / 2;

        if(arr[mid] == target)
            return mid;

        if(arr[mid] < target)
            low = mid + 1;
        else
            high = mid - 1;
    }

    return -1;
}

int main() {
    int n, target;
    if (cin >> n >> target) {
        vector<int> arr(n);
        for(int i=0; i<n; i++) cin >> arr[i];
        cout << binarySearch(arr, target) << endl;
    }
    return 0;
}"""
                },
                "testCases": [
                    {"input": "5 7\n1 3 5 7 9", "expectedOutput": "3"},
                    {"input": "6 4\n2 4 6 8 10 12", "expectedOutput": "1"},
                    {"input": "5 10\n1 3 5 7 9", "expectedOutput": "-1"}
                ]
            })

        if "next-greater-element" not in existing_ids:
            cat['algorithms'].append({
                "id": "next-greater-element",
                "title": "Next Greater Element",
                "description": "Find the next greater element for every element.",
                "starterCode": {
                    "cpp": """#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <stack>
#include <unordered_map>
using namespace std;

vector<int> nextGreaterElement(vector<int>& arr) {
    int n = arr.size();
    vector<int> ans(n, -1);
    stack<int> st;

    for(int i = n - 1; i >= 0; i--) {
        while(!st.empty() && st.top() <= arr[i]) {
            st.pop();
        }
        if(!st.empty()) {
            ans[i] = st.top();
        }
        st.push(arr[i]);
    }

    return ans;
}

int main() {
    int n;
    if (cin >> n) {
        vector<int> arr(n);
        for(int i=0; i<n; i++) cin >> arr[i];
        vector<int> ans = nextGreaterElement(arr);
        for(int i=0; i<n; i++) {
            cout << ans[i] << (i == n - 1 ? "" : " ");
        }
        cout << endl;
    }
    return 0;
}"""
                },
                "testCases": [
                    {"input": "4\n2 1 5 3", "expectedOutput": "5 5 -1 -1"},
                    {"input": "5\n5 4 3 2 1", "expectedOutput": "-1 -1 -1 -1 -1"},
                    {"input": "5\n1 2 3 4 5", "expectedOutput": "2 3 4 5 -1"}
                ]
            })

new_data_str = json.dumps(data, indent=2)
new_content = content[:start_idx] + 'export const ideData: IDECategory[] = ' + new_data_str + ';\n'

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)
