// In de pagina: de omdraaiproef voor elke vraag van de systeemkaart (WZ_Q). Zie LEESMIJ.md.
// Per keuze: zet alleen die keuze om, geef dezelfde handen, dezelfde bieding of dezelfde kaarten, en kijk in welke onderdelen van de app er iets verandert.
window.DK = (() => {
  const kaal = w => String(w||'').replace(/<[^>]*>/g, ' ').replace(/\uFE0E|&nbsp;/g, '').replace(/\s+/g, ' ').trim();
  const leeg = JSON.stringify(state), BASES = ['app', 'nbb', 'us21', 'dd', 'berryC', 'sef', 'sayc', 'ita'];
  const naam = o => kaal(o.s || o.l);
  // zet een standaardkaart klaar met keuzes erop; stappen = [[vraag, keuze], ...]. false = deze keuze kan op deze kaart niet
  function zet(base, stappen){
    const keep = JSON.parse(leeg); for(const k of Object.keys(state)) delete state[k]; Object.assign(state, keep); WZ_OKEYS.forEach(k=>{ delete state[k]; }); delete state.lt; delete state.lp;
    Object.assign(state, JSON.parse(JSON.stringify(PRESETS[base].opts))); state.card = PRESETS[base].card.slice(); sysGlobals(); wzStart(base); const d = WZ.d; let ok = true;
    for(const [qi, oi] of stappen){ const q = WZ_Q[qi], o = q.o[oi]; if(q.show && !q.show(d) || o.show && !o.show(d)){ ok = false; break; } o.set(d); wzFix(d); if(!o.is(d)){ ok = false; break; } }
    if(ok){ Object.assign(state, d.o); state.card = CARDKEYS.filter(k=>k!=='openen' && d.card.includes(k));
      if(d.rus==='rus'){ const T = ltGet(); T.HVB[1] = 'V'; T.HVX[1] = 'V'; T.VB10[1] = 'B'; T.HV10[1] = 'V'; T.AH[1] = 'H'; state.lt = T; state.leadAK = 'K'; state.lp = Object.assign(lpGet(), {serie:'rus'}); } }
    state.oppSys = 'eigen'; state.sigChosen = true; WZ = null; sysGlobals(); sigSync(); LEAD_SA = state.leadLen; LEAD_SUIT = state.leadSuit; LEAD_AK = state.leadAK; return ok; }
  // een kaart waarop de vraag gesteld wordt en deze keuze en minstens één andere mogelijk zijn
  function paren(qi){ const q = WZ_Q[qi], uit = []; let voor = null;
    const past = (b, v, oi) => zet(b, [...v, [qi, oi]]);
    for(let oi=0; oi<q.o.length; oi++){ let P = null; const zoek = v => { for(const b of BASES){ if(!past(b, v, oi)) continue; const an = q.o.map((_, j)=>j).filter(j=>j!==oi && past(b, v, j)); if(an.length) return {b, v, an}; } return null; };
      P = zoek([]) || (voor && zoek(voor)); if(!P) for(let j=0; j<WZ_Q.length && !P; j++) if(j!==qi) for(let k=0; k<WZ_Q[j].o.length && !P; k++) P = zoek([[j, k]]);
      if(P && P.v.length) voor = P.v; uit.push(P ? {oi, base:P.b, voor:P.v, an:P.an} : {oi, base:null}); }
    return uit; }
  // tg = de tegenpartij waartegen de afspraak geldt (situaties.js): {opp:'std'} hun doublet op 1SA is voor straf, {multi:1} zij spelen Multi, {drop:[...]} keuzes die eraf moeten omdat ze deze vraag overbodig maken
  let tg = {}; const met = (P, oi, qi, f) => { zet(P.base, [...P.voor, [qi, oi]]); if(tg.drop) state.card = state.card.filter(k=>!tg.drop.includes(k)); if(tg.opp) state.oppSys = tg.opp; window.__oppMulti = tg.multi ? true : undefined; if(tg.drop || tg.opp) sysGlobals(); return f(); };
  let z = 1; const rnd = () => { z = (z+0x6D2B79F5)>>>0; let t = z; t = Math.imul(t^(t>>>15), t|1); t ^= t+Math.imul(t^(t>>>7), t|61); return ((t^(t>>>14))>>>0)/4294967296; };
  const metZaad = (s, f) => { const o = Math.random, z0 = z; z = s; Math.random = rnd; try{ return f(); } finally{ Math.random = o; z = z0; } };
  const deel = () => { const a = [...Array(52).keys()]; for(let i=51;i>0;i--){ const j = Math.floor(rnd()*(i+1)); [a[i], a[j]] = [a[j], a[i]]; } return [0, 1, 2, 3].map(s=>a.slice(s*13, s*13+13)); };
  const dlVan = C => ((-C.length)%4+4)%4, bied = (h, C, kw) => { let r = null; try{ r = brBidV({we:kw, they:false}, h, C, dlVan(C)); }catch(e){ return {bid:'ERR', why:e.message}; } return r && r.bid && (r.bid==='pas' || bidLegal({calls:C, dealer:dlVan(C)}, r.bid)) ? r : {bid:'pas', why:''}; };
  const mal = w => kaal(w).replace(/(?<![\d–])\d+(?![\d–+k-])p?/g, '#');      // losse getallen verschillen per hand; een grens als 20–22 hoort bij de afspraak en blijft staan
  // de tip in het lampje tijdens het bieden, precies zoals de speler hem krijgt (Zuid is aan de beurt)
  function lamp(H, C){ const o = BIDS; try{ BIDS = {hands:[H[2], H[3], H[0], H[1]], calls:C.slice(), dealer:((2-C.length)%4+4)%4, vul:'', done:false, why:[], adv:{}}; return kaal(gLampText()); }catch(e){ return 'ERR '+e.message; } finally{ BIDS = o; } }
  const na = (H, C, c, k) => { const calls = [...C, c, 'pas', 'pas', 'pas'], dl = dlVan(C), e = {id:'dk'+k, H:glHEnc ? glHEnc(H) : null, b:{c:calls.join(' '), dl, vul:''}}; const U = gaUitleg(e); return U.w[C.length] ? kaal(U.w[C.length][0])+'|'+U.w[C.length][1]+'|'+(U.w[C.length][3]||'') : ''; };
  let tel = 0;
  // één situatie: C = biedingen tot nu toe, de speler is aan de beurt
  function situatie(P, qi, oj, C, N, ook){ const uit = {doet:0, leest:0, leestN:0, tip:0, tipN:0, uitleg:0, uitlegN:0, analyse:0, analyseN:0, vb:null, bodN:{}, unk:0};
    const D = Array.from({length:N}, ()=>deel()), h = D.map(H=>makeHand(H[0])), run = o => met(P, o, qi, ()=>h.map((x, i)=>bied(x, C, i%2===1))), A = run(P.oi), B = run(oj), M = {};
    A.forEach((a, i)=>{ if(a.bid===B[i].bid || a.bid==='ERR') return; uit.doet++; (M[a.bid] = M[a.bid]||[]).push(i); if(!uit.vb && a.bid!=='pas') uit.vb = {na:C.join(' '), hand:CK.str(D[i][0]), bod:a.bid, anders:B[i].bid}; }); if(ook && !M[ook]){ const L = A.map((a, i)=>a.bid===ook ? i : -1).filter(i=>i>=0); if(L.length){ M[ook] = L; uit.zelfde = L.length; if(!uit.vb) uit.vb = {na:C.join(' '), hand:CK.str(D[L[0]][0]), bod:ook}; } } if(ook && ook!=='pas' && !M[ook] && bidLegal({calls:C, dealer:dlVan(C)}, ook)){ const al = o => met(P, o, qi, ()=>kaal(alertSet([...C, ook], '').get(C.length)||'')+'|'+fsVan([...C, ook], dlVan(C), C.length)), a = al(P.oi), b = al(oj); if(a!==b){ uit.uitlegN++; uit.uitleg++; uit.alAnders = 1; } }
    if(!uit.doet && !uit.zelfde) return uit;
    for(const [c, L] of Object.entries(M).sort((a, b)=>(b[0]===ook)-(a[0]===ook) || b[1].length-a[1].length).slice(0, 3)){ const i0 = L.slice(0, 6), CC = [...C, c];
      // tip
      const tipA = met(P, P.oi, qi, ()=>i0.filter(i=>i%2===0).map(i=>lamp(D[i], C))); for(const t of tipA){ uit.tipN++; if(!/^(Hier|Een tip|ERR|Bij het)/.test(t)) uit.tip++; else uit.geentip = t; }
      if(c==='pas') continue; uit.bodN[c] = L.length;
      const C2 = [...CC, 'pas'];
      const beeld = o => met(P, o, qi, ()=>{ try{ const m = brModel(C2, dlVan(C2)); return [m.lo, m.hi, m.len.join('-'), m.bal].join(' '); }catch(e){ return ''; } });
      const bA = beeld(P.oi), bB = beeld(oj), zelfdeBelofte = !!bA && bA===bB;      // belooft het bod bij beide keuzes hetzelfde, dan hoeft de uitleg niet te veranderen
      // uitleg: verandert de alert of de reden bij dit bod?
      const wA = met(P, P.oi, qi, ()=>({al:(alertSet(CC, '').get(C.length)||''), fs:fsVan(CC, dlVan(C), C.length)})), wB = met(P, oj, qi, ()=>({al:(alertSet(CC, '').get(C.length)||''), fs:fsVan(CC, dlVan(C), C.length)})), rA = new Set(L.map(i=>mal(A[i].why))), rB = new Set(B.filter(b=>b.bid===c).map(b=>mal(b.why)));
      if(c===ook && kaal(wA.al) && kaal(wA.al)===kaal(wB.al)) uit.alGelijk = CC.join(' ')+': '+kaal(wA.al); if(c===ook && (kaal(wA.al)!==kaal(wB.al))) uit.alAnders = 1;
      const anders = [...rA].filter(t=>t && !rB.has(t)).length, uv = kaal(wA.al)!==kaal(wB.al) || anders || wA.fs!==wB.fs; if(uv || !zelfdeBelofte || c===ook) uit.uitlegN++; else uit.gelijk = (uit.gelijk||0)+1; if(uv) uit.uitleg++; else if(!zelfdeBelofte || c===ook) uit.zelfdeUitleg = CC.join(' ')+': '+[...rA][0];
      uit.tekst = uit.tekst || (kaal(wA.al) || [...rA][0]);
      // analyse na afloop: dezelfde bieding, achteraf uitgelegd
      { const k = ++tel, i = i0[0], a = met(P, P.oi, qi, ()=>na(D[i], C, c, k+'a')), b = met(P, oj, qi, ()=>na(D[i], C, c, k+'b')); uit.analyseN++; if(a && a!==b) uit.analyse++; else uit.zelfdeAnalyse = CC.join(' ')+': '+a; }
      // partner leest het: dezelfde bieding en dezelfde hand, alleen partners kijk op de afspraak verandert
      const N2 = Math.min(N, 1500), h2 = D.slice(0, N2).map(H=>makeHand(H[2])), r2 = o => met(P, o, qi, ()=>h2.map((x, i)=>bied(x, C2, i%2===1).bid)), a2 = r2(P.oi), b2 = r2(oj); let v = 0; a2.forEach((x, i)=>{ if(x!==b2[i]){ v++; if(!uit.lvb) uit.lvb = {na:C2.join(' '), hand:CK.str(D[i][2]), bod:x, anders:b2[i]}; } }); uit.leestN++;
      if(!v){ const x = bA, y = bB; if(x && x!==y){ v = 1; uit.beeld = C2.join(' ')+': partner rekent met '+x+', bij de andere keuze met '+y; } }      // hetzelfde bod, een ander beeld van de hand
      if(v) uit.leest++; else uit.nietGelezen = C2.join(' ');
    }
    return uit; }
  // theorie: verandert de theoriepagina, of staat de naam van de keuze erin?
  const thTekst = k => { try{ let on = false, w = ''; for(const el of document.querySelector('#settings .rules').children){ if(el.tagName==='H3') on = (THEORY[k]||[]).some(t=>el.textContent.indexOf(t)===0); if(on) w += ' '+el.textContent; } return kaal(w); }catch(e){ return ''; } };
  const alles = () => kaal(document.querySelector('#settings .rules').textContent);
  function theorie(P, qi, oj){ const q = WZ_Q[qi]; const f = o => met(P, o, qi, ()=>{ try{ if(typeof rulesDraw==='function') rulesDraw(); }catch(e){} return {t:q.k ? thTekst(q.k) : '', a:alles()}; }), A = f(P.oi), B = f(oj); return {wisselt:A.a!==B.a, len:A.t.length, naam:A.a.toLowerCase().includes(naam(q.o[P.oi]).toLowerCase())}; }
  // oefening: dezelfde vragen met de andere keuze: verandert het goede antwoord of de vraag?
  function oefening(P, qi, oj, L, n){ const f = o => met(P, o, qi, ()=>L.map(k=>{ const uit = []; for(let t=0;t<n;t++) metZaad(7919*(t+1), ()=>{ try{ const x = newQuestion(k, 1+t%4, 'alles'); uit.push(x ? JSON.stringify([x.answer, x.auction && x.auction.calls, x.good, x.opts && x.opts.map && x.opts.map(y=>y && (y.t||y.l||y))]) : '-'); }catch(e){ uit.push('-'); } }); return uit; })), A = f(P.oi), B = f(oj), ok = []; L.forEach((k, i)=>{ const v = A[i].filter((x, t)=>x!=='-' && x!==B[i][t]).length; if(v) ok.push(k+' '+v); }); return ok; }
  return {lamp, na, zet, paren, situatie, theorie, oefening, met, kaal, naam, metZaad, deel, mal, zaad:s=>{ z = s; }, BASES, thTekst, alles, tegen:x=>{ tg = x||{}; }};
})();
