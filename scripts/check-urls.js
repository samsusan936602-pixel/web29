const fs = require('fs');
const path = require('path');

function walk(dir) {
  let r = [];
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) r = r.concat(walk(f));
    else if (f.endsWith('.tsx') || f.endsWith('.ts')) r.push(f);
  });
  return r;
}

let found = 0;
walk('./src').forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const m = c.match(/https:\/\/images\.unsplash\.com[^"')\s]+/g);
  if (m) {
    found += m.length;
    console.log(f.replace(/\\/g, '/') + ': ' + m.length + ' URLs');
    m.forEach(u => console.log('  ' + u.substring(0, 100)));
  }
});
console.log('Total remote URLs remaining in components:', found);
