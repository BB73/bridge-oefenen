const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(1500);await p.addScriptTag({content:fs.readFileSync('/tmp/ct/lib.js','utf8')});
const res=await p.evaluate(()=>{ const R={}; for(const base of Object.keys(PRESETS)){ CT.apply(base); const o=CT.outcome(4000); for(const [t,v] of Object.entries(o.T)){ const g=R[t]||(R[t]={n:0,bad:0,why:{},ex:[],cfg:{}}); g.n+=v.n; g.bad+=v.bad; for(const w in v.why) g.why[w]=(g.why[w]||0)+v.why[w]; if(v.bad) g.cfg[base]=v.bad+'/'+v.n; if(g.ex.length<3) g.ex.push(...v.ex.slice(0,3-g.ex.length)); } } return R; });
fs.writeFileSync('/tmp/ct/out.json', JSON.stringify(res));
const rows=Object.entries(res).filter(([t,v])=>v.n>=30).map(([t,v])=>[t,v,v.bad/v.n]).sort((a,b)=>b[2]-a[2]);
for(const [t,v,r] of rows.slice(0,45)) console.log((100*r).toFixed(1)+'%', v.bad+'/'+v.n, t, JSON.stringify(v.why), '\n    ', v.ex[0]||'', '\n    cfg', JSON.stringify(v.cfg));
await b.close();})();
