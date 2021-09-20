const fs = require('fs');
const path = require('path');

function read(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const original = read(path.join(__dirname, 'employees.json'));
const args = process.argv.slice(2);
function byTitle(rows, title) {
      return rows.filter(row => row.title.toLowerCase() === title.trim().toLowerCase());
    }

    function search(rows, phrase) {
      const query = phrase.trim().toLowerCase();
      return rows.filter(row => row.name.toLowerCase().includes(query));
    }

    let rows = original;

const titleOnly = args[0] === '--title';
const phrase = args.slice(titleOnly ? 1 : 0).join(' ');
const shown = titleOnly ? byTitle(rows, phrase) : search(rows, phrase);
console.log(shown.map(row => row.name).join('\n'));
