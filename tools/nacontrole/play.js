// node play.js <port> <uit> <sec> <gewoon|sterk>
(async()=>{const [,,port,out,sec,mode]=process.argv;const fs=require('fs');const {b,p}=await require('./open')(+port);
const r=await p.evaluate(async ([sec,mode])=>{const T0=Date.now(),R={games:0,mode,few:0};for(const f of ['uitkomst','tegenspel','afspelen'])R[f]={dec:0,cost:0,tested:0,hits:[]};CT.apply('app');
 // andere handen verdelen die kloppen met de bieding, de gespeelde kaarten en de renonces
 const layouts=(st,seat,A,n,ms)=>{const kn=[0,1,2,3].map(q=>A.pl[q].slice());const see=[seat];if(st.played.length)see.push(0);if(seat===0)see.push(2);see.forEach(q=>kn[q]=A.H[q].slice());
  const used=new Set(kn.flat()),rest=[...Array(52).keys()].filter(c=>!used.has(c)),o=[],t0=Date.now();let tr=0;
  while(o.length<n&&Date.now()-t0<ms){tr++;for(let i=rest.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[rest[i],rest[j]]=[rest[j],rest[i]];}
   const X=kn.map(x=>x.slice());let bad=false;for(const c of rest){const q=[0,1,2,3].filter(q=>X[q].length<13&&!see.includes(q)&&!st.voids[q][gSuit(c)]);if(!q.length){bad=true;break;}q.sort((x,y)=>(13-X[y].length)*Math.random()-(13-X[x].length)*Math.random());X[q[0]].push(c);}if(bad)continue;
   const HB=[0,1,2,3].map(s=>X[(s+A.k)%4]),hs=HB.map(h=>makeHand(h));let ok=true;for(let i=0;i<A.calls.length&&ok;i++){const s=(A.dealer+i)%4;if((s+A.k)%4===seat)continue;ok=CK.bidAt(HB,hs,A.dealer,A.vul,A.calls.slice(0,i))===A.calls[i];}
   if(ok)o.push(X.map((x,q)=>x.filter(c=>!A.pl[q].includes(c))));}return o;};
 const evalL=(L,st,seat,legal,ref)=>{const D={};legal.forEach(c=>D[c]=[]);for(const h of L){const r=DDS.solveAll(h,st.trump,st.trick.length?st.trick[0].seat:seat,st.trick.map(t=>t.card),legal);if(legal.some(c=>r[c]<0))continue;legal.forEach(c=>D[c].push(r[c]-r[ref]));}
  return legal.filter(c=>c!==ref).map(c=>{const x=D[c],N=x.length||1,mu=x.reduce((p,q)=>p+q,0)/N,sd=Math.sqrt(x.reduce((p,q)=>p+(q-mu)**2,0)/N);return {c,mu,t:mu/(sd/Math.sqrt(N)+1e-9),N:x.length};}).sort((p,q)=>q.mu-p.mu);};
 const cs=c=>'♠♥♦♣'[gSuit(c)]+'23456789TBVHA'[gRank(c)-2];
 while(Date.now()-T0<sec*1000){const HB=CT.deal(),hb=HB.map(h=>makeHand(h)),dealer=Math.random()*4|0,vul=['','NZ','OW','Allen'][Math.random()*4|0],calls=CK.on(HB,hb,dealer,vul,[]),ct=brContract(calls,dealer);if(!ct)continue;
  const k=(2-ct.decl+4)%4,H=[];for(let s=0;s<4;s++)H[(s+k)%4]=HB[s];const A={H,dealer,vul,calls,k,pl:[[],[],[],[]]};
  const st={hands:H.map(h=>h.slice()),trump:ct.trump,turn:3,trick:[],played:[],voids:[{},{},{},{}],defSuit:null,ns:0,ew:0,over:false,contract:calls.filter(c=>/^\d/.test(c)).pop(),need:6+ct.level,dbl:ct.dbl,auc:{calls,dealer,k,vul,sys:(d,f)=>f()}};R.games++;
  while(!st.over){if(Date.now()-T0>sec*1000)break;const s=st.turn,legal=gLegal(st,s);let c=legal[0];if(legal.length>1){c=withSys(s%2===1,()=>s%2===0?gDeclAI(st,s):mode==='sterk'?gAIStrong(st,s):gAI(st,s));
    const f=!st.played.length?'uitkomst':s%2?'tegenspel':'afspelen',F=R[f];F.dec++;
    const r=DDS.solveAll(st.hands,st.trump,st.trick.length?st.trick[0].seat:s,st.trick.map(t=>t.card),legal);const mx=Math.max(...legal.map(x=>r[x]));
    if(r[c]<mx){F.cost++;const L=layouts(st,s,A,30,5000);if(L.length<12)R.few++;else{F.tested++;const w=evalL(L,st,s,legal,c)[0];if(w.mu>=0.3){const z=evalL(layouts(st,s,A,60,10000),st,s,[c,w.c],c)[0];if(z.N>=20&&z.mu>=0.25&&z.t>=2.5)F.hits.push({calls:calls.join(' '),ct:st.contract,slag:(st.played.length>>2)+1,seat:'NOZW'[s],hand:CK.str(st.hands[s]),dummy:CK.str(st.hands[0]),trick:st.trick.map(t=>cs(t.card)).join(' '),c:cs(c),beter:cs(w.c),mu:+z.mu.toFixed(2),t:+z.t.toFixed(1),n:z.N});}}}
    await new Promise(r=>setTimeout(r));}
   A.pl[s].push(c);gPlay(st,s,c);}
 }return R;},[+sec,mode]);fs.writeFileSync(out,JSON.stringify(r));await b.close();})().catch(e=>{console.log(e.message);process.exit(1);});
