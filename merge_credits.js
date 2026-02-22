const fs = require('fs');
let s = fs.readFileSync('main.js', 'utf8');

// 1. Remove duplicate bullets from UI
s = s.replace(/<li>• \$\{o\}<\/li>/g, '<li>${o}</li>');

// 2. Remove ${sub.teachingScheme ? ...} from UI
s = s.replace(/\s*\$\{sub\.teachingScheme \? `<span class="pill">Teaching Scheme: \$\{sub\.teachingScheme\}<\/span>` : ''\}/g, '');

// 3. Update JSON data to remove teachingScheme and update credits
s = s.replace(/credits: "4 \(Theory: 2, Tut: 1, Lab: 2\)",\r?\n\s*teachingScheme: "Theory: 2 Hrs\/Week, Tut: 1 Hr\/Week, Lab: 2 Hrs\/Week",/g, 'credits: "4 (Theory: 2 Hrs/Week, Tut: 1 Hr/Week, Lab: 2 Hrs/Week)",');
s = s.replace(/credits: "1 \(Tut: 1 Hr\/Week\)",\r?\n\s*teachingScheme: "Tut: 1 Hr\/Week",/g, 'credits: "1 (Tut: 1 Hr/Week)",');
s = s.replace(/credits: "4",\r?\n\s*teachingScheme: "Theory: 2 Hours\/Week, Tut: 1 Hours\/Week, Lab: 2 Hours\/Week",/g, 'credits: "4 (Theory: 2 Hrs/Week, Tut: 1 Hr/Week, Lab: 2 Hrs/Week)",');
s = s.replace(/credits: "3 \(Theory: 2, Tut: 1\)",\r?\n\s*teachingScheme: "Theory: 2 Hrs\/Week, Tut: 1 Hr\/Week",/g, 'credits: "3 (Theory: 2 Hrs/Week, Tut: 1 Hr/Week)",');
s = s.replace(/credits: "1",\r?\n\s*teachingScheme: "Theory: 1 Hr\/Week",/g, 'credits: "1 (Theory: 1 Hr/Week)",');
s = s.replace(/credits: "2",\r?\n\s*teachingScheme: "Theory: 2 Hrs\/Week",/g, 'credits: "2 (Theory: 2 Hrs/Week)",');

fs.writeFileSync('main.js', s);
console.log('Cleanup complete');
