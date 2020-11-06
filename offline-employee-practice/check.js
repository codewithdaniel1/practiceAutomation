const fs = require('fs');
const path = require('path');

function read(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const original = read(path.join(__dirname, 'employees.json'));
const args = process.argv.slice(2);
function search(rows, phrase) {
      const query = phrase.trim().toLowerCase();
      return rows.filter(row => row.name.toLowerCase().includes(query));
    }

    let rows = original;

const phrase = args.join(' ');
console.log(search(rows, phrase).map(row => row.name).join('\n'));
