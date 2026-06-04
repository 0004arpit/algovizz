import re
import json

file_path = 'src/data/ideData.ts'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Extract the interfaces and the array
# We will just replace the IDEAlgorithm interface string
content = content.replace('starterCode: string;', 'starterCode: Record<string, string>;')

# Now we need to parse the array.
# Since it's TS and might have some unquoted keys or functions, we can't just json.loads.
# Let's see if we can extract the JSON part.
# "export const ideData: IDECategory[] = ["
start_idx = content.find('export const ideData: IDECategory[] = [')
if start_idx != -1:
    data_str = content[start_idx + len('export const ideData: IDECategory[] = '):]
    # Find the end of the array
    # Since it might have trailing semicolons or newlines
    data_str = data_str.strip()
    if data_str.endswith(';'):
        data_str = data_str[:-1]
    
    # Unfortunately, some starterCode has multi-line strings, but they are enclosed in double quotes with \n.
    # Actually, in JS, parsing a TS array of objects into python dict can be tricky if keys are unquoted.
    # But looking at the snippet, keys are "category", "algorithms", "id", "title" etc., they are quoted!
    # Let's try json.loads
    try:
        data = json.loads(data_str)
        
        # Now modify data
        for cat in data:
            for algo in cat['algorithms']:
                old_code = algo.get('starterCode', '')
                algo['starterCode'] = {
                    'cpp': old_code if old_code.strip() else '// Write your C++ code here\n#include <iostream>\nusing namespace std;\n\nint main() {\n    return 0;\n}',
                    'java': '// Write your Java code here\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // code\n    }\n}',
                    'python': '# Write your Python code here\n\ndef solve():\n    pass\n\nif __name__ == "__main__":\n    solve()',
                    'javascript': '// Write your JavaScript code here\n\nfunction solve() {\n    // code\n}\n\nsolve();'
                }
                
                # Default test cases with actual valid input/output format
                # We'll just provide dummy numbers or strings so they can be parsed
                algo['testCases'] = [
                    { "input": "5\\n1 2 3 4 5", "expectedOutput": "15" },
                    { "input": "3\\n10 20 30", "expectedOutput": "60" }
                ]
                
        # Serialize back to JSON string
        new_data_str = json.dumps(data, indent=2)
        
        # Reconstruct the file
        new_content = content[:start_idx] + 'export const ideData: IDECategory[] = ' + new_data_str + ';\n'
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print("Successfully migrated ideData.ts")
    except Exception as e:
        print("Error parsing JSON:", e)
else:
    print("Could not find ideData array")
