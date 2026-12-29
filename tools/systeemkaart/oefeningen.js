// Zeggen de oefeningen hetzelfde als de robot, op de kaart van elke speler? Voor elke conventie op de kaart: oefenvragen maken en het bod van de robot ernaast leggen.
// node tools/systeemkaart/oefeningen.js [poort] [vragen per conventie] [kaart: map (kaarten/*.json) | los:<n>@<vanaf>]
// RUW=1: de vragen zoals de oefening ze maakt, vóór het filter oefBotst (dat vragen tegen de eigen kaart overslaat).
const fs = require('fs'), path = require('path'), [port, N, wie] = [+(process.argv[2]||8765), +(process.argv[3]||20), process.argv[4]||'map'];
(async()=>{ const {b, p} = await require('../nacontrole/open')(port);
  for(const f of fs.readdirSync(__dirname).filter(x=>/^regels.*\.js$/.test(x)).sort()) await p.addScriptTag({content:fs.readFileSync(path.join(__dirname, f), 'utf8')});
  const dir = path.join(__dirname, 'kaarten'), [n, van] = (wie.split(':')[1]||'').split('@').map(Number);
  const lijst = wie==='map' ? fs.readdirSync(dir).filter(f=>/\.json$/.test(f)).map(f=>({naam:f, sk:JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))})) : Array.from({length:n}, (_, i)=>({naam:'los '+(i+(van||1)), los:i+(van||1)}));
  let T = 0, G = 0; const soort = {};
  for(const K of lijst){ const r = await p.evaluate(([K, N, RUW])=>{
      window.__leeg = window.__leeg || JSON.stringify(state); const keep = JSON.parse(window.__leeg); for(const k of Object.keys(state)) delete state[k]; Object.assign(state, keep); WZ_OKEYS.forEach(k=>{ delete state[k]; });
      if(K.sk) Object.assign(state, JSON.parse(JSON.stringify(K.sk))); else { const P = PRESETS.app; Object.assign(state, JSON.parse(JSON.stringify(P.opts))); state.card = CARDKEYS.filter(k=>P.card.includes(k)); SK.los(K.los); }
      state.oppSys = 'eigen'; sysGlobals(); newQuestion.ruw = RUW; const uit = {n:0, ok:0, mis:[]};
      for(const conv of BIDDABLE.filter(c=>state.card.includes(c) || c==='openen')) for(let t=0;t<N;t++){ let q = null; try{ q = newQuestion(conv, 1+Math.floor(Math.random()*4), 'alles'); }catch(e){ continue; }
        if(!q || !q.auction || !q.me || typeof q.answer!=='string' || !/^([1-7][CDHSN]|pas|X|XX)$/.test(q.answer) || (q.conv==='wet' && /^D/.test(String(q.d && q.d.kind || '')))) continue;
        const calls = q.auction.calls.slice(), kd = String(q.d && q.d.kind || ''), opp = q.conv==='tegenmulti' || q.conv==='rubensohl' || q.conv==='ntx' || calls.includes('1N') && calls.includes('X'), extra = /^c-multi/.test(kd) ? 'mlandy' : /^c-landy/.test(kd) ? 'landy' : null, c0 = STDSYS.card.slice(); let a = null;
        if(opp){ state.oppSys = 'std'; if(q.conv==='tegenmulti') STDSYS._multi = true; if(q.conv==='ntx') STDSYS.card.splice(0, 99, ...c0.filter(x=>x!=='dont')); if(extra) STDSYS.card.push(extra); }
        if(q.opp){ state.oppSys = q.opp; sysGlobals(); }
        try{ a = brBidV(q.vul || {we:false, they:false}, q.me, calls, ((-calls.length)%4+4)%4); }catch(e){ a = {bid:'ERR '+e.message, why:''}; } finally{ if(opp){ state.oppSys = 'eigen'; delete STDSYS._multi; STDSYS.card.splice(0, 99, ...c0); } if(q.opp){ state.oppSys = 'eigen'; sysGlobals(); } }
        uit.n++; if(a && (a.bid===q.answer || (q.accept||[]).includes(a.bid))) uit.ok++; else uit.mis.push([conv, calls.join(' '), q.me.hcp+'p '+q.me.len.join('')+' '+q.me.suits.map(s=>s.map(x=>'..23456789TBVHA'[x]).join('')||'-').join(' '), 'oefening '+q.answer, 'robot '+(a ? a.bid+' ('+String(a.why||'').replace(/\uFE0E/g, '').slice(0, 70)+')' : 'niets')]); }
      return uit; }, [K, N, !!process.env.RUW]);
    T += r.n; G += r.ok; console.log('== '+K.naam+': '+r.ok+' van '+r.n+' gelijk'); for(const m of r.mis){ const k = m[0]; (soort[k] = soort[k] || []).push(m.slice(1).join(' | ')); } }
  for(const [k, v] of Object.entries(soort).sort((a, b)=>b[1].length-a[1].length)){ console.log(v.length+'x '+k); v.slice(0, 5).forEach(x=>console.log('     '+x)); }
  console.log('TOTAAL '+G+' van '+T); await b.close(); })();
