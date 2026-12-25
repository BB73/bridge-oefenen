// Historische set: node tools/historie/toets.js [poort] [vergelijk met, standaard origin/main]
// 1 elk afgesproken voorbeeld moet nog goed gaan; 2 geen voorbeeld mag verdwenen of versoepeld zijn ten opzichte van main, tenzij het met Bas' akkoord in gewijzigd.json staat.
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process'), root = path.join(__dirname, '../..');
const [port, ref] = [+(process.argv[2]||8765), process.argv[3]||'origin/main'], NA = 'tools/nacontrole/toets.js', HI = 'tools/historie/voorbeelden.js';
const uitNa = s => { const a = s.indexOf('const T = ['), b = s.indexOf('\n];', a); if(a<0 || b<0) throw Error('lijst T niet gevonden in '+NA); return Function(s.slice(a, b+3)+'\nreturn T;')(); };
const uitHi = s => { const m = {exports:null}; Function('module', s)(m); return m.exports; };
const norm = x => Object.assign({}, x, {c:Array.isArray(x.c) ? x.c : x.c ? x.c.split(' ') : [], vul:x.vul||'', hand:x.hand.replace(/10/g, 'T')});
const sleutel = x => { const n = norm(x); return JSON.stringify([n.c.join(' '), n.hand, n.vul, n.dl||0, n.kaart||'', n.k||0, n.plus||0, n.min||0, n.o||0]); };
const nu = uitHi(fs.readFileSync(path.join(root, HI), 'utf8')), na = uitNa(fs.readFileSync(path.join(root, NA), 'utf8'));
(async()=>{ let fout = 0;
  // de bewaking
  const git = f => { try{ return execFileSync('git', ['show', ref+':'+f], {cwd:root, encoding:'utf8', maxBuffer:1e8, stdio:['ignore', 'pipe', 'ignore']}); }catch(e){ return null; } };
  try{ execFileSync('git', ['rev-parse', '--verify', ref], {cwd:root, stdio:'ignore'}); }catch(e){ console.log('FOUT: '+ref+' niet gevonden, bewaking kan niet draaien (git fetch)'); process.exit(1); }
  const oudH = git(HI), oudN = git(NA), oud = [...(oudH ? uitHi(oudH) : []), ...(oudN ? uitNa(oudN) : [])], heb = new Map([...nu, ...na].map(x=>[sleutel(x), x]));
  const ja = JSON.parse(fs.readFileSync(path.join(__dirname, 'gewijzigd.json'), 'utf8')).map(x=>x.sleutel);
  for(const x of oud){ const s = sleutel(x), y = heb.get(s); if(ja.includes(s)) continue; if(!y || y.goed.some(b=>!x.goed.includes(b))){ fout++; console.log('FOUT '+(y ? 'versoepeld of veranderd' : 'verdwenen')+' ('+x.v+'): '+x.t+'\n   sleutel '+s); } }
  // de voorbeelden (die uit nacontrole draaien met hun eigen script, met hun eigen kaartkeuzes)
  const {b, p} = await require('../nacontrole/open')(port), dir = path.join(root, 'tools/systeemkaart/kaarten');
  const T = nu.map(norm).map(x=>Object.assign(x, x.kaart && /\.json$/.test(x.kaart) ? {sk:JSON.parse(fs.readFileSync(path.join(dir, x.kaart), 'utf8'))} : {}));
  const r = await p.evaluate(T=>{ const leeg = JSON.stringify(state); return T.map(x=>{ for(const k of Object.keys(state)) delete state[k]; Object.assign(state, JSON.parse(leeg)); WZ_OKEYS.forEach(k=>{ delete state[k]; });
    CT.apply(x.sk ? 'app' : x.kaart || 'app'); if(x.sk){ WZ_OKEYS.forEach(k=>{ delete state[k]; }); Object.assign(state, x.sk); } if(x.o) Object.assign(state, x.o); if(x.min) state.card = state.card.filter(k=>!x.min.includes(k)); if(x.plus) state.card = [...new Set(state.card.concat(x.plus))]; state.oppSys = 'eigen'; sysGlobals();
    const h = CK.parse(x.hand), dl = x.dl||0, s = (dl+x.c.length)%4, H = [], hs = []; H[s] = h; hs[s] = makeHand(h); let y = null, e = ''; try{ y = withSys(s%2===1, ()=>brBidV({we:sideVul(x.vul, s%2), they:sideVul(x.vul, 1-s%2)}, hs[s], x.c, (dl-s+4)%4)); }catch(q){ e = q.message; }
    return {n:h.length, bod:e ? 'ERR '+e : y ? y.bid : 'niets', legaal:!y || y.bid==='pas' || bidLegal({calls:x.c, dealer:dl}, y.bid), why:(y&&y.why||'').replace(/\uFE0E/g, '').slice(0, 90)}; }); }, T);
  T.forEach((x, i)=>{ const q = r[i], ok = q.n===13 && q.legaal && x.goed.includes(q.bod); if(!ok){ fout++; console.log('FOUT '+x.v+' na ['+(x.c.join(' ')||'niets')+'] '+x.hand+(q.n!==13 ? ' ('+q.n+' kaarten)' : '')+' biedt '+q.bod+', moet '+x.goed.join('/')+': '+x.t+' | '+q.why); } });
  await b.close();
  let uit = ''; try{ uit = execFileSync('node', [path.join(root, NA), String(port)], {encoding:'utf8'}); }catch(e){ uit = (e.stdout||'')+(e.stderr||''); fout++; console.log('FOUT in '+NA); }
  uit.split('\n').filter(l=>/^(FOUT|ERR|Error)/.test(l)).forEach(l=>console.log(l));
  console.log(fout ? '\nNIET GOED: '+fout+' keer' : '\nAlles goed: '+(nu.length+uit.split('\n').filter(l=>/^goed/.test(l)).length)+' afgesproken voorbeelden, niets verdwenen'); process.exit(fout ? 1 : 0); })();
