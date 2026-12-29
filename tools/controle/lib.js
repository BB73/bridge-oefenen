// in-page helpers, injected as string
window.CT = {
 rnd: Math.random,
 deal(){ const a=[...Array(52).keys()]; for(let i=51;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return [0,1,2,3].map(s=>a.slice(s*13,s*13+13)); },
 apply(base, qi, oi){ wzStart(base); const d=WZ.d; if(qi!=null){ const q=WZ_Q[qi]; if(q.k && CONVS[q.k] && !d.card.includes(q.k) && BIDDABLE.includes(q.k)) d.card.push(q.k); q.o[oi].set(d); } wzFix(d);
   const P=PRESETS[base]; if(P) Object.assign(state, JSON.parse(JSON.stringify(P.opts))); Object.assign(state, d.o); state.card=CARDKEYS.filter(k=>k!=='openen' && d.card.includes(k)); state.oppSys='eigen'; sysGlobals(); WZ=null; return state.card.slice(); },
 sim(H, dealer, vul){ const hs=H.map(h=>makeHand(h)), calls=[], rec=[];
   for(let t=0;t<40 && !brDone(calls);t++){ const s=(dealer+calls.length)%4, rd=(dealer-s+4)%4, v={we:sideVul(vul,s%2), they:sideVul(vul,1-s%2)}; let r=null, u=null;
     try{ r=brBidV(v, hs[s], calls, rd); }catch(e){ r={bid:'pas', why:'ERR '+e.message}; }
     try{ u=brUnk(hs[s], calls, rd); }catch(e){}
     let c=r&&r.bid||'pas'; if(!bidLegal({calls, dealer}, c)) { rec.push({illegal:c}); c='pas'; }
     rec.push({s, c, why:r&&r.why||'', unk:!!u}); calls.push(c); }
   return {calls, rec, hs}; },
};
CT.bal = h => { const L=h.len.slice().sort((a,b)=>a-b); return L[0]>=2 && L[1]>=2 ? true : false; };
CT.modelOK = (m, h) => { const v=[]; if(h.hcp<m.lo) v.push('hcp<'+m.lo); if(h.hcp>m.hi) v.push('hcp>'+m.hi); m.len.forEach((n,i)=>{ if(h.len[i]<n) v.push('SHDC'[i]+'<'+n); }); if(m.bal && !CT.bal(h)) v.push('onevenwichtig'); return v; };
CT.claims = (txt, h) => { const v=[]; let t=txt.replace(/\uFE0E/g,''); { const q=/^(Multi: een zwakke twee[^,]*), of (.*)$/.exec(t); if(q) t = h.hcp<=12 ? q[1] : q[2]; }      // v899: de alert noemt de zwakke én de sterke soort; toets de soort die bij de hand hoort
  const S={'♠':0,'♥':1,'♦':2,'♣':3,'schoppen':0,'harten':1,'ruiten':2,'klaveren':3};
  let m; const rr=/(\d+)\s*[–-]\s*(\d+)\s*(punten|p\b)/g; while((m=rr.exec(t))){ const pre=t.slice(Math.max(0,m.index-14),m.index); if(/samen|steun|fit|±/.test(pre)) continue; if(/steunp|fitp/.test(t.slice(m.index, m.index+m[0].length+5))) continue; if(h.hcp<+m[1]-0) v.push('hcp '+h.hcp+'<'+m[1]); if(h.hcp>+m[2]) v.push('hcp '+h.hcp+'>'+m[2]); }
  const rp=/(\d+)\+\s*(punten|p\b)/g; while((m=rp.exec(t))){ const pre=t.slice(Math.max(0,m.index-14),m.index); if(/samen|steun|fit|±|na /.test(pre)) continue; if(h.hcp<+m[1]) v.push('hcp '+h.hcp+'<'+m[1]); }
  if(/minstens 5-5/.test(t)){ const L=h.len.slice().sort((a,b)=>b-a); if(L[1]<5) v.push('geen 5-5'); }
  if((m=/vijfkaart (harten|schoppen|ruiten|klaveren)/.exec(t)) && !/transfer|Transfer/.test(t)) { if(h.len[S[m[1]]]<5) v.push('geen 5k '+m[1]); }
  if((m=/Transfer: belooft een vijfkaart (harten|schoppen)/.exec(t))) { if(h.len[S[m[1]]]<5) v.push('geen 5k '+m[1]); }
  if((m=/vierkaart (harten|schoppen)/.exec(t)) && /belooft/.test(t)) { if(h.len[S[m[1]]]<4) v.push('geen 4k '+m[1]); }
  if(/vier troeven/.test(t)) v.push('?vier troeven');
  return v.filter(x=>x[0]!=='?'); };
CT.run = (N, ex, maxTry) => { const out={n:0, bids:0, mv:{}, wv:{}, av:{}, alerts:{}, unk:0, unkK:{}, illegal:0, illK:{}, err:{}};
  const key = (calls,i) => { const f=calls.findIndex(c=>c!=='pas'); return calls.slice(Math.max(0,f),i).join('-')+' ['+calls[i]+']'; };
  let tries=0;
  while(out.n<N && tries<(maxTry||N)){ tries++; const dealer=Math.floor(Math.random()*4), vul=['geen','ns','ow','alle'][Math.floor(Math.random()*4)];
    const H=CT.deal(); const x=CT.sim(H, dealer, vul);
    if(ex){ const f=x.calls.findIndex(c=>c!=='pas'); const pre=x.calls.slice(f, f+ex.length); if(f<0 || pre.join(' ')!==ex.join(' ')) continue; }
    out.n++; const calls=x.calls; let al=new Map(); try{ al=alertSet(calls,''); }catch(e){}
    let ri=0; x.rec.forEach(r=>{ if(r.illegal){ out.illegal++; const k=key(calls, ri)+' wilde '+r.illegal; out.illK[k]=(out.illK[k]||0)+1; return; } const i=ri++; const s=r.s, h=x.hs[s], c=calls[i];
      if(/^ERR/.test(r.why)) out.err[r.why]=(out.err[r.why]||0)+1;
      if(r.unk){ out.unk++; const k=key(calls,i).replace(/ \[.*/,''); out.unkK[k]=(out.unkK[k]||0)+1; }
      if(c==='pas') return; out.bids++;
      const p=(s+2)%4, rd=(dealer-p+4)%4; let m0=null,m1=null; try{ m0=brModel(calls.slice(0,i), rd); m1=brModel(calls.slice(0,i+1), rd); }catch(e){}
      if(m1){ const v1=CT.modelOK(m1,h), v0=m0?CT.modelOK(m0,h):[]; const nv=v1.filter(z=>!v0.includes(z)); if(nv.length){ const k=key(calls,i)+' → '+nv.join(','); const o=out.mv[k]||(out.mv[k]={n:0,ex:null}); o.n++; if(!o.ex) o.ex={h:h.suits.map(a=>a.map(r=>'--23456789TBVHA'[r]).join('')).join(' ')+' '+h.hcp+'p', why:r.why, model:[m1.lo,m1.hi,m1.len.join('')]}; } }
      const wv=CT.claims(r.why,h); if(wv.length){ const k=c+' "'+r.why.slice(0,70)+'" → '+wv.join(','); const o=out.wv[k]||(out.wv[k]={n:0,ex:''}); o.n++; o.ex=key(calls,i)+' '+h.hcp+'p'; }
      if(al.has(i)){ const t=al.get(i); const ak=t; const A=out.alerts[ak]||(out.alerts[ak]={n:0,bad:0,ex:''}); A.n++; const av=CT.claims(t,h); if(av.length){ A.bad++; A.ex=key(calls,i)+' '+h.suits.map(a=>a.length).join('')+' '+h.hcp+'p: '+av.join(',')+' | robot: '+r.why; } }
    }); }
  out.tries=tries; return out; };
CT.outcome = (N) => { const T={}; let n=0;
  const tag = (calls, dealer, al) => { const tags=new Set(); const f=calls.findIndex(c=>c!=='pas'); if(f<0) return ['rondpas']; tags.add('open '+calls[f]);
    al.forEach((t,i)=>{ tags.add('alert: '+t.replace(/\d+–\d+|\d+\+/g,'#').slice(0,60)); });
    if(calls[f+1] && calls[f+1]!=='pas') tags.add('volgbod/X op '+calls[f]+': '+calls[f+1]);
    return [...tags]; };
  for(let k=0;k<N;k++){ const dealer=Math.floor(Math.random()*4), vul=['geen','ns','ow','alle'][Math.floor(Math.random()*4)]; const H=CT.deal(); const x=CT.sim(H, dealer, vul); n++;
    const ct=brContract(x.calls, dealer); if(!ct) continue; let al=new Map(); try{ al=alertSet(x.calls,''); }catch(e){}
    const d=ct.decl, pd=(d+2)%4, hcp=x.hs[d].hcp+x.hs[pd].hcp, tr=ct.trump, fit= tr===4 ? 99 : x.hs[d].len[tr]+x.hs[pd].len[tr];
    const bad=[]; if(fit<=6) bad.push('fit<=6'); if(ct.level>=6 && hcp<29) bad.push('slem<29p'); if(ct.level>=4 && ct.level<6 && hcp<21 && !(ct.dbl)) bad.push('manche<21p');
    const tags=tag(x.calls, dealer, al);
    tags.forEach(t=>{ const o=T[t]||(T[t]={n:0,bad:0,why:{},ex:[]}); o.n++; if(bad.length){ o.bad++; bad.forEach(b=>o.why[b]=(o.why[b]||0)+1); if(o.ex.length<3) o.ex.push(x.calls.join(' ')+' | decl '+'NOZW'[d]+' '+hcp+'p fit '+fit+' | '+H[d].length); } }); }
  return {n, T}; };
