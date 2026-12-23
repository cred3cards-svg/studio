#!/usr/bin/env node
// Mark an IB Computer Science SL mock paper result code.
//   node mark-ib.js <resultCode>
//
// Reports on ATTEMPTED work only. Unanswered parts are listed separately and are
// never counted as marks lost, so a partly-finished paper gives a fair picture.
const zlib = require('zlib');

const raw = (process.argv[2] || '').trim();
if (!raw) { console.error('usage: node mark-ib.js <resultCode>'); process.exit(1); }
let json;
try {
  if (raw.startsWith('G1:')) json = zlib.gunzipSync(Buffer.from(raw.slice(3), 'base64')).toString('utf8');
  else if (raw.startsWith('G0:')) json = Buffer.from(raw.slice(3), 'base64').toString('utf8');
  else json = Buffer.from(raw, 'base64').toString('utf8');
} catch (e) { console.error('That is not an IB paper result code (those start G1: or G0:).'); process.exit(1); }
const r = JSON.parse(json);
const plain = s => String(s)
  .replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
  .replace(/&middot;/g, '·').replace(/&mdash;/g, '—').replace(/\s+/g, ' ').trim();


const blank = x => {
  if (x.type === 'code'){
    if (x.stub) return true;
    const body = String(x.given || '').replace(/\s/g, '')
      .replace(/#Yourcodehere/i, '').replace(/def\w+\([^)]*\):/, '').replace(/return(\{\}|0)/, '');
    return !body.length;
  }
  if (x.type === 'mcq') return x.given === null || x.given === undefined || x.given === '';
  return !String(x.given || '').trim().length;
};

const attempted = r.rows.filter(x => !blank(x));
const skipped   = r.rows.filter(x =>  blank(x));
const objAtt    = attempted.filter(x => x.type !== 'written');
const wriAtt    = attempted.filter(x => x.type === 'written');

const objGot = objAtt.reduce((a, x) => a + (x.awarded || 0), 0);
const objMax = objAtt.reduce((a, x) => a + x.marks, 0);
const wriMax = wriAtt.reduce((a, x) => a + x.marks, 0);
const skipMarks = skipped.reduce((a, x) => a + x.marks, 0);
const when = r.end ? new Date(r.end).toISOString().replace('T', ' ').slice(0, 16) + ' UTC' : 'unknown';
const pct = objMax ? Math.round(objGot / objMax * 100) : null;

console.log(`${r.name} — ${r.paper}`);
const span = r.mins > 600
  ? `spent over ${Math.round(r.mins/1440)} day(s) of wall-clock — the paper was left open between sittings, so this is NOT time on task`
  : `about ${r.mins} min`;
console.log(`Submitted ${when} · ${span} · ${r.pastes} paste attempt(s)`);
if (!r.pyOk) console.log('NOTE: Python did not load on his device, so programming answers were not auto-checked.');
console.log('');
console.log(`PARTIAL PAPER — reporting on what he attempted, not out of ${r.autoMax + r.examinerMax}.`);
console.log(`  Attempted   ${attempted.length} of ${r.rows.length} parts  (${objMax + wriMax} of ${r.autoMax + r.examinerMax} marks)`);
console.log(`  Not reached ${skipped.length} parts  (${skipMarks} marks) — not counted against him`);
console.log('');
if (objMax) console.log(`  Objective + programming he attempted : ${objGot}/${objMax}   (${pct}%)`);
if (wriMax) console.log(`  Written he attempted, for the examiner: ${wriMax} marks across ${wriAtt.length} part(s)`);
console.log('');

if (objAtt.length){
  console.log('WHAT HE ANSWERED — objective and programming');
  console.log('-'.repeat(62));
  objAtt.forEach(x => {
    const id = `Q${x.q}${x.part ? '(' + x.part + ')' : ''}`;
    if (x.type === 'code'){
      const tag = x.stub ? 'left as the starter code — no marks'
        : x.fatal ? `DID NOT RUN — ${x.fatal}` : `${x.testsPassed}/${x.testsTotal} tests passed`;
      console.log(`  ${id.padEnd(8)} ${String(x.awarded).padStart(2)}/${x.marks}   ${tag}`);
      if (!x.fatal && x.testsPassed < x.testsTotal)
        x.labels.forEach((l, i) => { if (i >= x.testsPassed) console.log(`           · still failing: ${l}`); });
    } else {
      const ok = x.awarded === x.marks;
      console.log(`  ${id.padEnd(8)} ${String(x.awarded).padStart(2)}/${x.marks}   ${ok ? 'correct'
        : `he put "${plain(x.givenText !== undefined ? x.givenText : x.given).slice(0, 46)}" — correct answer: ${plain(x.correct)}`}`);
    }
  });
  const dropped = objAtt.filter(x => x.awarded < x.marks).map(x => `Q${x.q}${x.part ? '(' + x.part + ')' : ''}`);
  console.log(dropped.length ? `\n  Dropped marks on: ${dropped.join(', ')}` : '\n  Everything he attempted here was correct.');
}

if (skipped.length){
  console.log('\n\nNOT REACHED');
  console.log('-'.repeat(62));
  console.log('  ' + skipped.map(x => `Q${x.q}${x.part ? '(' + x.part + ')' : ''} [${x.marks}]`).join(', '));
}

if (wriAtt.length){
  console.log('\n\nWRITTEN ANSWERS HE GAVE — mark against the schemes');
  console.log('='.repeat(62));
  wriAtt.forEach(x => {
    const id = `Q${x.q}${x.part ? '(' + x.part + ')' : ''}`;
    console.log(`\n### ${id}  [${x.marks} marks]   ${x.words} words`);
    if (x.question) console.log(`Question: ${plain(x.question)}`);
    console.log('\nHIS ANSWER:');
    console.log(x.given.trim().replace(/^/gm, '  '));
    console.log('\nMARKSCHEME:');
    x.scheme.forEach(s => console.log('  · ' + s));
    console.log('-'.repeat(62));
  });
}
