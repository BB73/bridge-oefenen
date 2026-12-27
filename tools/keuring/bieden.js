// Robots bieden duizenden spellen op elke kaart; elke beurt wordt nagekeken (pagina.js). node tools/keuring/bieden.js [spellen per kaart] [zaad] [vergelijk met, standaard origin/main]
// FOUT = een melding die in de versie die nu live staat niet voorkomt, plus alles wat nooit mag: een vastloper, een bod zonder uitleg, of een ander bod bij heel spel, samen spelen of de robots met dezelfde kaart.
const fs = require('fs'), path = require('path'), L = require('./lib');
const N = +(process.argv[2]||4000), zaad = +(process.argv[3]||1), ref = process.argv[4], NOOIT = ['vastloper', 'geen uitleg', 'gelijk'];
const PUNT = [['forcing', 'Forcing blijft forcing'], ['uitleg', 'Uitleg klopt met de hand'], ['alert', 'Alerts kloppen met de hand'], ['gat', 'Geen gaten tussen de punten'], ['vastloper', 'Hele biedingen zonder vastlopers'], ['geen uitleg', 'Elk bod heeft uitleg'], ['gelijk', 'Heel spel, samen spelen en robots bieden hetzelfde']];
(async()=>{ const js = fs.readFileSync(path.join(__dirname, 'pagina.js'), 'utf8'), dir = path.join(L.root, 'tools/systeemkaart/kaarten'), [pn, po] = [await L.serveer(L.root), await L.serveer(L.live(ref))], b = await L.browser();
  const regels = fs.readdirSync(path.join(L.root, 'tools/systeemkaart')).filter(x=>/^regels.*\.js$/.test(x)).sort().map(f=>fs.readFileSync(path.join(L.root, 'tools/systeemkaart', f), 'utf8'));
  const open = async port => { const c = await L.context(b), p = await L.pagina(c, port); for(const f of [fs.readFileSync(path.join(L.root, 'tools/controle/lib.js'), 'utf8'), fs.readFileSync(path.join(L.root, 'tools/nacontrole/chk.js'), 'utf8'), ...regels, js]) await p.addScriptTag({content:f}); return p; };
  const p0 = await open(pn), ids = await p0.evaluate(()=>Object.keys(PRESETS)); await p0.context().close();
  const kaarten = [...ids.map(id=>({preset:id, naam:id})), ...fs.readdirSync(dir).filter(f=>/\.json$/.test(f)).map(f=>({naam:f, sk:JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))})), ...[1,2,3,4].map(i=>({naam:'los '+(9000+zaad*10+i), los:9000+zaad*10+i}))];
  const A = {}; let beurten = 0;
  await L.parallel(kaarten, 3, async k => { const p = await open(pn), o = await open(po), r = await p.evaluate(([k, N, z])=>{ const g = K.gelijk(Math.ceil(N/8), z, k); K.kaart(k); const r = K.run(N, z); for(const s in g.M) r.M[s] = Object.assign(r.M[s]||{}, g.M[s]); return r; }, [k, N, zaad]); beurten += r.beurten;
    const lijst = []; for(const s in r.M) for(const t in r.M[s]) lijst.push([s, t, r.M[s][t].ex, r.M[s][t].n]);
    const al = await o.evaluate(([k, l])=>{ K.kaart(k); return l.map(([s, t, x])=>K.na(x, s)); }, [k, lijst.map(x=>NOOIT.includes(x[0]) ? ['geen', '', {hand:[...Array(13).keys()], calls:[], W:[], dealer:0, vul:''}] : x)]);
    lijst.forEach(([s, t, x, n], i)=>{ const q = (A[s] = A[s]||{})[t] = A[s][t]||{n:0, nieuw:false, wie:[], x}; q.n += n; q.wie.push(k.naam); if(!al[i]) q.nieuw = true; });
    await p.context().close(); await o.context().close(); });
  await b.close(); let fout = 0; const uit = [];
  console.log(kaarten.length+' kaarten, '+beurten+' beurten nagekeken');
  for(const [s, naam] of PUNT){ const l = Object.entries(A[s]||{}).sort((a, b)=>b[1].n-a[1].n), nw = l.filter(x=>x[1].nieuw); fout += nw.length;
    uit.push({punt:naam, goed:!nw.length, tekst:nw.length ? nw.length+' nieuwe fouten' : l.length ? 'niets nieuws; '+l.length+' oude meldingen staan nog open' : 'geen enkele melding', oud:l.filter(x=>!x[1].nieuw).map(([t, q])=>(t || q.x.t).slice(0, 200))});
    console.log('\n'+naam+': '+uit[uit.length-1].tekst); for(const [t, q] of (process.env.ALLES ? l : nw).slice(0, +(process.env.MAX||25))) console.log((q.nieuw ? 'FOUT ' : 'open ')+q.n+'x '+(t || q.x.t).slice(0, 200)+'\n     '+q.x.str+' na ['+q.x.calls.join(' ')+'] kaart '+q.wie.slice(0, 5).join(', ')+(q.wie.length>5 ? ' …' : '')); }
  console.log('\nUITSLAG '+JSON.stringify(uit)); process.exit(fout ? 1 : 0); })();
