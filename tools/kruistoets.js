// Kruistoets: elke biedoefening door de biedrobot (= biedadvies Heel spel). Start eerst: python3 -m http.server 8765
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('process.env.URL||"http://localhost:8765/index.html"');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const out=[];const base=state.card.slice();
 for(const conv of BIDDABLE){ let n=0,ok=0,skip=0,err=0,ex=[];
  state.card=Array.from(new Set(base.concat([conv])));
  for(let t=0;t<60;t++){ let q; try{q=newQuestion(conv,0);}catch(e){err++;continue;}
   if(!q||!q.auction||!q.me||typeof q.answer!=='string'||!/^([1-7][CDHSN]|pas|X|XX)$/.test(q.answer)){skip++;continue;}
   const calls=q.auction.calls.slice(); const dealer=((-calls.length)%4+4)%4; let a;
   try{a=brBidV({we:false,they:false},q.me,calls,dealer);}catch(e){err++;continue;}
   n++; if(a&&a.bid===q.answer) ok++; else if(ex.length<3) ex.push(calls.join('-')+' | hand '+q.me.hcp+'p '+q.me.len.join('')+' | oefening '+q.answer+' / robot '+(a&&a.bid)+' ('+(a&&a.why||'').slice(0,70)+')');
  }
  out.push({conv,n,ok,skip,err,ex});}
 state.card=base; return out;});
let tn=0,tok=0;
for(const x of r){tn+=x.n;tok+=x.ok;console.log(x.conv.padEnd(12),'getoetst',String(x.n).padStart(3),'gelijk',String(x.n?Math.round(100*x.ok/x.n):'-').padStart(3)+'%','skip',x.skip,'err',x.err);x.ex.forEach(e=>console.log('    ',e));}
console.log('TOTAAL',tn,tok,Math.round(100*tok/tn)+'%');
await b.close();})();
