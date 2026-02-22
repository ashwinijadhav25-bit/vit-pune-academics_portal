const fs = require('fs');
let s = fs.readFileSync('C:\\Users\\Jadha\\.gemini\\antigravity\\brain\\e35c7203-3cc6-46a0-9608-97b8aab48b04\\walkthrough.md', 'utf8');

// Replace all file:///C:/Users/... with /C:\Users\...
s = s.replace(/file:\/\/\/C:\/Users\/Jadha\/\.gemini\/antigravity\/brain\/e35c7203-3cc6-46a0-9608-97b8aab48b04\/([a-zA-Z0-9_\-\.]+)/g, '/C:\\Users\\Jadha\\.gemini\\antigravity\\brain\\e35c7203-3cc6-46a0-9608-97b8aab48b04\\$1');

// Replace /C:/Users/... with /C:\Users\...
s = s.replace(/\/C:\/Users\/Jadha\/\.gemini\/antigravity\/brain\/e35c7203-3cc6-46a0-9608-97b8aab48b04\/([a-zA-Z0-9_\-\.]+)/g, '/C:\\Users\\Jadha\\.gemini\\antigravity\\brain\\e35c7203-3cc6-46a0-9608-97b8aab48b04\\$1');

fs.writeFileSync('C:\\Users\\Jadha\\.gemini\\antigravity\\brain\\e35c7203-3cc6-46a0-9608-97b8aab48b04\\walkthrough.md', s);
console.log('Fixed markdown paths!');
