// Kruistoets tegenpartij: vragen gemaakt met kaart P als eigen kaart; antwoord van de robot op de plaats van de tegenstanders (withSys) terwijl jullie kaart een andere is.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:'+(process.env.PORT||8765)+'/index.html');await p.waitForTimeout(1500);
const N=+process.env.N||25;
const r=await p.evaluate(([N,ONLY,CONV])=>{
 const glob=()=>{ RKC=state.rkc||'1430'; MUIDL=state.muidl||'kw'; ACOLD=!!state.acold; RKH=state.rkh||'aantal'; FKF=state.fkf||'gf'; HEREN=state.heren||'5sa'; D2=state.d2||'zwak'; MULTI=isMultiV(D2); NT5=!!state.nt5; BASE=state.base||'5h3'; PUP1=state.pup1||'3c'; C2=state.c2||'std'; W2=state.w2||'ogust'; n2Set();
   SYS.muiderberg=state.card.includes('muiderberg'); SYS.inverted=state.card.includes('inverted'); SYS.z2h=state.card.includes('zwak2h'); SYS.acol=state.card.includes('acol2'); };
 newQuestion.ruw=true; const snap=JSON.stringify(state);
 const own=id=>{ const P=PRESETS[id]; const keep=JSON.parse(snap); for(const k of Object.keys(state)) delete state[k]; Object.assign(state, keep, JSON.parse(JSON.stringify(P.opts))); state.card=CARDKEYS.filter(k=>P.card.includes(k)); state.oppSys='eigen'; glob(); };
 const ids=Object.keys(PRESETS).filter(k=>!ONLY.length||ONLY.includes(k)), out=[];
 for(const opp of ids){ const us = opp==='app' ? 'nbb' : 'app';
   own(opp); const convs=BIDDABLE.filter(c=>(state.card.includes(c)||c==='openen')&&(!CONV.length||CONV.includes(c))); const Q=[];
   for(const conv of convs){ for(let t=0;t<N;t++){ let q; try{ q=newQuestion(conv,1+Math.floor(Math.random()*4),'alles'); }catch(e){continue;}
     if(!q||!q.auction||!q.me||typeof q.answer!=='string'||!/^([1-7][CDHSN]|pas|X|XX)$/.test(q.answer)) continue; if(q.conv==='wet'&&/^D/.test(String(q.d&&q.d.kind||''))) continue;
     const calls=q.auction.calls.slice(), dealer=((-calls.length)%4+4)%4, vul=q.vul||{we:false,they:false};
     let a=null; const kd=String(q.d&&q.d.kind||''), tm=q.conv==='tegenmulti'||q.conv==='rubensohl'||(['stayman','jacoby','puppet1'].includes(q.conv)&&calls[1]==='2C'), ad=q.conv==='rubensohl'&&/^c-multi/.test(kd)?'mlandy':q.conv==='rubensohl'&&/^c-landy/.test(kd)?'landy':null, c0=STDSYS.card.slice(); const o0=state.oppSys; if(tm){ state.oppSys='std'; if(q.conv==='tegenmulti') STDSYS._multi=true; if(ad) STDSYS.card.push(ad); } try{ a=brBidV(vul,q.me,calls,dealer); }catch(e){} finally{ if(tm){ state.oppSys=o0; delete STDSYS._multi; STDSYS.card.length=0; c0.forEach(x=>STDSYS.card.push(x)); } }
     Q.push({conv,me:q.me,calls,dealer,vul,ans:q.answer,acc:q.accept||[],ownOk:!!a&&(a.bid===q.answer||(q.accept||[]).includes(a.bid)),ownBid:a&&(a.bid+' ('+String(a.why||'').slice(0,50)+')')}); } }
   own(us); state.oppSys='p:'+opp;
   const per={};
   for(const x of Q){ let a=null; const tm=x.conv==='tegenmulti', d0=state.d2; if(tm){ state.d2='multi'; D2='multi'; MULTI=true; } try{ a=withSys(true,()=>brBidV(x.vul,x.me,x.calls,x.dealer)); }catch(e){} finally{ if(tm){ state.d2=d0; D2=d0||'zwak'; MULTI=isMultiV(D2); } }
     const ok=!!a&&(a.bid===x.ans||x.acc.includes(a.bid)); const k=x.conv; per[k]=per[k]||{n:0,own:0,opp:0,ex:[]}; per[k].n++; if(x.ownOk) per[k].own++; if(ok) per[k].opp++; if(!x.ownOk&&per[k].ex.length<4) per[k].ex.push(x.calls.join('-')+' '+x.me.hcp+'p '+x.me.len.join('')+' '+x.ans+'/'+(x.ownBid)); }
   out.push({opp,us,per}); }
 const keep=JSON.parse(snap); for(const k of Object.keys(state)) delete state[k]; Object.assign(state, keep); glob();
 return out; }, [N,(process.env.ONLY||'').split(',').filter(Boolean),(process.env.CONV||'').split(',').filter(Boolean)]);
let T={n:0,own:0,opp:0};
for(const o of r){ let t={n:0,own:0,opp:0}; const bad=[];
  for(const [k,v] of Object.entries(o.per)){ t.n+=v.n; t.own+=v.own; t.opp+=v.opp; if(v.own<v.n) bad.push(k+' eigen '+v.own+'/'+v.n+(v.ex.length?' ['+v.ex.join('; ')+']':'')); }
  T.n+=t.n;T.own+=t.own;T.opp+=t.opp;
  console.log(o.opp.padEnd(7),'(jullie: '+o.us+')','n',t.n,'eigen plaats',Math.round(100*t.own/t.n)+'%','als tegenpartij',Math.round(100*t.opp/t.n)+'%'); bad.forEach(x=>console.log('   ',x)); }
console.log('TOTAAL n',T.n,'eigen plaats',(100*T.own/T.n).toFixed(1)+'%','als tegenpartij',(100*T.opp/T.n).toFixed(1)+'%');
await b.close();})();
