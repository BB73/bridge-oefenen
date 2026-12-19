// node sample.js <preset> <regex on auction> [n] [badonly]
const {chromium}=require('playwright');const fs=require('fs');
const [base, rx, nn, badonly, extra]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(1500);await p.addScriptTag({content:fs.readFileSync('/tmp/ct/lib.js','utf8')});
const r=await p.evaluate(([base,rx,nn,badonly,extra])=>{ CT.apply(base); if(extra){ extra.split(",").forEach(k=>{ if(k.includes("=")){const [a,v]=k.split("="); state[a]=v;} else if(!state.card.includes(k)) state.card.push(k); }); sysGlobals(); } const re=new RegExp(rx); const out=[]; const fmt=h=>h.suits.map(a=>a.map(r=>'--23456789TBVHA'[r]).join('')||'-').join(' ')+' ('+h.hcp+')';
  for(let k=0;k<60000 && out.length<(+nn||6);k++){ const dealer=k%4, vul='geen'; const H=CT.deal(); const x=CT.sim(H, dealer, vul); const f=x.calls.findIndex(c=>c!=='pas'); const s=x.calls.slice(Math.max(f,0)).join(' ');
    if(!re.test(s)) continue; const ct=brContract(x.calls,dealer); if(badonly && ct){ const d=ct.decl, fit=ct.trump===4?99:x.hs[d].len[ct.trump]+x.hs[(d+2)%4].len[ct.trump], hc=x.hs[d].hcp+x.hs[(d+2)%4].hcp; if(!(fit<=6 || (ct.level>=6&&hc<29) || (ct.level>=4&&ct.level<6&&hc<21))) continue; }
    const lines=[s]; x.rec.forEach((r,i)=>{ if(r.illegal) return; }); let idx=0; x.rec.filter(r=>!r.illegal).forEach((r,i)=>{ if(i<f) return; lines.push('   '+'NOZW'[r.s]+' '+r.c.padEnd(3)+' '+fmt(x.hs[r.s])+'  '+r.why.replace(/<[^>]+>/g,'')+(r.unk?' [UNK]':'')); }); out.push(lines.join('\n')); }
  return out; },[base,rx,nn,badonly,extra]);
console.log(r.join('\n\n'));await b.close();})();
