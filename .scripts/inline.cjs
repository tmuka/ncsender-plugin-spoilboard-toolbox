// Pastes the shared libraries into config.html, between their
// "// BEGIN <lib>" and "// END <lib>" lines: ncSender serves a plugin's
// config.html only, so it can't load other files. The libraries are dev
// dependencies pinned to a release tag in package.json (npm install first):
// - ncsender-unit-input's browser build (window.NcUnitInput: unit fields,
//   math, - + steppers),
// - ncsender-feeds' browser build (window.NcFeeds: startingFeeds, MATERIALS).
// `node .scripts/inline.cjs --check` fails when a copy is out of date.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const file = path.join(root, 'config.html');
let html = fs.readFileSync(file, 'utf8');
const libs = [
  ['ncsender-unit-input', 'dist/unit-input.global.js'],
  ['ncsender-feeds', 'dist/feeds.global.js']
];
const stale = [];
for (const [lib, src] of libs) {
  const dir = path.join(root, 'node_modules', lib);
  if (!fs.existsSync(path.join(dir, src))) throw new Error(lib + ' not found: run npm install');
  const version = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')).version;
  let body = fs.readFileSync(path.join(dir, src), 'utf8');
  if (!body.endsWith('\n')) body += '\n';
  if (/<\/script/i.test(body)) throw new Error(lib + ' contains </script>');
  const begin = html.indexOf('// BEGIN ' + lib + ' '), end = html.indexOf('// END ' + lib + '\n');
  if (begin < 0 || end < begin) throw new Error('config.html has no BEGIN/END ' + lib + ' lines');
  const text = '// BEGIN ' + lib + ' ' + version + ': pasted by node .scripts/inline.cjs; edit the library, not this.\n' + body;
  if (html.slice(begin, end) !== text) stale.push(lib + ' ' + version);
  html = html.slice(0, begin) + text + html.slice(end);
}
if (process.argv.includes('--check')) {
  if (stale.length) { console.error('out of date in config.html: ' + stale.join(', ') + ' (run node .scripts/inline.cjs)'); process.exit(1); }
} else {
  fs.writeFileSync(file, html);
  console.log(stale.length ? 'updated ' + stale.join(', ') : 'already up to date');
}
