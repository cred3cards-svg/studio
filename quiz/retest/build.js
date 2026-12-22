const fs=require('fs');
const paper=JSON.parse(JSON.stringify(require('./rt-questions.js')));

// Deterministic shuffle of every MCQ's options, so the key is never positional.
let seed=20261128;
const rnd=()=>{ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; };
let mcqs=0; const spread={0:0,1:0,2:0,3:0};
for(const sec of paper.sections) for(const q of sec.questions)
  for(const p of (q.parts||[q])){
    if(p.type!=='mcq') continue;
    const correct=p.options[p.answer];
    const idx=p.options.map((_,i)=>i);
    for(let i=idx.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [idx[i],idx[j]]=[idx[j],idx[i]]; }
    p.options=idx.map(i=>p.options[i]);
    p.answer=p.options.indexOf(correct);
    mcqs++; spread[p.answer]++;
  }
console.log(`shuffled ${mcqs} MCQs — correct option now lands at A/B/C/D:`, spread);
fs.writeFileSync('rt-built.json', JSON.stringify(paper));

const KEY="rk-retest-1";
const b=Buffer.from(JSON.stringify(paper),'utf8'), o=Buffer.alloc(b.length);
for(let i=0;i<b.length;i++) o[i]=b[i]^KEY.charCodeAt(i%KEY.length);
const t=fs.readFileSync('rt-template2.html','utf8');
if(!t.includes('__BANK__')) throw new Error('placeholder missing');
fs.writeFileSync('rt-index.html', t.split('__BANK__').join(o.toString('base64')));
const out=fs.readFileSync('rt-index.html','utf8');
console.log('built ib-index.html', (out.length/1024).toFixed(1)+'KB');
for(const probe of ['11010011','192.168.10.95','"scheme"','Markbands','transitive dependency']){
  console.log('  leak', JSON.stringify(probe)+':', out.includes(probe));
}
