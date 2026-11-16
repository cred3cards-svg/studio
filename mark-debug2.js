#!/usr/bin/env node
// Mark a Debug Lab II result code.
//   node mark-debug2.js <resultCode>
// Reads the level bank out of index.html, so no plaintext answer key is stored.
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const KEY = 'rk-dbg-lab-2';
const CATNAME = { TYPE:'Type', INDEX:'Index', ZERO:'Div/zero', ARITH:'Arithmetic', COMPARE:'Comparison',
                  REFERENCE:'Reference', CONTROL:'Control flow', NAME:'Name', SYNTAX:'Syntax' };

function reveal(b64){
  const bin = Buffer.from(b64, 'base64'), out = Buffer.alloc(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin[i] ^ KEY.charCodeAt(i % KEY.length);
  return JSON.parse(out.toString('utf8'));
}
const page = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const BANK = reveal(page.match(/var BANK_B64 = "([^"]+)"/)[1]);

const raw = (process.argv[2] || '').trim();
if (!raw) { console.error('usage: node mark-debug2.js <resultCode>'); process.exit(1); }
let json;
try {
  if (raw.startsWith('E1:')) json = zlib.gunzipSync(Buffer.from(raw.slice(3), 'base64')).toString('utf8');
  else if (raw.startsWith('E0:')) json = Buffer.from(raw.slice(3), 'base64').toString('utf8');
  else json = Buffer.from(raw, 'base64').toString('utf8');
} catch (e) { console.error('That is not a Debug Lab II result code (those start E1: or E0:).'); process.exit(1); }
const r = JSON.parse(json);
if (r.kind !== 'debuglab2') console.error(`warning: this code says kind="${r.kind}"\n`);

// 3 trace + 2 category + 2 line + 5 repair = 12 per level
const repairPts = row => row.skipped || !row.passed ? 0 : Math.max(2, 6 - row.attempts);
let tr = 0, ca = 0, li = 0, rp = 0, fixed = 0, skipped = 0, attempts = 0;
const rows = r.rows.map((row, i) => {
  const t = row.traceOk ? 3 : 0, c = row.catOk ? 2 : 0, l = row.lineOk ? 2 : 0, p = repairPts(row);
  tr += t; ca += c; li += l; rp += p;
  if (row.passed) fixed++;
  if (row.skipped) skipped++;
  attempts += row.attempts;
  return { n: i + 1, row, t, c, l, p, total: t + c + l + p };
});
const score = tr + ca + li + rp, max = r.rows.length * 12, pct = Math.round(score / max * 100);
const grade = pct >= 90 ? 'A*' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : pct >= 50 ? 'D' : pct >= 40 ? 'E' : 'U';
const when = r.end ? new Date(r.end).toISOString().replace('T',' ').slice(0,16) + ' UTC' : 'unknown';

console.log(`${r.name} — Debug Lab II`);
console.log(`${score}/${max}  (${pct}%, grade ${grade})`);
console.log(`Submitted ${when} · about ${r.mins} min · ${fixed}/${r.rows.length} repaired · ${skipped} skipped · ${attempts} total attempts · ${r.pastes} paste attempt(s)\n`);
console.log(`Trace (predicting what the broken code really does)   ${tr / 3}/${r.rows.length}   ${tr}/${r.rows.length * 3}`);
console.log(`Diagnosis — error type                                ${ca / 2}/${r.rows.length}   ${ca}/${r.rows.length * 2}`);
console.log(`Diagnosis — fault line                                ${li / 2}/${r.rows.length}   ${li}/${r.rows.length * 2}`);
console.log(`Repair                                                ${rp}/${r.rows.length * 5}\n`);

console.log('Level by level');
console.log('   #  trace  type            line        repair       pts  title');
rows.forEach(({ n, row, t, c, l, p, total }) => {
  const type = row.catOk ? `ok (${CATNAME[row.catRight]})` : `${CATNAME[row.catGiven] || '—'}→${CATNAME[row.catRight]}`;
  const ln = row.lineOk ? `ok (${row.lineGiven})` : `${row.lineGiven ?? '—'}→${(row.lineRight || []).join(' or ')}`;
  const rep = row.skipped ? 'skipped' : row.passed ? `${row.attempts} att` : 'not fixed';
  console.log(`  ${String(n).padStart(2)}  ${(t ? ' ok  ' : ' --  ')}  ${type.padEnd(15)} ${ln.padEnd(11)} ${rep.padEnd(12)} ${String(total).padStart(2)}  ${row.title}`);
});

const badTrace = rows.filter(x => !x.row.traceOk);
if (badTrace.length){
  console.log('\nTrace questions he got wrong');
  badTrace.forEach(x => {
    console.log(`  L${x.n} ${x.row.title}`);
    console.log(`     asked:  ${x.row.traceQ}`);
    console.log(`     said:   ${x.row.traceGiven || '(blank)'}`);
    console.log(`     really: ${x.row.traceRight}`);
  });
}
const weakType = rows.filter(x => !x.row.catOk), weakLine = rows.filter(x => !x.row.lineOk);
const hard = rows.filter(x => x.row.attempts > 2 || x.row.skipped || !x.row.passed);
console.log('\nWhere he struggled');
if (!weakType.length && !weakLine.length && !hard.length && !badTrace.length) console.log('  Nowhere — clean run.');
if (weakType.length) console.log('  Misread the error type on: ' + weakType.map(x => `L${x.n} (said ${CATNAME[x.row.catGiven] || '—'}, was ${CATNAME[x.row.catRight]})`).join(', '));
if (weakLine.length) console.log('  Wrong fault line on: ' + weakLine.map(x => `L${x.n} (said ${x.row.lineGiven ?? '—'}, was ${(x.row.lineRight || []).join(' or ')})`).join(', '));
if (hard.length) console.log('  Hardest to repair: ' + hard.map(x => `L${x.n} ${x.row.title} (${x.row.skipped ? 'skipped' : x.row.passed ? x.row.attempts + ' attempts' : 'never fixed'})`).join(', '));

console.log('\n' + '-'.repeat(62));
console.log('HIS FINAL CODE PER LEVEL');
console.log('-'.repeat(62));
r.rows.forEach((row, i) => {
  console.log(`\n### L${i + 1} ${row.title} — ${row.skipped ? 'SKIPPED' : row.passed ? 'repaired' : 'NOT FIXED'}`);
  console.log(row.code.split('\n').map((l, k) => String(k + 1).padStart(3) + ' | ' + l).join('\n'));
});
