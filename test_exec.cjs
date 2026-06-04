const fs = require('fs');
let content = fs.readFileSync('src/data/ideData.ts', 'utf-8');
const start = content.indexOf('export const ideData');
let jsonStr = content.substring(content.indexOf('[', start));
if (jsonStr.endsWith(';\n')) jsonStr = jsonStr.slice(0, -2);
else if (jsonStr.endsWith(';')) jsonStr = jsonStr.slice(0, -1);
const data = eval(jsonStr);
const stringsCat = data.find(c => c.category === 'Strings');
const rk = stringsCat.algorithms.find(a => a.id === 'rabin-karp');

const reqBody = {
    language: 'cpp',
    code: rk.starterCode.cpp,
    testCases: rk.testCases
};

fetch('http://localhost:3001/api/execute', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(reqBody)
})
.then(res => res.json())
.then(data => {
    console.log('Results length:', data.results.length);
    data.results.forEach((r, i) => {
        console.log(`--- Test Case ${i+1} ---`);
        console.log('Passed:', r.passed);
        console.log('Expected:', JSON.stringify(r.expectedOutput));
        console.log('Actual:', JSON.stringify(r.actualOutput));
    });
})
.catch(err => console.error(err));
