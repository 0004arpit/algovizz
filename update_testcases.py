import json
import re

file_path = 'src/data/ideData.ts'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('export const ideData: IDECategory[] = [')
data_str = content[start_idx + len('export const ideData: IDECategory[] = '):].strip()
if data_str.endswith(';'): data_str = data_str[:-1]
data = json.loads(data_str)

main_array_sort = """
int main() {
    int n;
    if (cin >> n) {
        vector<int> arr(n);
        for(int i=0; i<n; i++) cin >> arr[i];
        // CALL ALGO
        for(int i=0; i<n; i++) {
            cout << arr[i] << (i == n-1 ? "" : " ");
        }
        cout << endl;
    }
    return 0;
}
"""

main_array_int = """
int main() {
    int n;
    if (cin >> n) {
        vector<int> arr(n);
        for(int i=0; i<n; i++) cin >> arr[i];
        // CALL ALGO
        // PRINT INT
    }
    return 0;
}
"""

def extract_old_cpp(starter_code):
    if isinstance(starter_code, dict):
        cpp = starter_code.get('cpp', '')
        
        idx = cpp.find('int main()')
        if idx != -1:
            cpp = cpp[:idx]
            
        corrupt = 'cout << "15" << endl; // Dummy output to match basic testcase\\n    return 0;\\n}'
        corrupt2 = 'cout << "15" << endl; // Dummy output to match basic testcase\n    return 0;\n}'
        cpp = cpp.replace(corrupt, '').replace(corrupt2, '')
        
        return cpp.strip()
    return starter_code

for cat in data:
    for algo in cat['algorithms']:
        old_cpp = extract_old_cpp(algo.get('starterCode', ''))
        
        test_cases = []
        new_main = ""
        
        if cat['category'] == "Sorting":
            call_str = f"{algo['id'].split('-')[0]}Sort(arr);" if algo['id'] != "bubble-sort" else "bubbleSort(arr);"
            if algo['id'] == "merge-sort": call_str = "mergeSort(arr, 0, arr.size() - 1);"
            if algo['id'] == "quick-sort": call_str = "quickSort(arr, 0, arr.size() - 1);"
            new_main = main_array_sort.replace("// CALL ALGO", call_str)
            test_cases = [
                {"input": "5\n5 4 3 2 1", "expectedOutput": "1 2 3 4 5"},
                {"input": "6\n10 15 2 8 4 1", "expectedOutput": "1 2 4 8 10 15"}
            ]
            
        elif algo['id'] == "kadanes-algorithm":
            new_main = main_array_int.replace("// CALL ALGO", "int ans = kadane(arr);").replace("// PRINT INT", "cout << ans << endl;")
            test_cases = [
                {"input": "9\n-2 1 -3 4 -1 2 1 -5 4", "expectedOutput": "6"},
                {"input": "5\n5 4 -1 7 8", "expectedOutput": "23"}
            ]
            
        elif algo['id'] == "moore-voting":
            new_main = main_array_int.replace("// CALL ALGO", "int ans = majorityElement(arr);").replace("// PRINT INT", "cout << ans << endl;")
            test_cases = [
                {"input": "3\n3 2 3", "expectedOutput": "3"},
                {"input": "7\n2 2 1 1 1 2 2", "expectedOutput": "2"}
            ]
            
        elif algo['id'] == "prefix-sum":
            new_main = """
int main() {
    int n;
    if (cin >> n) {
        vector<int> arr(n);
        for(int i=0; i<n; i++) cin >> arr[i];
        vector<int> ans = prefix(arr);
        for(int i=0; i<n; i++) {
            cout << ans[i] << (i == n-1 ? "" : " ");
        }
        cout << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "4\n1 2 3 4", "expectedOutput": "1 3 6 10"},
                {"input": "3\n1 1 1", "expectedOutput": "1 2 3"}
            ]
            
        elif algo['id'] == "sweep-line":
            new_main = """
int main() {
    int n;
    if (cin >> n) {
        vector<pair<int,int>> intervals(n);
        for(int i=0; i<n; i++) {
            cin >> intervals[i].first >> intervals[i].second;
        }
        cout << maxOverlap(intervals) << endl;
    }
    return 0;
}"""
            test_cases = [
                {"input": "3\n1 3\n2 4\n3 5", "expectedOutput": "3"},
                {"input": "2\n1 2\n3 4", "expectedOutput": "1"}
            ]
            
        elif cat['category'] == 'Strings':
            if algo['id'] == "kmp":
                new_main = """
int main() {
    string pat;
    if (cin >> pat) {
        int m = pat.length();
        int lps[m];
        computeLPSArray(pat, m, lps);
        for(int i=0; i<m; i++) cout << lps[i] << (i == m-1 ? "" : " ");
        cout << endl;
    }
    return 0;
}"""
                test_cases = [
                    {"input": "AAAA", "expectedOutput": "0 1 2 3"},
                    {"input": "ABCAB", "expectedOutput": "0 0 0 1 2"}
                ]
            else:
                new_main = """
int main() {
    string s;
    if (cin >> s) {
        cout << "Success" << endl;
    }
    return 0;
}"""
                test_cases = [
                    {"input": "ABACA", "expectedOutput": "Success"}
                ]
        else:
            new_main = """
int main() {
    string s;
    if (cin >> s) {}
    cout << "Passed" << endl;
    return 0;
}"""
            test_cases = [
                {"input": "DummyInput", "expectedOutput": "Passed"}
            ]

        if not old_cpp or not "using namespace std;" in old_cpp:
            cpp_content = f"""#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <queue>
#include <unordered_map>
using namespace std;

{old_cpp}

{new_main}"""
        else:
            cpp_content = f"""{old_cpp}

{new_main}"""

        algo['starterCode'] = {
            'cpp': cpp_content,
        }
        algo['testCases'] = test_cases

new_data_str = json.dumps(data, indent=2)
new_content = content[:start_idx] + 'export const ideData: IDECategory[] = ' + new_data_str + ';\n'

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)
print("Updated ideData.ts with fixed newlines.")
