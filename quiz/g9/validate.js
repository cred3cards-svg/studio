const {execFileSync}=require('child_process'); const fs=require('fs');
const paper=require('./g9-questions.js'), ref=require('./g9-refsol.js');

function runFn(src, fn, calls){
  fs.writeFileSync('_ib.json', JSON.stringify({src, fn, calls}));
  return JSON.parse(execFileSync('python3',['-I','_ibrun.py'],{encoding:'utf8'}));
}
// ---- marks arithmetic ----
let total=0, auto=0, examiner=0, qn=[];
for(const sec of paper.sections) for(const q of sec.questions){
  let sum=0;
  if(q.parts) for(const p of q.parts){ sum+=p.marks; (p.type==='written'?examiner:auto)!==undefined && (p.type==='written'? examiner+=p.marks : auto+=p.marks); }
  else { sum=q.marks; (q.type==='written'? examiner+=q.marks : auto+=q.marks); }
  if(sum!==q.marks) console.log(`!! Q${q.n}: parts sum to ${sum} but question says ${q.marks}`);
  total+=q.marks; qn.push(q.n);
}
console.log(`questions: ${qn.length} (Q${Math.min(...qn)}–Q${Math.max(...qn)})`);
console.log(`marks total: ${total}   auto-marked: ${auto}   examiner-marked: ${examiner}`);
if(total!==100) console.log('!! PAPER DOES NOT TOTAL 100');

// ---- code questions ----
for(const sec of paper.sections) for(const q of sec.questions){
  if(q.type!=='code') continue;
  const calls=q.tests.map(t=>t.args);
  const r=ref[q.fn];
  const good=runFn(r.good,q.fn,calls);
  const passes=good.results.map((res,i)=>{
    const t=q.tests[i];
    return res.ok && same(res.value,t.expect,t.tol||0) && !(t.immutable && res.mutated);
  });
  console.log(`\nQ${q.n} ${q.fn}()  reference solution: ${passes.every(Boolean)?'passes all '+passes.length:'*** FAILS ***'}`);
  if(good.fatal) console.log('   fatal:', good.fatal);
  passes.forEach((p,i)=>{ if(!p) console.log(`   !! test ${i+1} (${q.tests[i].label}) -> ${JSON.stringify(good.results[i])}`); });
  // starter must NOT pass
  const st=runFn(q.starter,q.fn,calls);
  const stN=st.results.filter((res,i)=>res.ok&&same(res.value,q.tests[i].expect,q.tests[i].tol||0)&&!(q.tests[i].immutable&&res.mutated)).length;
  console.log(`   starter code passes ${stN}/${q.tests.length} tests ${stN?'<- stub would score marks without the stub rule':'(clean)'}`);
  for(const [why,src] of Object.entries(r.bad)){
    const b=runFn(src,q.fn,calls);
    const bad=(res,i)=>!res.ok||!same(res.value,q.tests[i].expect,q.tests[i].tol||0)||(q.tests[i].immutable&&res.mutated);
    const caught=b.fatal || b.results.some(bad);
    const firstFail=b.results.findIndex(bad);
    console.log(`   wrong solution "${why}": ${caught?'CAUGHT by test '+(firstFail+1):'*** NOT CAUGHT ***'}`);
  }
}
function same(a,b,tol){
  if(typeof a==='number'&&typeof b==='number') return Math.abs(a-b)<=(tol||0);
  if(a&&b&&typeof a==='object'&&typeof b==='object'){
    const ka=Object.keys(a),kb=Object.keys(b);
    if(ka.length!==kb.length) return false;
    return ka.every(k=>k in b && same(a[k],b[k],tol));
  }
  return a===b;
}
