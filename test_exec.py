import urllib.request
import json

def test_exec(lang, code, test_cases):
    url = "http://localhost:3001/api/execute"
    data = {
        "language": lang,
        "code": code,
        "testCases": test_cases
    }
    req = urllib.request.Request(url, json.dumps(data).encode('utf-8'), headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as res:
        print(f"[{lang}] Response:", res.read().decode('utf-8'))

test_exec("python", "print('Hello ' + input())", [{"input": "World", "expectedOutput": "Hello World"}])
test_exec("javascript", "const fs = require('fs'); console.log('Hello ' + fs.readFileSync('/dev/stdin', 'utf-8').trim());", [{"input": "Node", "expectedOutput": "Hello Node"}])
test_exec("cpp", "#include <iostream>\nusing namespace std;\nint main() { string s; cin >> s; cout << \"Hello \" << s; return 0; }", [{"input": "CPP", "expectedOutput": "Hello CPP"}])
