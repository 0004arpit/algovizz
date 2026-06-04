const fs = require('fs');
let content = fs.readFileSync('src/data/ideData.ts', 'utf-8');
const startMarker = 'export const ideData: IDECategory[] = ';
const startIdx = content.indexOf(startMarker);
const interfaces = `export interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
}

export interface IDEAlgorithm {
  id: string;
  title: string;
  description: string;
  starterCode: Record<string, string>;
  testCases: TestCase[];
}

export interface IDECategory {
  category: string;
  algorithms: IDEAlgorithm[];
}

`;
const newContent = interfaces + content.substring(startIdx);
fs.writeFileSync('src/data/ideData.ts', newContent, 'utf-8');
console.log('Fixed interfaces!');
