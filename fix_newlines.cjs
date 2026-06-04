const fs = require('fs');

let content = fs.readFileSync('src/data/ideData.ts', 'utf-8');
const startMarker = 'export const ideData: IDECategory[] = ';
const startIdx = content.indexOf(startMarker);
let jsonStr = content.substring(startIdx + startMarker.length);
if (jsonStr.endsWith(';\n')) jsonStr = jsonStr.slice(0, -2);
else if (jsonStr.endsWith(';')) jsonStr = jsonStr.slice(0, -1);

let data = eval(jsonStr);

data.forEach(cat => {
  cat.algorithms.forEach(alg => {
    if (alg.testCases) {
      alg.testCases.forEach(tc => {
        if (typeof tc.expectedOutput === "string") {
          // Replace literal backslash-n with actual newline
          tc.expectedOutput = tc.expectedOutput.split('\\n').join('\n');
        }
      });
    }
  });
});

let newDataStr = JSON.stringify(data, null, 2);
let newContent = content.substring(0, startIdx) + startMarker + newDataStr + ';';
fs.writeFileSync('src/data/ideData.ts', newContent, 'utf-8');
console.log('Fixed newlines successfully!');
