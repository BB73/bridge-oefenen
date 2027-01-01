// Hulp voor toets.js: draait de voorbeelden uit spelen.js (1b) en uitleg.js (1c). Geeft per voorbeeld {v, t, ok, wat}.
const {execFileSync} = require('child_process'), path = require('path'), root = path.join(__dirname, '../..');
const inApp = () => { window.HS = {
  id:t=>'SHDC'.indexOf(t[0])*13+'23456789TJQKA'.indexOf(t[1]), kn:c=>'SHDC'[gSuit(c)]+'23456789TJQKA'[gRank(c)-2], kaal:w=>String(w||'').replace(/<[^>]*>/g, '').replace(/\uFE0E/g, ''), lijst:h=>h.replace(/10/g, 'T').replace(/B/g, 'J').split('.').flatMap((g, i)=>[...g].map(r=>HS.id('SHDC'[i]+r))),
  // zet het spel klaar tot en met de gespeelde kaarten; de leider zit op plaats 2, de uitkomer op 3
  stand(x){ CT.apply('app'); delete state.lig; if(x.o) Object.assign(state, x.o); sysGlobals(); sigSync(); LEAD_SUIT = state.leadSuit; LEAD_SA = state.leadLen; const c = x.c.split(' '), ct = brContract(c, x.dl), k = (2-ct.decl+4)%4, H = []; let hs;
    if(x.H) hs = x.H.split(' ').map(HS.lijst); else { const u = (ct.decl+1)%4, m = HS.lijst(x.hand), rest = [...Array(52).keys()].filter(q=>!m.includes(q)).sort((a, b)=>(a*29+7)%53-(b*29+7)%53); hs = [0, 1, 2, 3].map(s=>s===u ? m : rest.splice(0, 13)); }
    if(new Set(hs.flat()).size!==52 || hs.some(h=>h.length!==13)) return null; hs.forEach((h, s)=>{ H[(s+k)%4] = h.slice(); });
    const st = {hands:H, trump:ct.trump, turn:3, trick:[], played:[], voids:[{}, {}, {}, {}], defSuit:null, ns:0, ew:0, over:false, level:ct.level, contract:ct.bid || ct.level+(ct.trump===4 ? 'N' : 'SHDC'[ct.trump]), need:6+ct.level, dbl:ct.dbl, auc:{calls:c, dealer:x.dl, k, vul:x.vul||'', sys:(d, f)=>f()}};
    return (x.L||'').split(' ').filter(Boolean).some(q=>!gPlay(st, st.turn, HS.id(q))) ? null : st; },
  spelen(l){ return l.map(x=>{ try{ const n = x.keer||1, gek = {}; let mis = 0, s0 = HS.stand(x); if(!s0) return {ok:false, wat:'voorbeeld klopt niet: verkeerde kaarten'}; const s = s0.turn, legal = gLegal(s0, s); if(x.wie==='leider' ? s%2 : !(s%2)) return {ok:false, wat:'voorbeeld klopt niet: verkeerde speler aan de beurt'};
      for(const q of [...(x.goed||[]), ...(x.fout||[])]) if(!legal.includes(HS.id(q))) return {ok:false, wat:'voorbeeld klopt niet: '+q+' kan niet'};
      for(let i=0;i<n;i++){ const st = HS.stand(x), c = HS.kn(x.wie==='leider' ? gDeclAI(st, s) : x.wie==='sterk' ? gAIStrong(st, s) : gAI(st, s)); if(x.goed && !x.goed.includes(c) || x.fout && x.fout.includes(c) || x.kleur && c[0]!==x.kleur){ mis++; gek[c] = (gek[c]||0)+1; } }
      return {ok:mis<=(x.max||0), wat:'speelt '+Object.entries(gek).map(([c, k])=>c+(n>1 ? ' ('+k+' van '+n+')' : '')).join(', ')+', moet '+(x.goed ? x.goed.join('/') : x.kleur ? 'kleur '+x.kleur : 'niet '+x.fout.join('/'))}; }catch(e){ return {ok:false, wat:'loopt vast: '+e.message}; } }); },
  uitleg(l){ return l.map(x=>{ try{ let w = '', extra = '';
      if(x.soort==='tip'){ const st = HS.stand(x), c = HS.id(x.kaart); if(!st || st.turn%2 || !gLegal(st, st.turn).includes(c)) return {ok:false, wat:'voorbeeld klopt niet: verkeerde kaarten'}; const r = gTipRule(st, st.turn, c), g = r && r.rule || ''; return {ok:x.rule!==undefined ? g===x.rule : !x.niet.includes(g), wat:'tip is "'+g+'"'}; }
      CT.apply(x.kaart||'app'); delete state.lig; if(x.o) Object.assign(state, x.o); sysGlobals(); sigSync(); LEAD_SUIT = state.leadSuit; LEAD_SA = state.leadLen; const C = x.c ? x.c.split(' ') : [], i = C.length;
      if(x.soort==='bod'){ const q = i%4, h = CK.parse(x.hand), z = withSys(q%2===1, ()=>(x.bron ? brBidS : brBidV)({we:false, they:false}, makeHand(h), C, (4-q)%4)); if(h.length!==13) return {ok:false, wat:'hand heeft '+h.length+' kaarten'}; if(z.bid!==x.bod) extra = 'biedt '+z.bid+' in plaats van '+x.bod+'; '; if(x.bron && z.src!==x.bron) extra += 'label '+(HK_KORT[z.src]||z.src)+' in plaats van '+HK_KORT[x.bron]+'; '; w = z.why; }
      else if(x.soort==='eigen') w = abOwnWhy({calls:C, dealer:(2-i%4+4)%4, vul:'', hands:[], why:[]}, i, x.bod, null);
      else w = alertSet(C.concat(x.bod), '').get(i);
      w = HS.kaal(w); const mist = x.moet.filter(m=>!new RegExp(m).test(w)), teveel = x.niet.filter(m=>new RegExp(m).test(w)); return {ok:!extra && !mist.length && !teveel.length, wat:extra+'"'+w+'"'+(mist.length ? ' mist '+mist.join(', ') : '')+(teveel.length ? ' heeft nog '+teveel.join(', ') : '')}; }catch(e){ return {ok:false, wat:'loopt vast: '+e.message}; } }); } }; };
