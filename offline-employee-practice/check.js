const fs = require('fs');
const path = require('path');

function read(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const original = read(path.join(__dirname, 'employees.json'));
const args = process.argv.slice(2);
function validate(rows) {
  const seen = new Set();
  for (const row of rows) {
    if (!row.id || !row.name || !row.title || seen.has(row.id)) {
      throw new Error('Missing employee fields or duplicate ID: ' + (row.id || '(blank)'));
    }
    seen.add(row.id);
  }
  return rows;
}

function byTitle(rows, title) {
      return rows.filter(row => row.title.toLowerCase() === title.trim().toLowerCase());
    }

    function search(rows, phrase) {
      const query = phrase.trim().toLowerCase();
      return rows.filter(row => row.name.toLowerCase().includes(query));
    }

    function changes(before, after) {
  const previous = new Map(before.map(row => [row.id, row]));
  const current = new Map(after.map(row => [row.id, row]));
  const result = [];
  for (const row of before) {
    const next = current.get(row.id);
    if (!next) result.push({id: row.id, kind: 'removed'});
    else {
      const fields = ['name', 'title'].filter(field => next[field] !== row[field]);
      if (fields.length) result.push({id: row.id, kind: 'edited', fields});
    }
  }
  for (const row of after) {
    if (!previous.has(row.id)) result.push({id: row.id, kind: 'added'});
  }
  return result;
}

if (args[0] === '--compare') {
  const edits = changes(validate(original), validate(read(args[1])));
  console.log(JSON.stringify({ total: edits.length, edits }, null, 2));
} else {
  const titleOnly = args[0] === '--title';
  const phrase = args.slice(titleOnly ? 1 : 0).join(' ');
  const shown = titleOnly ? byTitle(original, phrase) : search(original, phrase);
  console.log(shown.map(row => row.name).join('\n'));
}
