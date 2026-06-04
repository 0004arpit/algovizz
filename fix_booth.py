import json

file_path = 'src/data/ideData.ts'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('export const ideData: IDECategory[] = [')
data_str = content[start_idx + len('export const ideData: IDECategory[] = '):].strip()
if data_str.endswith(';'): data_str = data_str[:-1]
data = json.loads(data_str)

for cat in data:
    if cat['category'] != "Strings":
        continue
    for algo in cat['algorithms']:
        if algo['id'] == "booth":
            algo['testCases'] = [
                {"input": "bbaaccaadd", "expectedOutput": "2"},
                {"input": "abacaba", "expectedOutput": "6"}
            ]

new_data_str = json.dumps(data, indent=2)
new_content = content[:start_idx] + 'export const ideData: IDECategory[] = ' + new_data_str + ';\n'

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)
