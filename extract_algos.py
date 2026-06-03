import os, glob, re, json

def extract_info():
    files = glob.glob('src/data/algorithms/**/*.ts', recursive=True)
    algos = []
    for f in files:
        with open(f, 'r', encoding='utf-8') as file:
            content = file.read()
            
            id_match = re.search(r'id:\s*[\"\'\`](.*?)[\"\'\`]', content)
            title_match = re.search(r'title:\s*[\"\'\`](.*?)[\"\'\`]', content)
            cat_match = re.search(r'category:\s*[\"\'\`](.*?)[\"\'\`]', content)
            desc_match = re.search(r'whatIsIt:\s*[\"\'\`](.*?)[\"\'\`]', content, re.DOTALL)
            code_match = re.search(r'code:\s*\`(.*?)\`', content, re.DOTALL)
            
            if id_match and title_match and cat_match:
                algos.append({
                    'id': id_match.group(1),
                    'title': title_match.group(1),
                    'category': cat_match.group(1),
                    'description': desc_match.group(1) if desc_match else "Description not available.",
                    'starterCode': code_match.group(1) if code_match else "// Write your code here"
                })
    
    categories = {}
    for a in algos:
        cat = a['category']
        if cat not in categories:
            categories[cat] = []
        
        categories[cat].append({
            'id': a['id'],
            'title': a['title'],
            'description': a['description'],
            'starterCode': a['starterCode'],
            'testCases': [
                { 'input': 'Input 1', 'expectedOutput': 'Output 1' },
                { 'input': 'Input 2', 'expectedOutput': 'Output 2' }
            ]
        })
    
    output = []
    for cat, items in categories.items():
        output.append({
            'category': cat,
            'algorithms': items
        })
        
    with open('ideData.json', 'w', encoding='utf-8') as f:
        json.dump(output, f, indent=2)
        
    print(f"Generated {sum(len(items) for items in categories.values())} algorithms across {len(categories)} categories.")

extract_info()
