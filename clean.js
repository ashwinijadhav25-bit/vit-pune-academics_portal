const fs = require('fs');
let s = fs.readFileSync('main.js', 'utf8');
s = s.replace(/"\d+\.\s+([^"]+)"/g, '"$1"');
s = s.replace(/"Lab\s*\d*\s*:\s*(?:\([ivx]+\)\s*)?([^"]+)"/gi, '"$1"');
fs.writeFileSync('main.js', s);
console.log('Cleanup complete');
