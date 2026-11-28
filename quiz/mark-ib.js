#!/usr/bin/env node
// Mark an IB Computer Science SL mock paper result code.
//   node mark-ib.js <resultCode>
// Auto-marked parts are already scored. Written parts are printed with their
// markscheme so the examiner can award the remaining marks.
const zlib = require('zlib');

const raw = (process.argv[2] || '').trim();
if (!raw) { console.error('usage: node mark-ib.js <resultCode>'); process.exit(1); }
let json;
try {
  if (raw.startsWith('I1:')) json = zlib.gunzipSync(Buffer.from(raw.slice(3), 'base64')).toString('utf8');
  else if (raw.startsWith('I0:')) json = Buffer.from(raw.slice(3), 'base64').toString('utf8');
  else json = Buffer.from(raw, 'base64').toString('utf8');
} catch (e) { console.error('That is not an IB paper result code (those start I1: or I0:).'); process.exit(1); }
const r = JSON.parse(json);
const when = r.end ? new Date(r.end).toISOString().replace('T',' ').slice(0,16) + ' UTC' : 'unknown';

console.log(`${r.name} — ${r.paper}`);
console.log(`Submitted ${when} · about ${r.mins} min · ${r.pastes} paste attempt(s)`);
if (!r.pyOk) console.log('NOTE: Python did not load on the candidate device, so the programming questions were not auto-checked.');
console.log('');
console.log(`Auto-marked so far   ${r.autoGot}/${r.autoMax}`);
console.log(`Awaiting examiner    ${r.examinerMax} marks across the written questions`);
console.log(`Paper total          ${r.autoMax + r.examinerMax}\n`);

const lost = [];
console.log('OBJECTIVE AND PROGRAMMING PARTS');
console.log('-'.repeat(62));
r.rows.filter(x => x.type !== 'written').forEach(x => {
  const id = `Q${x.q}${x.part ? '(' + x.part + ')' : ''}`;
  if (x.type === 'code'){
    const tag = x.fatal ? `DID NOT RUN — ${x.fatal}` : `${x.testsPassed}/${x.testsTotal} tests`;
    console.log(`  ${id.padEnd(8)} ${String(x.awarded).padStart(2)}/${x.marks}   ${tag}`);
    if (!x.fatal && x.testsPassed < x.testsTotal)
      x.labels.forEach((l, i) => { if (i >= x.testsPassed) console.log(`           · check: ${l}`); });
    if (x.awarded < x.marks) lost.push(id);
  } else {
    const ok = x.awarded === x.marks;
    console.log(`  ${id.padEnd(8)} ${String(x.awarded).padStart(2)}/${x.marks}   ${ok ? 'correct' : `answered "${String(x.given || '(blank)').slice(0,34)}" — correct answer: ${x.correct}`}`);
    if (!ok) lost.push(id);
  }
});
if (lost.length) console.log(`\n  Marks lost on: ${lost.join(', ')}`);

console.log('\n\nWRITTEN PARTS — mark these against the schemes below');
console.log('='.repeat(62));
r.rows.filter(x => x.type === 'written').forEach(x => {
  const id = `Q${x.q}${x.part ? '(' + x.part + ')' : ''}`;
  console.log(`\n### ${id}  [${x.marks} marks]   ${x.words} words written`);
  if (x.question) console.log(`Question: ${String(x.question).replace(/<[^>]+>/g, '')}`);
  console.log('\nHIS ANSWER:');
  console.log((x.given && x.given.trim() ? x.given.trim() : '(left blank)').replace(/^/gm, '  '));
  console.log('\nMARKSCHEME:');
  x.scheme.forEach(s => console.log('  · ' + s));
  console.log('-'.repeat(62));
});
