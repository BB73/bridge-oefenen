const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(1500);await p.addScriptTag({content:fs.readFileSync('/tmp/ct/lib.js','utf8')});
const res=await p.evaluate(()=>{ const R=[]; const bases=Object.keys(PRESETS);
  for(const base of bases){ CT.apply(base); R.push({cfg:'preset:'+base, card:state.card.join(','), r:CT.run(1500)}); }
  WZ_Q.forEach((q,qi)=>{ if(q.b==='uit') return;
    // kies een basis waarop de vraag zichtbaar is
    let base=bases.find(bs=>{ wzStart(bs); const d=WZ.d; if(q.k && CONVS[q.k] && BIDDABLE.includes(q.k) && !d.card.includes(q.k)) d.card.push(q.k); wzFix(d); return !q.show || q.show(d); }) || 'app'; WZ=null;
    q.o.forEach((o,oi)=>{ CT.apply(base, qi, oi); const r1=CT.run(300); let r2=null; if(q.ex && q.ex.length) r2=CT.run(120, q.ex, 6000);
      R.push({cfg:q.n+' = '+(o.s||o.l), base, ex:(q.ex||[]).join(' '), card:state.card.join(','), r:r1, rx:r2}); }); });
  return R; });
fs.writeFileSync('/tmp/ct/res.json', JSON.stringify(res));console.log('configs',res.length);await b.close();})();
