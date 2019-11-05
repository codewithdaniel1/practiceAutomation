const fs = require('fs');
const path = require('path');

function read(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const original = read(path.join(__dirname, 'employees.json'));
const args = process.argv.slice(2);
let rows = original;

console.log(rows.map(row => row.name).join('\n'));
