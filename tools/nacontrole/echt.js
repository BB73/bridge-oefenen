// node echt.js <spelcheck.json> <uit.json> [vanaf-datum] [deel] [delen]: echte spellen nakijken (elk bod en elke kaart van de robot)
// nu = wat de huidige versie doet; is dat al anders dan c, dan is de fout waarschijnlijk al opgelost
(async()=>{const [,,inn,out,van='',deel='0',delen='1']=process.argv;const fs=require('fs');const raw=JSON.parse(fs.readFileSync(inn))||{};
const recs=Object.entries(raw).map(([id,s])=>{try{const r=JSON.parse(s);const all=r.H.flat();return r.H.length===4&&r.H.every(h=>h.length===13)&&new Set(all).size===52&&all.every(c=>Number.isInteger(c)&&c>=0&&c<52)&&Array.isArray(r.c)&&r.c.every(b=>/^([1-7][CDHSN]|pas|X|XX)$/.test(b))&&String(r.d)>=van?Object.assign(r,{id}):null;}catch(e){return null;}}).filter(Boolean).filter((r,i)=>i%+delen===+deel);
const {b,p}=await require('./open')(8765);const res=[];
for(const r of recs){const x=await p.evaluate(async r=>{const F={id:r.id,v:r.v,d:r.d,src:r.src,c:r.c.join(' '),few:0,hits:[]};CT.apply('app');const S0=r.sk&&r.sk[0]||null,S1=r.sk&&r.sk[1]||null;
 if(S0)for(const k in S0)state[k]=S0[k];sysGlobals();oppSysOf=()=>S1;const cs=c=>'♠♥♦♣'[gSuit(c)]+'23456789TBVHA'[gRank(c)-2];
 const layouts=(st,seat,A,n,ms)=>{const kn=[0,1,2,3].map(q=>A.pl[q].slice());const see=[seat];if(st.played.length)see.push(0);if(seat===0)see.push(2);see.forEach(q=>kn[q]=A.H[q].slice());
  const used=new Set(kn.flat()),rest=[...Array(52).keys()].filter(c=>!used.has(c)),o=[],t0=Date.now();let tr=0;
  while(o.length<n&&Date.now()-t0<ms){tr++;for(let i=rest.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[rest[i],rest[j]]=[rest[j],rest[i]];}
   const X=kn.map(x=>x.slice());let bad=false;for(const c of rest){const q=[0,1,2,3].filter(q=>X[q].length<13&&!see.includes(q)&&!st.voids[q][gSuit(c)]);if(!q.length){bad=true;break;}q.sort((x,y)=>(13-X[y].length)*Math.random()-(13-X[x].length)*Math.random());X[q[0]].push(c);}if(bad)continue;
   const HB=[0,1,2,3].map(s=>X[(s+A.k)%4]),hs=HB.map(h=>makeHand(h));let ok=true;for(let i=0;i<A.calls.length&&ok;i++){const s=(A.dealer+i)%4;if((s+A.k)%4===seat)continue;ok=CK.bidAt(HB,hs,A.dealer,A.vul,A.calls.slice(0,i))===A.calls[i];}
   if(ok)o.push(X.map((x,q)=>x.filter(c=>!A.pl[q].includes(c))));}return o;};
 const evalL=(L,st,seat,legal,ref)=>{const D={};legal.forEach(c=>D[c]=[]);for(const h of L){const r=DDS.solveAll(h,st.trump,st.trick.length?st.trick[0].seat:seat,st.trick.map(t=>t.card),legal);if(legal.some(c=>r[c]<0))continue;legal.forEach(c=>D[c].push(r[c]-r[ref]));}
  return legal.filter(c=>c!==ref).map(c=>{const x=D[c],N=x.length||1,mu=x.reduce((p,q)=>p+q,0)/N,sd=Math.sqrt(x.reduce((p,q)=>p+(q-mu)**2,0)/N);return {c,mu,t:mu/(sd/Math.sqrt(N)+1e-9),N:x.length};}).sort((p,q)=>q.mu-p.mu);};
 const HB=r.H,hb=HB.map(h=>makeHand(h)),dealer=r.dl,vul=r.vul,calls=r.c,hu=r.hu||[];
 // bieden: zeef op dit spel, dan 24 en 60 nieuwe verdelingen
 const m={},base=[0,1].map(k=>CK.score(HB,dealer,vul,calls,m,k));const cand=[];
 for(let i=0;i<calls.length;i++){const s=(dealer+i)%4;if(hu.includes(s))continue;const sg=s%2?-1:1,pre=calls.slice(0,i);let g=0;for(const a of CK.alts(pre,dealer,calls[i]))g=Math.max(g,glImpOf(sg*(CK.score(HB,dealer,vul,CK.on(HB,hb,dealer,vul,pre.concat([a])),m,s%2)-base[s%2])));if(g>=5)cand.push({i,s,g});}
 for(const {i,s} of cand.sort((a,b)=>b.g-a.g).slice(0,3)){const pre=calls.slice(0,i),c=calls[i],q=CK.test(HB[s],s,dealer,vul,pre,c,CK.alts(pre,dealer,c),24,5000);if(q.n<16){F.few++;continue;}const w=q.r[0];if(w.mu<1.2)continue;const q2=CK.test(HB[s],s,dealer,vul,pre,c,[w.a],60,10000),z=q2.r[0];if(q2.n>=30&&z.mu>=1&&z.t>=2.5)F.hits.push({f:'bieden',i,seat:'NOZW'[s],hand:CK.str(HB[s]),c,nu:CK.bidAt(HB,hb,dealer,vul,pre),kw:(sideVul(vul,s%2)?'wij kwetsbaar':'wij niet')+', '+(sideVul(vul,1-s%2)?'zij kwetsbaar':'zij niet'),soort:CK.soort(pre,w.a),beter:w.a,mu:z.mu,t:z.t,n:q2.n});await new Promise(r=>setTimeout(r));}
 // spelen
 const ct=brContract(calls,dealer);if(!ct||!r.L||!r.L.length)return F;const k=(2-ct.decl+4)%4,H=[];for(let s=0;s<4;s++)H[(s+k)%4]=HB[s];const A={H,dealer,vul,calls,k,pl:[[],[],[],[]]};
 const st={hands:H.map(h=>h.slice()),trump:ct.trump,turn:3,trick:[],played:[],voids:[{},{},{},{}],defSuit:null,ns:0,ew:0,over:false,contract:ct.bid,level:ct.level,need:6+ct.level,dbl:ct.dbl,auc:{calls,dealer,k,vul,sys:(d,f)=>withSys(d===1,f)}};
 const mens=q=>{const real=(q-k+4)%4;return hu.includes(real)||(q%2===0&&(hu.includes(ct.decl)||hu.includes((ct.decl+2)%4)));};
 for(const c of r.L){const s=st.turn,legal=gLegal(st,s);if(!legal.includes(c)){F.stuk=st.played.length;break;}
  if(legal.length>1){const opp=((s-k+4)%4)%2===1;let nu=null;try{nu=withSys(opp,()=>s%2===0?gDeclAI(st,s):r.gd==='vuist'?gAI(st,s):gAIStrong(st,s));}catch(e){}
   if(!mens(s)){const q=DDS.solveAll(st.hands,st.trump,st.trick.length?st.trick[0].seat:s,st.trick.map(t=>t.card),legal);
    if(q[c]<Math.max(...legal.map(x=>q[x]))){const L=layouts(st,s,A,30,3000);if(L.length<12)F.few++;else{const w=evalL(L,st,s,legal,c)[0];if(w.mu>=0.3){const z=evalL(layouts(st,s,A,60,6000),st,s,[c,w.c],c)[0];if(z.N>=20&&z.mu>=0.25&&z.t>=2.5)F.hits.push({f:!st.played.length?'uitkomst':s%2?'tegenspel':'afspelen',slag:(st.played.length>>2)+1,ct:ct.bid,seat:'NOZW'[(s-k+4)%4],hand:CK.str(st.hands[s]),dummy:st.played.length?CK.str(st.hands[0]):'',trick:st.trick.map(t=>cs(t.card)).join(' '),c:cs(c),nu:nu==null?null:cs(nu),beter:cs(w.c),mu:+z.mu.toFixed(2),t:+z.t.toFixed(1),n:z.N});}}}}
   await new Promise(r=>setTimeout(r));}
  A.pl[s].push(c);gPlay(st,s,c);}
 return F;},r).catch(e=>({id:r.id,err:e.message.slice(0,200)}));res.push(x);}
fs.writeFileSync(out,JSON.stringify(res));const T={};res.forEach(x=>(x.hits||[]).forEach(h=>T[h.f]=(T[h.f]||0)+1));console.log('spellen',res.length,'meldingen',JSON.stringify(T),'te weinig verdelingen',res.reduce((a,x)=>a+(x.few||0),0),'fouten in script',res.filter(x=>x.err).length);await b.close();})().catch(e=>{console.log(e.message);process.exit(1);});
