// node scan.js <port> <uit> <sec> [tussen]: met 'tussen' alleen biedingen waarin beide kanten meedoen, en alleen de biedbeurten vanaf het tussenbod.
// robotspellen; per bod de alternatieven op dit spel (zeef), dan op 24 en bevestigd op 60 verse verdelingen
(async()=>{const [,,port,out,sec,mode='']=process.argv;const fs=require('fs');const {b,p}=await require('./open')(+port);
const r=await p.evaluate(async ([sec,mode])=>{const T0=Date.now(),R={games:0,bids:0,cand:0,tested:0,few:0,hits:[],ms1:0};CT.apply('app');
 while(Date.now()-T0<sec*1000){const H=CT.deal(),hs=H.map(h=>makeHand(h)),dealer=Math.random()*4|0,vul=['','NZ','OW','Allen'][Math.random()*4|0];const t1=Date.now();
  const calls=CK.on(H,hs,dealer,vul,[]);const fb=calls.findIndex(c=>c!=='pas'),ib=calls.findIndex((c,j)=>c!=='pas'&&(j-fb)%2!==0);if(mode==='tussen'&&(fb<0||ib<0))continue;const from=mode==='tussen'?ib:0,m={},base=CK.score(H,dealer,vul,calls,m);R.games++;let best=null;
  for(let i=from;i<calls.length;i++){const s=(dealer+i)%4,sg=s%2===0?1:-1,pre=calls.slice(0,i);R.bids++;
   for(const a of CK.alts(pre,dealer,calls[i])){const g=glImpOf(sg*(CK.score(H,dealer,vul,CK.on(H,hs,dealer,vul,pre.concat([a])),m)-base));if(g>=5&&(!best||g>best.g)&&hs[s].hcp>=5)best={g,i,s,a};}}
  R.ms1+=Date.now()-t1;await new Promise(r=>setTimeout(r));if(!best)continue;R.cand++;
  const {i,s}=best,pre=calls.slice(0,i),c=calls[i];const q=CK.test(H[s],s,dealer,vul,pre,c,CK.alts(pre,dealer,c),24,8000);if(q.n<16){R.few++;continue;}R.tested++;
  const w=q.r[0];if(w.mu<1.2)continue;const q2=CK.test(H[s],s,dealer,vul,pre,c,[w.a],60,20000);const z=q2.r[0];
  if(q2.n>=30&&z.mu>=1&&z.t>=2.5)R.hits.push({nu:(()=>{try{return withSys(s%2===1,()=>brBidV({we:sideVul(vul,s%2),they:sideVul(vul,1-s%2)},hs[s],pre,(dealer-s+4)%4)).why;}catch(e){return '';}})(),calls:calls.join(' '),dealer,vul,i,c,a:w.a,mu:z.mu,t:z.t,n:q2.n,h:CK.str(H[s]),hcp:hs[s].hcp,p:CK.str(H[(s+2)%4])});await new Promise(r=>setTimeout(r));}
 return R;},[+sec,mode]);fs.writeFileSync(out,JSON.stringify(r));await b.close();})();
