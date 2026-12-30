// In de pagina: meet de standaardafspraken uit STD_AFSPR met de situaties uit standaard.js.
DK.std = function(sl, V, N, base){ const X = DKS[sl]; if(!X) return null; const uit = {sit:[]};
  for(const s of X.S){ DK.zet(base, []); for(const k of [...(X.kaart||[]), ...(s.kaart||[])]) if(!state.card.includes(k)) state.card.push(k); if(s.min) state.card = state.card.filter(k=>!s.min.includes(k)); sysGlobals();
    const C = s.na ? s.na.split(' ') : [], dl = ((-C.length)%4+4)%4, r = {na:s.na, n:0, ok:0, mis:{}, lees:null, tip:0, tipN:0, uitleg:0, uitlegN:0, analyse:0, analyseN:0}; let vb = [];
    const eigen = C.map((_, j)=>j).filter(j=>(dl+j)%4===0);
    for(let t=0;t<250000 && r.n<N;t++){ const H = DK.deel(), h = makeHand(H[0]); if(!s.als(h)) continue; const kw = s.kw===undefined ? r.n%2===1 : s.kw, b = c => { let y = null; try{ y = brBidV({we:kw, they:false}, h, c, dl); }catch(e){} return y || {bid:'pas', why:''}; };
      if(eigen.some(j=>b(C.slice(0, j)).bid!==C[j])) continue; r.n++; const y = b(C), nee = s.moet.filter(m=>m[0]==='!').map(m=>m.slice(1)), ok = s.moet[0]==='*' ? y.bid!=='pas' : nee.length ? !nee.includes(y.bid) : s.moet.includes(y.bid);
      if(ok){ r.ok++; if(vb.length<8) vb.push([H, y, kw]); if(!r.vb) r.vb = {na:s.na, hand:CK.str(H[0]), bod:y.bid, why:DK.kaal(y.why)}; } else { r.mis[y.bid] = (r.mis[y.bid]||0)+1; if(!r.misvb) r.misvb = {na:s.na, hand:CK.str(H[0]), bod:y.bid, why:DK.kaal(y.why)}; } }
    for(const [H, y, kw] of vb){ if(!kw){ r.tipN++; const l = DK.lamp(H, C); if(!/^(Hier|Een tip|ERR|Bij het)/.test(l)) r.tip++; } if(y.bid==='pas') continue; brBidS({we:kw, they:false}, makeHand(H[0]), C, dl); const src = brBidS({we:kw, they:false}, makeHand(H[0]), C, dl).src; r.uitlegN++; if(src!=='i' && DK.kaal(y.why).length>3) r.uitleg++; else r.inschat = DK.kaal(y.why);
      const a = DK.na(H, C, y.bid, 's'); r.analyseN++; if(a && !/^\|/.test(a) && !/\|i$/.test(a)) r.analyse++; }
    // partner leest het: wat weet hij na dit bod over mijn hand?
    if(s.lees && vb.length){ const bod = vb[0][1].bid, m = brModel([...C, bod, 'pas'], (dl+2)%4), f = []; if(s.lees.lo!=null && m.lo<s.lees.lo) f.push('rekent op '+m.lo+' punten, de afspraak belooft er '+s.lees.lo); if(s.lees.hi!=null && m.hi>s.lees.hi+2) f.push('rekent op hoogstens '+m.hi+' punten, de afspraak belooft er hooguit '+s.lees.hi); if(s.lees.len && m.len[s.lees.len[0]]<s.lees.len[1]) f.push('rekent op '+m.len[s.lees.len[0]]+' kaarten '+['schoppen', 'harten', 'ruiten', 'klaveren'][s.lees.len[0]]+', de afspraak belooft er '+s.lees.len[1]); r.lees = {bod, f}; } else r.geen = s.geen || X.geenLees || (s.lees===null ? 'geen belofte om te lezen' : '');
    r.oefWil = s.moet; uit.sit.push(r); }
  // theorie en oefeningen
  { const T = DK.alles(), m = new RegExp(X.th, 'i').exec(T); uit.th = m ? T.slice(Math.max(0, T.lastIndexOf('.', m.index)+1), m.index+m[0].length+80).trim() : ''; const nas = X.S.map(s=>s.na); uit.tz = TZ.R.filter(x=>nas.includes(x.na)).map(x=>x.z); }
  if(V){ const re = X.oef instanceof RegExp ? X.oef : new RegExp('^'+X.oef+'$'); const L = V.filter(q=>re.test(q.c) && (!X.oefA || X.oefA(q)) && (!X.oefB || q.a===X.oefB)); uit.oef = L.length; const o = {}; L.forEach(q=>{ o[q.k] = (o[q.k]||0)+1; }); uit.oefK = o; }
  return uit; };
// alle biedvragen die de oefeningen stellen (voor: komt deze situatie in een oefening voor?)
DK.vragen = function(K, n){ const uit = [], ex = {};
  // v903: een vraag die alleen bij een keuze op de systeemkaart hoort (kaart in STDQ), krijgt extra beurten met die keuze op de kaart
  for(const k of K){ const kk = [...new Set(STDQ.filter(x=>x.k===k && x.kaart).map(x=>x.kaart))]; for(const y of ['', ...kk]) for(let t=0;t<(y ? 5 : STDQ.some(x=>x.k===k) ? 5 : 1)*n;t++) (ex[y] = ex[y]||[]).push([k, t]); }
  for(const y of Object.keys(ex)){ DK.zet('app', []); if(y && !state.card.includes(y)) state.card.push(y); sysGlobals(); for(const [k, t] of ex[y]) DK.metZaad(31*t+7, ()=>{ try{ const q = newQuestion(k, 1+t%4, 'alles'); if(q && q.auction && q.me) uit.push({k, c:q.auction.calls.join(' '), a:q.answer, hcp:q.me.hcp, len:q.me.len}); }catch(e){} }); } return uit; };
