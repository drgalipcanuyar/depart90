const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict'), path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const source=html.split('// MODEL_START')[1].split('// MODEL_END')[0];
const calc=vm.runInNewContext(source+'\ncalculate');
const info=JSON.parse(fs.readFileSync(path.join(__dirname,'model_info.json'),'utf8'));
let n=0;
for(const ecog of [0,2,3]) for(let m=0;m<128;m++){
 const b=Array.from({length:7},(_,i)=>(m>>i)&1);
 const r=calc({ecog,alb:b[0]?31.99:32,crp:b[1]?80:79.99,ldh:b[2]?250.01:250,nlr:b[3]?5:4.99,pd:b[4],mets:b[5],complaint:b[6]});
 const expected=ecog+2*b[0]+b.slice(1).reduce((x,y)=>x+y,0);
 assert.equal(r.score,expected);assert.equal(r.group,expected<=3?'Low':expected<=6?'Intermediate':'High');assert.ok(Math.abs(r.risk-info.risk_lookup[expected])<1e-12);n++;
}
const good={ecog:0,alb:32,crp:80,ldh:250,nlr:5,pd:0,mets:0,complaint:0};
for(const bad of [{alb:NaN},{crp:-1},{ldh:0},{nlr:-1},{ecog:1},{pd:undefined},{mets:null},{complaint:2}])assert.throws(()=>calc({...good,...bad}));
console.log(`${n} score combinations passed, including threshold boundaries; 8 invalid inputs rejected.`);
