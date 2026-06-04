import json
import urllib.request

with open('src/data/ideData.ts', 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('export const ideData: IDECategory[] = [')
data_str = content[start_idx + len('export const ideData: IDECategory[] = '):].strip()
if data_str.endswith(';'): data_str = data_str[:-1]
data = json.loads(data_str)

url = "http://localhost:3001/api/execute"

for cat in data:
    if cat['category'] == "Strings":
        for algo in cat['algorithms']:
            if not algo.get('testCases'): continue
            print(f"Testing {algo['title']}...")
            req_data = {
                "language": "cpp",
                "code": algo['starterCode']['cpp'],
                "testCases": algo['testCases']
            }
            req = urllib.request.Request(url, json.dumps(req_data).encode('utf-8'), headers={'Content-Type': 'application/json'})
            try:
                with urllib.request.urlopen(req) as res:
                    result = json.loads(res.read().decode('utf-8'))
                    for i, r in enumerate(result['results']):
                        print(f"  Test Case {i+1}: {'PASSED' if r.get('passed') else 'FAILED'} (Expected: {r.get('expectedOutput')}, Actual: {r.get('actualOutput', r.get('error'))})")
            except Exception as e:
                print("HTTP ERROR:", e)
