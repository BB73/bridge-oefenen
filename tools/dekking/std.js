// Meet de standaardafspraken (STD_AFSPR in index.html) met de situaties uit standaard.js.
// node tools/dekking/std.js [poort] [zaad] [aantal handen per situatie]     schrijft /tmp/dekking-std.json
const fs = require('fs'), path = require('path'), os = require('os'), L = require('../keuring/lib'), T = path.join(__dirname, '..');
const [port, zaad, N] = [+(process.argv[2]||8765), +(process.argv[3]||1), +(process.argv[4]||150)];
(async()=>{ const b = await L.browser(), W = Math.max(1, Math.min(4, os.cpus().length)), mk = async () => { const p = await L.pagina(await L.context(b), port), sk = fs.readdirSync(path.join(T, 'systeemkaart')).filter(x=>/^regels.*\.js$/.test(x)).sort().map(x=>'systeemkaart/'+x);
    for(const f of ['controle/lib.js', 'nacontrole/chk.js', ...sk, 'keuring/theorie-zinnen.js', 'dekking/kaart.js', 'dekking/standaard.js', 'dekking/std-meet.js']) await p.addScriptTag({content:fs.readFileSync(path.join(T, f), 'utf8')}); return p; };
  const ps = await Promise.all(Array.from({length:W}, mk)), V = (await Promise.all(ps.map((p, w)=>p.evaluate(([w, W])=>DK.vragen(BIDDABLE.filter((_, i)=>i%W===w), 150), [w, W])))).flat();
  const st = await ps[0].evaluate(()=>STD_AFSPR.flatMap(([g, L])=>L.map(x=>({g, n:x[0], t:x[1], v:x[2]})))), taken = st.slice(), res = {};
  await Promise.all(ps.map(async p => { await p.evaluate(V=>{ window.VV = V; }, V); while(taken.length){ const x = taken.shift(), k = x.g+'|'+x.n; res[k] = await p.evaluate(([k, N, z])=>{ DK.zaad(z); return DK.std(k, VV, N, 'app'); }, [k, N, zaad*77+5]).catch(e=>({fout:e.message.slice(0, 300)})); } }));
  const theorie = await ps[0].evaluate(()=>DK.alles()), los = await ps[0].evaluate(()=>Object.keys(DKS)).then(K=>K.filter(k=>!st.some(x=>x.g+'|'+x.n===k)));
  fs.writeFileSync(path.join(os.tmpdir(), 'dekking-std.json'), JSON.stringify({st, res, los, theorie, oef:V.reduce((o, q)=>{ o[q.k] = (o[q.k]||0)+1; return o; }, {})})); console.log(st.length, 'standaardafspraken;', st.filter(x=>!res[x.g+'|'+x.n]).length, 'zonder situatie;', los.length, 'situaties zonder afspraak'); await b.close().catch(()=>{}); process.exit(0); })();
