// node inschat.js <spelcheck.json|-> <uit.json> [sec] [vanaf-id] [deel] : van welke inschattingen (geen vaste afspraak) is een afspraak te maken? (v784)
// Verzamelt robotbiedingen met herkomst 'i' uit echte spellen en uit nieuwe robotspellen, groepeert ze per soort bieding (laag/hoog/SA) en
// vergelijkt per hand alle andere biedingen op verdelingen die bij de bieding passen. Uitvoer: per soort hoe vaak, wat de robot deed en welk soort bod gemiddeld meer IMP oplevert.
// Een uitkomst is een aanwijzing, geen regel: eerst naast de systeemkaart en de gangbare theorie leggen, dan met duel.js toetsen, dan voorleggen aan Bas.
(async()=>{const [,,inn,out,sec='60',van='',deel='0']=process.argv,fs=require('fs');const raw=inn&&inn!=='-'?JSON.parse(fs.readFileSync(inn))||{}:{};
const recs=Object.entries(raw).filter(([id])=>id>van).map(([id,s])=>{try{const r=JSON.parse(s);return r.H.length===4&&new Set(r.H.flat()).size===52&&r.c.every(b=>/^([1-7][CDHSN]|pas|X|XX)$/.test(b))?Object.assign(r,{id}):null;}catch(e){return null;}}).filter(Boolean);
const {b,p}=await require('./open')(8765);
const R=await p.evaluate(async ([recs,sec,deel])=>{CT.apply('app');for(let i=0;i<deel;i++)Math.random();const T0=Date.now(),ms=sec*1000,G={};const V=(v,s)=>({we:sideVul(v,s%2),they:sideVul(v,1-s%2)});
 const soort=c=>c.map(x=>/^\d/.test(x)?x[0]+({C:'laag',D:'laag',H:'hoog',S:'hoog',N:'SA'})[x[1]]:x).join(' ');
 // wat voor bod is het, gezien vanuit de bieder?
 const label=(pre,x)=>{if(!/^\d/.test(x))return x;const n=pre.length,k=(q)=>pre.some((y,j)=>/^\d/.test(y)&&y[1]===x[1]&&(n-j)%4===q);return x[0]+' '+(x[1]==='N'?'SA':k(2)?'partners kleur':k(0)?'eigen kleur':k(1)||k(3)?'hun kleur':'nieuwe kleur');};
 const put=(H,dl,vul,c,i,bron)=>{const f=c.findIndex(x=>x!=='pas'),k=soort(c.slice(f,i)),g=G[k]||(G[k]={k,echt:0,sim:0,robot:{},L:[],alt:{},ids:[]});g[bron?'echt':'sim']++;if(bron&&g.ids.length<5)g.ids.push(bron);const l=label(c.slice(0,i),c[i]);g.robot[l]=(g.robot[l]||0)+1;if(g.L.length<40)g.L.push([H,dl,vul,c.slice(0,i),c[i]]);};
 let nb=0,ni=0;
 for(const r of recs){const S=r.sk||[];for(let i=0;i<r.c.length;i++){const s=(r.dl+i)%4;if((r.hu||[]).includes(s))continue;let k=r.bk&&r.bk[i]!=='?'?r.bk[i]:'';if(!k)try{const x=withSysObj(s%2?S[1]||S[0]:S[0],()=>brBidS(V(r.vul,s),makeHand(r.H[s]),r.c.slice(0,i),(r.dl-s+4)%4));k=x&&x.bid===r.c[i]?x.src:'';}catch(e){}nb++;if(k==='i'){ni++;put(r.H,r.dl,r.vul,r.c,i,r.id);}}}
 const echt={beurten:nb,inschatting:ni};let sim=0;
 while(Date.now()-T0<Math.min(ms*0.25,60000)){const H=CT.deal(),hs=H.map(makeHand),dl=sim%4,vul=['','NZ','OW','Allen'][(sim>>2)%4];sim++;const c=[];while(c.length<40&&!brDone(c)){const s=(dl+c.length)%4;const x=withSys(s%2===1,()=>brBidS(V(vul,s),hs[s],c,(dl-s+4)%4));let y=x&&x.bid||'pas';if(!bidLegal({calls:c,dealer:dl},y))y='pas';c.push(y);if(x&&x.src==='i'&&y===x.bid)put(H,dl,vul,c,c.length-1,'');}if(sim%50===0)await new Promise(r=>setTimeout(r));}
 const top=Object.values(G).sort((a,b)=>(b.echt*20+b.sim)-(a.echt*20+a.sim));
 for(const g of top){if(Date.now()-T0>ms)break;g.n=0;const t1=Date.now();for(const [H,dl,vul,pre,c] of g.L){if(Date.now()-T0>ms||g.n>=30||Date.now()-t1>ms/8)break;const s=(dl+pre.length)%4,q=CK.test(H[s],s,dl,vul,pre,c,CK.alts(pre,dl,c),12,1500);if(q.n<8)continue;g.n++;const seen={};q.r.forEach(z=>{const l=label(pre,z.a);if(seen[l])return;seen[l]=1;(g.alt[l]=g.alt[l]||[]).push([z.mu,c+' '+CK.str(H[s])]);});await new Promise(r=>setTimeout(r));}
  // gemiddelde per soort bod over de handen (een bod dat gelijk is aan dat van de robot telt 0)
  g.beste=Object.entries(g.alt).map(([l,x])=>({bod:l,gem:+(x.reduce((a,z)=>a+z[0],0)/x.length).toFixed(2),handen:x.length,vaakBeter:x.filter(z=>z[0]>0.5).length,vb:x.slice().sort((a,b)=>b[0]-a[0]).slice(0,2)})).filter(x=>x.handen>=4).sort((a,b)=>b.gem-a.gem).slice(0,3);delete g.alt;}
 top.forEach(g=>{delete g.L;delete g.alt;});return {echt,sim,soorten:top.length,top:top.filter(g=>g.n)};},[recs,+sec,+deel]);
fs.writeFileSync(out,JSON.stringify(R,null,1));console.log('echte beurten',R.echt.beurten,'waarvan inschatting',R.echt.inschatting,'| robotspellen',R.sim,'| soorten',R.soorten,'| getoetst',R.top.length);
for(const g of R.top.filter(g=>g.beste&&g.beste[0]).sort((a,b)=>b.beste[0].gem-a.beste[0].gem))console.log(g.k,'| echt',g.echt,'sim',g.sim,'| robot',JSON.stringify(g.robot),'| beste',g.beste.map(x=>x.bod+' '+x.gem+' ('+x.vaakBeter+'/'+x.handen+')').join(', '));
await b.close();})().catch(e=>{console.log(e.message);process.exit(1);});
