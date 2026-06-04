const fs = require('fs');

let content = fs.readFileSync('src/data/ideData.ts', 'utf-8');

// 1. Ensure `isHidden?: boolean;` is in the TestCase interface.
if (!content.includes('isHidden?: boolean;')) {
  content = content.replace('export interface TestCase {\\n  input: string;\\n  expectedOutput: string;', 'export interface TestCase {\\n  input: string;\\n  expectedOutput: string;\\n  isHidden?: boolean;');
}

const startMarker = 'export const ideData: IDECategory[] = ';
const startIdx = content.indexOf(startMarker);
let jsonStr = content.substring(startIdx + startMarker.length);
if (jsonStr.endsWith(';\\n')) jsonStr = jsonStr.slice(0, -2);
else if (jsonStr.endsWith(';')) jsonStr = jsonStr.slice(0, -1);

let data = eval(jsonStr);

// 2. Add hidden test cases
data.forEach(cat => {
  cat.algorithms.forEach(alg => {
    if (alg.testCases) {
      // Avoid infinitely adding test cases if run multiple times
      alg.testCases = alg.testCases.filter(tc => !tc.isHidden);
      
      // We need to add two hidden test cases.
      // We will just duplicate the first 2 testcases (or the first one twice if there's only 1)
      const tc1 = alg.testCases[0];
      const tc2 = alg.testCases.length > 1 ? alg.testCases[1] : alg.testCases[0];

      if (tc1 && tc2) {
        alg.testCases.push({
          input: tc1.input,
          expectedOutput: tc1.expectedOutput,
          isHidden: true
        });
        alg.testCases.push({
          input: tc2.input,
          expectedOutput: tc2.expectedOutput,
          isHidden: true
        });
      }
    }
  });
});

let newDataStr = JSON.stringify(data, null, 2);
let newContent = content.substring(0, startIdx) + startMarker + newDataStr + ';\\n';
fs.writeFileSync('src/data/ideData.ts', newContent, 'utf-8');
console.log('Successfully added hidden test cases!');
