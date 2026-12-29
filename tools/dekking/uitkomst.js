// In de pagina: klopt de kaart waarmee de robot zelf uitkomt met de afspraak? Hier los van de app nagerekend, met de definitie zoals die op de systeemkaart staat.
// Alleen handen waarin de afspraak duidelijk is: een kleur met één honneur en verder kleintjes, alleen kleintjes, aas-heer of heer-vrouw. Partners geboden kleur telt niet mee (daar geldt een andere afspraak).
Object.assign(DK, (() => { const kn = c => '♠♥♦♣'[gSuit(c)]+['2','3','4','5','6','7','8','9','10','B','V','H','A'][gRank(c)-2];
  // geeft de kaarten (rang) die volgens de afspraak goed zijn, of null als dit geval er niet onder valt
  const laag = {'4':r=>[r[r.length>3 ? 3 : r.length-1]], '24':r=>r.length>3 ? [r[3]] : null, '35':r=>[r[r.length%2 ? r.length-1 : 2]], '135':r=>[r[r.length===4 ? 3 : r.length%2 ? r.length-1 : 3]], kbp:r=>[r[r.length-1]],
    rom:r=>{ const o = r.slice(1).filter(x=>x%2); return o.length ? o : null; }, rl:r=>{ const o = r.slice(1).filter(x=>x%2); return o.length ? o : null; }};
  const klein = {hoog:r=>[r[0]], top:r=>r.length===3 ? [r[0]] : r.length===4 ? [r[3]] : null, mud:r=>r.length<5 ? [r[1]] : null, '2e':r=>[r[1]], pi:r=>r.length===3 ? [r[2]] : r.length===4 ? [r[1]] : null, laag:r=>[r[r.length-1]], '3e':r=>[r[2]]};
  function uitkomst(P, qi, N){ const q = WZ_Q[qi], n = q.n, uit = {ok:0, n:0, fout:null, vb:null, wat:''};
    DK.met(P, P.oi, qi, ()=>{ for(let t=0;t<N && uit.n<200;t++){ const H0 = DK.deel(), calls = CT.sim(H0, 0, '').calls, st = DK.start(H0, calls, 0); if(!st) continue; const sa = st.trump===4;
        if(n==='Uitkomen tegen SA' ? !sa || st.level>5 : n==='Uit kleintjes' ? false : sa) continue; if((n==='Aas-heer op 5-niveau')!==(st.level>4) && /^(Aas|Van)/.test(n)) continue; if(st.level>5 && /^Uitkomen/.test(n)) continue;
        const h = st.hands[3], c = gAI(DK.kloon(st), 3), su = gSuit(c), r = h.filter(x=>gSuit(x)===su).map(gRank).sort((a, b)=>b-a), R = gRank(c), f = sa ? 'leadLen' : 'leadSuit'; if(su===st.trump || r.length<3 || su===gPartnerSuit(st, 3)) continue; let g = null;
        if(/^Uitkomen/.test(n)) g = r[0]>=11 && r[0]<14+(sa ? 1 : 0) && r[1]<=9 ? laag[state[f]](r) : null;
        else if(n==='Uit kleintjes') g = r[0]<=9 && !(state[f]==='rl' && !sa) ? klein[state[sa ? 'xs' : 'xt']](r) : null;
        else if(/^(Van|Aas)/.test(n)) g = r[0]===14 && r[1]===13 && r[2]<12 ? [n==='Van aas-heer' ? (state.leadAK==='K' ? 13 : 14) : state.ak5==='A' ? 14 : 13] : null;
        else if(n==='Uit een serie') g = r[0]===13 && r[1]===12 && r[2]<11 ? [state.lt && state.lt.HVX && state.lt.HVX[1]==='V' ? 12 : 13] : null;
        if(!g) continue; uit.n++; const vb = {na:calls.join(' '), hand:CK.str(h), wat:'komt uit met '+kn(c)}; if(g.includes(R)){ uit.ok++; uit.vb = uit.vb || vb; } else uit.fout = uit.fout || Object.assign(vb, {moet:g.map(x=>kn(su*13+x-2)).join(' of ')}); } });
    return uit; }
  return {uitkomst}; })());
