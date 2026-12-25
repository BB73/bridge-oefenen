// Leest partner een bod zoals de robot het zelf biedt? Aanvulling op toets.js, die alleen kijkt naar wie het bod doet (zo werd 1♣ – (1♥) – 1♠ gemist: altijd een vijfkaart, gelezen als vierkaart).
// Een melding is een verdenking: soms vangt een aparte regel van de robot het al op. "0" bij 2SA of 4SA betekent meestal dat de betekenis elders in de code staat.
// v824: alle verdenkingen zijn nagespeeld met het model zoals het bod echt geboden wordt (drie kaarten). Wat overblijft, verandert meestal niets aan de bieding of scoort slechter als partner het 'goed' leest:
// nieuwe kleur na partners volgbod (8–12), 2♠ na 2♣ – 2♦ (5+), 2♣/2♦ herhalen (6+), 2♥ na 1♥ – 1♠ – 2♣ (3+).
// node tools/systeemkaart/lezing.js [poort] [handen per situatie] [kaart.json of preset:<id>]
// Per situatie uit regels-*.js: willekeurige handen bieden, per bod de kortste lengte die echt voorkwam naast wat brModel partner laat denken.
// "te weinig" = partner mist een kaart die er altijd is (vanaf een vijfkaart, of vier tegen minder); "te veel" = partner rekent op kaarten die er vaak niet zijn.
const fs = require('fs'), path = require('path'), open = require('../nacontrole/open');
const [port, N, wie] = [+(process.argv[2]||8765), +(process.argv[3]||3000), process.argv[4]||path.join(__dirname, 'kaarten/2over1-a.json')];
(async()=>{ const {b, p} = await open(port);
  for(const f of fs.readdirSync(__dirname).filter(x=>/^regels.*\.js$/.test(x)).sort()) await p.addScriptTag({content:fs.readFileSync(path.join(__dirname, f), 'utf8')});
  await p.evaluate(k=>{ if(k.sk) Object.assign(state, k.sk); else { const P = PRESETS[k.preset]; Object.assign(state, JSON.parse(JSON.stringify(P.opts))); state.card = CARDKEYS.filter(x=>P.card.includes(x)); } state.oppSys = 'eigen'; sysGlobals(); },
    /^preset:/.test(wie) ? {preset:wie.slice(7)} : {sk:JSON.parse(fs.readFileSync(wie, 'utf8'))});
  const lijst = await p.evaluate(()=>[...new Set(SK.R.filter(r=>!r.bij || r.bij()).flatMap(r=>[].concat(r.na)))]);
  let fout = 0;
  for(const na of lijst){ const uit = await p.evaluate(([na, N])=>{
      let z = 794; const rnd = ()=>{ z = (z+0x6D2B79F5)>>>0; let t = z; t = Math.imul(t^(t>>>15), t|1); t ^= t+Math.imul(t^(t>>>7), t|61); return ((t^(t>>>14))>>>0)/4294967296; };
      const deck = [...Array(52).keys()], calls = na ? na.split(' ') : [], dl = ((-calls.length)%4+4)%4, eigen = calls.map((x, j)=>j).filter(j=>(dl+j)%4===0), G = {};
      const bied = (h, c)=>{ try{ return (brBidV({we:false, they:false}, h, c, dl)||{bid:'pas'}).bid; }catch(e){ return 'ERR'; } };
      for(let t=0, n=0, t0=Date.now();n<N && Date.now()-t0<8000;t++){ for(let k=0;k<13;k++){ const j = k+Math.floor(rnd()*(52-k)); [deck[k], deck[j]] = [deck[j], deck[k]]; } const h = makeHand(deck.slice(0, 13));
        if(!eigen.every(j=>bied(h, calls.slice(0, j))===calls[j])) continue; n++; const y = bied(h, calls); if(y==='pas') continue; (G[y] = G[y]||[]).push(h); }
      const r = [];
      for(const [y, H] of Object.entries(G)){ if(H.length<25) continue; const m = brModel(calls.concat(y), (dl+2)%4);
        { const P = H.map(h=>h.hcp).sort((a, b)=>a-b), q = f=>P[Math.floor((P.length-1)*f)], buiten = P.filter(n=>n<m.lo-2 || n>m.hi+2).length/P.length;      // punten: twee speling, want steun- en lengtepunten tellen soms mee
          if(buiten>.15) r.push('punten: '+y+' gelezen als '+m.lo+'-'+m.hi+', is meestal '+q(.05)+'-'+q(.95)+' ('+Math.round(100*buiten)+'% erbuiten, '+P.length+' handen)'); }
        for(let i=0;i<4;i++){ const L = H.map(h=>h.len[i]).sort((a, b)=>a-b), min = L[Math.floor(L.length*.01)], mist = L.filter(n=>n<m.len[i]).length/L.length;
          if(min>=4 && m.len[i]<min) r.push('te weinig: '+y+' heeft altijd '+min+'+ '+'SHDC'[i]+', gelezen als '+m.len[i]+' ('+L.length+' handen)');
          if(mist>.1) r.push('te veel: '+y+' gelezen als '+m.len[i]+'+ '+'SHDC'[i]+', klopt niet bij '+Math.round(100*mist)+'% ('+L.length+' handen)'); } }
      return r; }, [na, N]);
    if(uit.length){ fout += uit.length; console.log('na ['+(na||'niets')+']\n   '+uit.join('\n   ')); } }
  console.log(lijst.length+' situaties, '+fout+' keer leest partner iets anders dan er geboden wordt'); await b.close(); })();
