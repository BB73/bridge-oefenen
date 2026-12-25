// Kruistoets: elke biedoefening door de biedrobot (= biedadvies Heel spel), met het vangnet brUnk. Start eerst: python3 -m http.server 8765
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const oppFix=(q,fn)=>{ const k=String(q.d&&q.d.kind||''), mu=q.conv==='tegenmulti', nd=q.conv==='ntx'||q.conv==='rubensohl'&&/^x/.test(k), add=q.conv==='rubensohl'&&/^c-multi/.test(k)?'mlandy':q.conv==='rubensohl'&&/^c-landy/.test(k)?'landy':null; if(!add&&!mu&&!nd) return fn(); const o=state.oppSys, c=STDSYS.card.slice(); state.oppSys='std'; STDSYS.card.length=0; state.card.forEach(x=>{ if(!(nd&&x==='dont')) STDSYS.card.push(x); }); /*v694: de oefening zegt 'doubleert voor straf': tegenpartij zonder DONT*/ if(add) STDSYS.card.push(add); if(mu) STDSYS._multi=true; try{ return fn(); } finally{ state.oppSys=o; delete STDSYS._multi; STDSYS.card.length=0; c.forEach(x=>STDSYS.card.push(x)); } };newQuestion.ruw=true; const out=[];const base=state.card.slice();
 for(const conv of BIDDABLE){ let n=0,ok=0,cG=0,cF=0,miss=0;
  state.card=Array.from(new Set(base.concat(['antw2','wet'].includes(conv)?[conv,'zwak2h']:conv==='openen'?[conv,'zwak2a']:[conv]))).filter(k=>k===conv||!((['dont','cappelletti','landy','mlandy'].includes(conv)&&['dont','cappelletti','landy','mlandy'].includes(k))||(['rkcb','blackwood','gerber'].includes(conv)&&['rkcb','blackwood'].includes(k))||BID_EXCL.some(g=>g.includes(conv)&&g.includes(k)))); state.d2 = conv==='multi' ? 'multi' : conv==='benji' ? 'benji' : 'zwak'; D2 = state.d2; MULTI = isMultiV(D2); SYS.muiderberg = state.card.includes('muiderberg'); SYS.inverted = state.card.includes('inverted'); SYS.z2h = state.card.includes('zwak2h'); SYS.acol = state.card.includes('acol2');
  for(let t=0;t<80;t++){ let q; try{q=newQuestion(conv,1+Math.floor(Math.random()*4),'alles');}catch(e){continue;}
   if(q&&q.conv==='wet'&&/^D/.test(String(q.d&&q.d.kind||''))) continue; /*skipInfo: het aantal down staat alleen in de vraagtekst*/ if(!q||!q.auction||!q.me||typeof q.answer!=='string'||!/^([1-7][CDHSN]|pas|X|XX)$/.test(q.answer)) continue;
   const calls=q.auction.calls.slice(); const dealer=((-calls.length)%4+4)%4; let a,u;
   try{a=oppFix(q,()=>brBidV(q.vul||{we:false,they:false},q.me,calls,dealer));u=brUnk(q.me,calls,dealer);}catch(e){console.log(e.message);continue;}
   n++; const same=a&&(a.bid===q.answer||(q.accept||[]).includes(a.bid)); if(same){ok++; if(u)cF++;} else { if(u) cG++; else miss++; }
  }
  out.push({conv,n,ok,cG,cF,miss});}
 state.card=base; return out;});
let T={n:0,ok:0,cG:0,cF:0,miss:0};
for(const x of r){for(const k in T)T[k]+=x[k];console.log(x.conv.padEnd(12),'n',x.n,'gelijk',x.ok,'| verschil opgevangen',x.cG,'niet opgevangen',x.miss,'| onnodig stil',x.cF);}
console.log('TOTAAL',JSON.stringify(T));
await b.close();})();
