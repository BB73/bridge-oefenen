// Draait in de app: robots bieden hele spellen; elke beurt wordt nagekeken. K.run(N, zaad) → {soort: {sleutel: {n, ex}}}
window.K = {
  // tekst zonder ontkenningen: noemt de uitleg dit bod forcing (1 = voor een ronde, 2 = tot de manche)?
  // alleen wat over dit bod zelf gaat: "na 1SA forcing: ..." en "partners cuebid is forcing; ..." gaan over een eerder bod
  fTekst(t){ t = String(t||'').toLowerCase(); if(/^(1sa forcing: laagste|antwoord op)/.test(t)) return 0;      // 2♣ na 1SA forcing is zelf niet forcing
    t = t.replace(/(niet|geen|nooit|semi)[- ]*(manche)?-?forcing/g, '').replace(/(na |2\/1: |partners )[^:|→]*forcing/g, '').replace(/is forcing;/g, '').replace(/forcing[^|]*→/g, ''); return /mancheforcing|\bgf\b/.test(t) ? 2 : /forcing/.test(t) ? 1 : 0; },
  // tweekleurenspelen: de grenzen gelden daar voor de punten in de twee lange kleuren, niet voor alle honneurpunten
  // punten in een uitleg die over partner, een ander bod of de reden gaan tellen niet mee
  eigen(t){ if(/^(Unusual 2SA|Upper cuebid):/.test(t)) return ''; t = String(t||'').replace(/^(Transfer Walsh 1♠) \([^)]*\)/, '$1').replace(/<[^>]*>/g, '').replace(/te (sterk|zwak) voor[^→|]*(→|$)/g, '').replace(/\([^)]*\)/g, m=>/^\(\d+([–-]\d+|\+)\s*p?\)$/.test(m) ? m : ''); if(/→/.test(t)) t = t.split('→').pop(); return /\d\s*p? of \d/.test(t) ? '' : t; },
  aT(t){ t = String(t||''); return K.fTekst(t) || (/transfer|splinter|cuebid.*steun|azen|sleutelkaart|stayman|niemeijer|checkback|vierde kleur/i.test(t) && !/antwoord|ontkent|geen |belofte|toont|uitgevoerd|maakt/i.test(t) ? 1 : 0); },
  // gewone biedtheorie: nieuwe kleur van een antwoorder die nog niet paste, zonder tussenbod
  natuur(calls, i){ const o = calls.findIndex(c=>c!=='pas'); if(i!==o+2 || !/^1[CDHS]$/.test(calls[o]) || calls[o+1]!=='pas' || o>=2) return 0; const b = calls[i]; return /^[12][CDHS]$/.test(b) && b[1]!==calls[o][1] && (+b[0]===1 || 'CDHS'.indexOf(b[1])<'CDHS'.indexOf(calls[o][1])) ? 1 : 0; },
  bod(h, calls, dealer, vul){ const s = (dealer+calls.length)%4; let r = null, e = ''; try{ r = withSys(s%2===1, ()=>brBidV({we:sideVul(vul, s%2), they:sideVul(vul, 1-s%2)}, h, calls, (dealer-s+4)%4)); }catch(x){ e = x.message||'fout'; }
    if(e) return {bid:'pas', why:'', fout:'vastloper: '+e}; const b = r && r.bid || 'pas'; if(b!=='pas' && !bidLegal({calls, dealer}, b)) return {bid:'pas', why:'', fout:'ongeldig bod '+b}; return {bid:b, why:r && r.why || ''}; },
  manche(c){ return !!c && (c==='X' || c==='XX' || +c[0]>=5 || (+c[0]===4 && 'HS'.includes(c[1])) || (+c[0]===3 && c[1]==='N')); },
  // had de speler met deze hand al zijn eerdere beurten hetzelfde geboden? Anders is de vergelijking een punt lager of hoger niets waard (een hand van 14 opent geen 1SA)
  zelfde(h, calls, dealer, vul){ for(let i=calls.length-4;i>=0;i-=4) if(K.bod(h, calls.slice(0, i), dealer, vul).bid!==calls[i]) return false; return true; },
  // kijkt één beurt na; W = uitleg per eerder bod. 4SA telt als manche gehaald: 3SA is dan voorbij (een azenvraag staat in de uitleg en wordt daarop getoetst)
  kijk(h, calls, W, dealer, vul, diep){ const i = calls.length, r = K.bod(h, calls, dealer, vul), uit = [], p = calls[i-2], opp = calls[i-1], lb = [...calls].reverse().find(c=>/^[1-7]/.test(c));
    if(r.fout) uit.push(['vastloper', r.fout]);
    if(r.bid==='pas' && !r.fout && opp==='pas' && p && p!=='pas' && p!=='X' && p!=='XX'){ let al = ''; try{ al = withSys((dealer+i)%2===1, ()=>alertSet(calls, '')).get(i-2)||''; }catch(e){}
      const f = Math.max(K.fTekst(W[i-2]), K.aT(al), K.natuur(calls, i-2)), eind = K.manche(p); if(f && !eind) uit.push(['forcing', 'past op '+p+' ('+(K.natuur(calls, i-2) && !K.fTekst(W[i-2]) && !K.aT(al) ? 'nieuwe kleur antwoorder' : K.fTekst(W[i-2]) ? 'uitleg: '+W[i-2] : 'alert: '+al)+')']);
      else if(!eind && lb===p) for(let k=i-2;k>=0;k-=2) if(K.fTekst(W[k])===2 && p!=='4N'){ uit.push(['forcing', 'past op '+p+' onder de manche na mancheforcing '+calls[k]]); break; } }
    if(r.why){ const v = CT.claims(K.eigen(r.why), h); if(v.length && r.bid!=='pas') uit.push(['uitleg', r.bid+' "'+r.why.replace(/\uFE0E/g, '').replace(/\d+p\b/g, '#p').slice(0, 80)+'" → '+v.map(x=>x.replace(/hcp \d+/, 'hcp')).join(',')]); }
    if(r.bid!=='pas'){ if(!r.why) uit.push(['geen uitleg', r.bid]); let al = ''; try{ al = withSys((dealer+i)%2===1, ()=>alertSet(calls.concat(r.bid), '')).get(i)||''; }catch(e){ uit.push(['vastloper', 'alertSet: '+e.message]); } if(al){ const v = CT.claims(K.eigen(al), h); if(v.length) uit.push(['alert', r.bid+' "'+al.replace(/\uFE0E/g, '').slice(0, 90)+'" → '+v.map(x=>x.replace(/hcp \d+/, 'hcp')).join(',')]); } }
    // gat: met een punt minder biedt hij, met een punt meer ook, precies hiertussen past hij
    // bewust zo, en gemeten (v855): 10 punten en een vijfkaart waarvoor 2 op 2-niveau 11 vraagt. 2SA kostte 1,2 IMP (64 spellen), met 9 punten ook passen leverde niets op (1258 spellen)
    // ook bewust: de strafpas (staat op de kaart bij het negatieve doublet); met meer punten gaat de manche voor
    // ook bewust (v859): partner doubleerde in de uitpas en zij boden door; met 8-10 punten en een stop past hij. Een vierkaart laag op 3-niveau kostte 1,5 IMP (202 spellen)
    else if(diep && calls.some(c=>c!=='pas') && !/^nieuwe kleur op 2-niveau vraagt 5k en 11|^verdeeld, stop .*8–10p$|^strafpas:|^na hun 1SA: te veel voor zwakke steun/.test(r.why)){ const d = h.__k, wissel = (van, naar) => { for(let su=0;su<4;su++) for(const [a, b] of van.map((x, q)=>[x, naar[q]])){ const ca = d.find(c=>gSuit(c)===su && gRank(c)===a), cb = [...Array(52).keys()].find(c=>gSuit(c)===su && gRank(c)===b); if(ca!==undefined && !d.includes(cb)) return makeHand(d.filter(c=>c!==ca).concat(cb)); } return null; };
      const min = wissel([11, 12, 13, 14], [5, 11, 12, 13]), plus = wissel([4, 5, 6, 7, 8, 9, 11, 12, 13], [11, 11, 11, 11, 11, 11, 12, 13, 14]);
      if(min && plus && plus.hcp===h.hcp+1 && min.hcp===h.hcp-1){ const a = K.bod(min, calls, dealer, vul), b = K.bod(plus, calls, dealer, vul); if(a.bid!=='pas' && b.bid!=='pas' && K.zelfde(min, calls, dealer, vul) && K.zelfde(plus, calls, dealer, vul)) uit.push(['gat', h.hcp+'p past; '+(h.hcp-1)+'p '+a.bid+', '+(h.hcp+1)+'p '+b.bid]); } }
    return {r, uit}; },
  run(N, zaad){ let z = zaad>>>0; const rnd = ()=>{ z = (z+0x6D2B79F5)>>>0; let t = z; t = Math.imul(t^(t>>>15), t|1); t ^= t+Math.imul(t^(t>>>7), t|61); return ((t^(t>>>14))>>>0)/4294967296; };
    const M = {}, deck = [...Array(52).keys()]; let beurten = 0;
    for(let g=0;g<N;g++){ for(let i=51;i>0;i--){ const j = Math.floor(rnd()*(i+1)); [deck[i], deck[j]] = [deck[j], deck[i]]; } const dealer = g%4, vul = ['', 'NZ', 'OW', 'Allen'][(g>>2)%4], hs = [0,1,2,3].map(s=>{ const c = deck.slice(s*13, s*13+13), h = makeHand(c); h.__k = c; return h; }), calls = [], W = [];
      while(!brDone(calls)){ if(calls.length>=45){ K.zet(M, 'vastloper', 'bieding stopt niet', calls, hs[(dealer+calls.length)%4], dealer, vul, W); break; }
        const h = hs[(dealer+calls.length)%4], q = K.kijk(h, calls, W, dealer, vul, true); beurten++; for(const [s, t] of q.uit) K.zet(M, s, t, calls, h, dealer, vul, W); calls.push(q.r.bid); W.push(q.r.why); } }
    return {M, beurten}; },
  zet(M, s, t, calls, h, dealer, vul, W){ const f = Math.max(0, calls.findIndex(c=>c!=='pas')), k = (s==='uitleg' || s==='alert' ? '' : calls.slice(f).join(' ')+' | ')+(s==='gat' ? '' : t), o = (M[s] = M[s]||{})[k] = M[s][k]||{n:0, ex:null}; o.n++; if(!o.ex) o.ex = {t, calls:calls.slice(), dealer, vul, W:W.slice(), hand:h.__k.slice(), str:CK.str(h.__k).replace(/\uFE0E/g, '')+' '+h.hcp+'p'}; },
  // komt dezelfde melding ook hier voor (andere versie van de app)?
  na(x, s){ const h = makeHand(x.hand); h.__k = x.hand; try{ return K.kijk(h, x.calls, x.W, x.dealer, x.vul, true).uit.some(u=>u[0]===s); }catch(e){ return false; } }
};
Object.assign(K, {
  kaart(x){ window.__leeg0 = window.__leeg0 || JSON.stringify(state); for(const k of Object.keys(state)) delete state[k]; Object.assign(state, JSON.parse(window.__leeg0)); WZ_OKEYS.forEach(k=>{ delete state[k]; });
    if(x.sk) Object.assign(state, JSON.parse(JSON.stringify(x.sk))); else { const P = PRESETS[x.preset||'app']; Object.assign(state, JSON.parse(JSON.stringify(P.opts))); state.card = CARDKEYS.filter(k=>P.card.includes(k)); } if(x.los) SK.los(x.los); state.oppSys = 'eigen'; sysGlobals(); sigSync(); LEAD_SA = state.leadLen; LEAD_SUIT = state.leadSuit; LEAD_AK = state.leadAK; SIG = state.sig; },
  // Zelfde hand, zelfde bieding, zelfde kaart: is het bod hetzelfde voor jezelf en je partner (heel spel), voor de robots tegenover je, en bij samen spelen? Tegenover elke standaardkaart.
  gelijk(N, zaad, x){ let z = zaad>>>0; const rnd = ()=>{ z = (z+0x6D2B79F5)>>>0; let t = z; t = Math.imul(t^(t>>>15), t|1); t ^= t+Math.imul(t^(t>>>7), t|61); return ((t^(t>>>14))>>>0)/4294967296; };
    const M = {}, deck = [...Array(52).keys()], ids = Object.keys(PRESETS); let beurten = 0; K.kaart(x); const A = cardSubset();
    const doe = f => { try{ const r = f(); return (r && r.bid || 'pas')+' | '+(r && r.why || ''); }catch(e){ return 'ERR '+e.message; } };
    for(let g=0;g<N;g++){ for(let i=51;i>0;i--){ const j = Math.floor(rnd()*(i+1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      const id = ids[g%ids.length], vul = ['', 'NZ', 'OW', 'Allen'][(g>>3)%4], dl = g%4, hs = [0,1,2,3].map(s=>{ const c = deck.slice(s*13, s*13+13), h = makeHand(c); h.__k = c; return h; }), calls = [];
      const G = {sys:[{j:JSON.stringify(smSysObj('Z', {Z:{kaart:A}}))}, {j:JSON.stringify(smSysObj('p:'+id))}]}; state.oppSys = 'p:'+id; sysGlobals();
      while(!brDone(calls) && calls.length<45){ const s = (dl+calls.length)%4, v = {we:sideVul(vul, s%2), they:sideVul(vul, 1-s%2)}, d = (dl-s+4)%4, h = hs[s]; beurten++;
        const heel = doe(()=>withSys(s%2===1, ()=>brBidS(v, h, calls, d))), samen = doe(()=>smWith(G, s%2, ()=>brBidS(v, h, calls, d)));
        if(heel!==samen) K.zet(M, 'gelijk', 'samen spelen anders dan heel spel ('+(s%2 ? 'robots, kaart '+id : 'eigen paar')+'): '+heel.slice(0, 70)+' <> '+samen.slice(0, 70), calls, h, dl, vul, []);
        try{ const a1 = withSys(s%2===1, ()=>alertSet(calls.concat(heel.split(' | ')[0]), '')).get(calls.length)||'', a2 = smWith(G, s%2, ()=>alertSet(calls.concat(heel.split(' | ')[0]), '')).get(calls.length)||''; if(a1!==a2) K.zet(M, 'gelijk', 'alert anders bij samen spelen: '+(a1||'geen')+' <> '+(a2||'geen'), calls, h, dl, vul, []); }catch(e){ K.zet(M, 'vastloper', 'alert: '+e.message, calls, h, dl, vul, []); }
        // dezelfde kaart, nu als robot tegenover je
        if(!x.sk && !x.los && s%2===0){ const mijn = heel; K.kaart({preset:id}); state.oppSys = 'p:'+x.preset; sysGlobals(); const rob = doe(()=>withSys(true, ()=>brBidS(v, h, calls, d))); K.kaart(x); state.oppSys = 'p:'+id; sysGlobals(); if(rob!==mijn) K.zet(M, 'gelijk', 'robot met jouw kaart biedt anders dan jij: '+mijn.slice(0, 70)+' <> '+rob.slice(0, 70), calls, h, dl, vul, []); }
        const b = heel.split(' | ')[0]; calls.push(b!=='pas' && !bidLegal({calls, dealer:dl}, b) ? 'pas' : b); }
      if(g%5===0) for(const sa of [0, 1]) for(let q=0;q<4;q++){ const cs = hs[2].__k.filter(c=>gSuit(c)===q); if(cs.length<2) continue; const l1 = gLeadCard(cs, !!sa), l2 = smWith(G, 0, ()=>gLeadCard(cs, !!sa)); if(l1!==l2) K.zet(M, 'gelijk', 'uitkomstkaart anders bij samen spelen', [], hs[2], dl, vul, []); }
    } K.kaart(x); return {M, beurten}; }
});
