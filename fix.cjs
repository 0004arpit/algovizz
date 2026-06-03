const fs = require('fs');
const path = require('path');
const dir = 'src/data/algorithms/strings';
fs.readdirSync(dir).filter(f => f.endsWith('.ts')).forEach(f => {
  const p = path.join(dir, f);
  let c = fs.readFileSync(p, 'utf8');
  const idMatch = c.match(/id: "([^"]+)"/);
  if(idMatch) {
    const id = idMatch[1];
    c = c.replace(/code: "", lines: \[\{ line: 1, code: 'code', explanation: 'exp', purpose: 'purp', variables: \[\], memoryEffect: 'mem' \}\] \}/, "code: \"\", lines: [{ line: 1, code: 'code', explanation: 'exp', purpose: 'purp', variables: [], memoryEffect: 'mem' }] }, visualizerPath: \"/strings/" + id + "\"");
    fs.writeFileSync(p, c);
  }
});