async function draai(port, l, wat){ const {b, p} = await require('../nacontrole/open')(port); await p.evaluate(inApp); const r = await p.evaluate(([l, wat])=>HS[wat](l), [l, wat]); await b.close(); return r; }
// OUD=1: ging het vóór de reparatie echt mis?
async function oud(l, wat){ const L = require('../keuring/lib'); for(const o of new Set(l.map(x=>x.oud).filter(Boolean))){ const d = l.filter(x=>x.oud===o), r = await draai(await L.serveer(L.live(o)), d, wat); d.forEach((x, i)=>console.log((r[i].ok ? 'LET OP ging daar niet fout' : 'ging daar fout')+' '+x.v+' '+x.t+' → '+r[i].wat)); } }
const samen = (l, r) => l.map((x, i)=>Object.assign({v:x.v, t:x.t}, r[i]));
exports.spelen = async (port, l) => { const r = await draai(port, l, 'spelen'); if(process.env.OUD) await oud(l, 'spelen'); return samen(l, r); };
exports.uitleg = async (port, l) => { const g = l.filter(x=>x.soort!=='analyse'), a = l.filter(x=>x.soort==='analyse'), r = samen(g, await draai(port, g, 'uitleg')); if(process.env.OUD) await oud(g, 'uitleg');
  if(a.length){ let t = ''; try{ t = execFileSync('node', [path.join(root, 'tools/keuring/analyse.js'), String(port), 'vast'], {encoding:'utf8', maxBuffer:1e8}); }catch(e){ t = (e.stdout||'')+(e.stderr||''); } const m = /^VAST (\[.*\])$/m.exec(t), q = m ? JSON.parse(m[1]) : []; r.push(...samen(a, a.map((x, i)=>q[i]||{ok:false, wat:'toets is niet afgemaakt '+t.slice(-200)}))); }
  return r; };
