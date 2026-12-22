window.CK={
 bidAt(H,hs,dealer,vul,calls){const s=(dealer+calls.length)%4;let r=null;try{r=withSys(s%2===1,()=>brBidV({we:sideVul(vul,s%2),they:sideVul(vul,1-s%2)},hs[s],calls,(dealer-s+4)%4));}catch(e){}
  let c=r&&r.bid||'pas';if(!bidLegal({calls,dealer},c))c='pas';return c;},
 on(H,hs,dealer,vul,pre){const calls=pre.slice();for(let t=0;t<40&&!brDone(calls);t++)calls.push(CK.bidAt(H,hs,dealer,vul,calls));return calls;},
 score(H,dealer,vul,calls,memo){const ct=brContract(calls,dealer);if(!ct)return 0;const k=ct.trump+'/'+ct.decl;let tr=memo&&memo[k];if(tr==null){tr=13-DDS.solve(H.map(h=>h.slice()),ct.trump,(ct.decl+1)%4,[]);if(memo)memo[k]=tr;}
  const v=bridgeScore(ct.level,ct.trump,ct.dbl||0,sideVul(vul,ct.decl%2),tr);return ct.decl%2===0?v:-v;},
 alts(calls,dealer,c){const last=[...calls].reverse().find(x=>!['pas','X','XX'].includes(x));const lv=last?+last[0]:1,o=[];for(let l=lv;l<=Math.min(lv+1,7);l++)for(const d of 'CDHSN')o.push(l+d);if(calls.length>1){o.push('4H','4S','3N');}o.push('pas','X');return [...new Set(o)].filter(x=>x!==c&&bidLegal({calls,dealer},x));},
 // verdeel de andere 39 kaarten opnieuw; houd alleen handen waarmee dezelfde bieding ontstaat
 sample(hand,s,dealer,vul,pre,n,max,ms){const rest=[...Array(52).keys()].filter(c=>!hand.includes(c)),out=[];const t0=Date.now();let tr=0;
  const t=rest;while(out.length<n&&tr<max&&Date.now()-t0<ms){tr++;for(let i=38;i>0;i--){const j=Math.floor(Math.random()*(i+1));[t[i],t[j]]=[t[j],t[i]];}
   const H=[];let k=0;for(let q=0;q<4;q++)H[q]=q===s?hand.slice():t.slice(k,k+=13);
   const hs=H.map(h=>makeHand(h));let ok=true;for(let i=0;i<pre.length&&ok;i++){if((dealer+i)%4===s)continue;ok=CK.bidAt(H,hs,dealer,vul,pre.slice(0,i))===pre[i];}
   if(ok)out.push({H,hs});}return {out,tr};},
 test(hand,s,dealer,vul,pre,c,alts,n,ms){const S=CK.sample(hand,s,dealer,vul,pre,n,1e6,ms);const sg=s%2===0?1:-1,R={};alts.forEach(a=>R[a]=[]);
  for(const {H,hs} of S.out){const m={};const b=CK.score(H,dealer,vul,CK.on(H,hs,dealer,vul,pre.concat([c])),m);for(const a of alts)R[a].push(glImpOf(sg*(CK.score(H,dealer,vul,CK.on(H,hs,dealer,vul,pre.concat([a])),m)-b)));}
  return {n:S.out.length,tries:S.tr,r:alts.map(a=>{const x=R[a],N=x.length||1,mu=x.reduce((p,q)=>p+q,0)/N,sd=Math.sqrt(x.reduce((p,q)=>p+(q-mu)**2,0)/N);return {a,mu:+mu.toFixed(2),t:+(mu/(sd/Math.sqrt(N)+1e-9)).toFixed(1)};}).sort((p,q)=>q.mu-p.mu)};},
 parse(t){const o=[];t.split('.').forEach((x,su)=>[...x].forEach(r=>{for(let c=0;c<52;c++)if('♠♥♦♣'[gSuit(c)]==='♠♥♦♣'[su]&&'23456789TJQKA'[gRank(c)-2]===r)o.push(c);}));return o;},
 str(h){return [0,1,2,3].map(su=>'♠♥♦♣'[su]+(h.filter(c=>gSuit(c)===su).map(c=>gRank(c)).sort((a,b)=>b-a).map(r=>'23456789TBVHA'[r-2]).join('')||'-')).join(' ');}
};
