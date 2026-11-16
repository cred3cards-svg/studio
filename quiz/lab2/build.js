const fs=require('fs');
const levels=require('./levels.source.js');
const KEY="rk-dbg-lab-2";
const b=Buffer.from(JSON.stringify(levels),'utf8'), o=Buffer.alloc(b.length);
for(let i=0;i<b.length;i++) o[i]=b[i]^KEY.charCodeAt(i%KEY.length);
const t=fs.readFileSync('template.html','utf8');
if(!t.includes('__BANK__')) throw new Error('placeholder missing');
fs.writeFileSync('index.html', t.split('__BANK__').join(o.toString('base64')));
const out=fs.readFileSync('index.html','utf8');
console.log('built v2-index.html', (out.length/1024).toFixed(1)+'KB');
for(const probe of ['"accept"','0.16666','Age accepted: urn','"line":[4]','REFERENCE","line']){
  console.log('  leak', JSON.stringify(probe)+':', out.includes(probe));
}
