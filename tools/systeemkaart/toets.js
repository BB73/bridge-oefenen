// Toets: doet de robot wat er op de systeemkaart staat, op de kaart van elke speler? Draaien vóór elke versie (python3 -m http.server 8765 in de repo).
// node tools/systeemkaart/toets.js [poort] [aantal handen] [kaart] [filter]
//   kaart: alle (standaard: de standaardkaarten van de app + kaarten/*.json) | preset:<id> | <bestand.json> | los:<n> of los:<n>@<vanaf> (n kaarten met willekeurige keuzes) | spelers:<spelcheck.json> (alle kaarten uit de database)
// "plicht" = handen waarvoor de regel geldt, "belofte" = alle willekeurige handen waarmee de robot het bod van de regel doet.
// Regels die niet op een kaart staan (bij) worden voor die kaart overgeslagen.
const fs = require('fs'), path = require('path'), os = require('os');
const [port, N, wie, filt] = [+(process.argv[2]||8765), +(process.argv[3]||60), process.argv[4]||'alle', process.argv[5]||''];
const lees = f => JSON.parse(fs.readFileSync(f, 'utf8'));
async function kaarten(p){
  if(/^preset:/.test(wie)) return [{naam:wie, preset:wie.slice(7)}];
  if(/^los:/.test(wie)){ const [n, van] = wie.slice(4).split('@').map(Number); return Array.from({length:n}, (_, i)=>({naam:'los '+(i+(van||1)), los:i+(van||1)})); }
  if(/^spelers:/.test(wie)){ const m = new Map(); for(let r of Object.values(lees(wie.slice(8)))){ try{ if(typeof r==='string') r = JSON.parse(r); let s = typeof r.sk==='string' ? JSON.parse(r.sk) : r.sk; for(const k of [].concat(s)) if(k && k.card){ const q = JSON.stringify(k); m.set(q, (m.get(q)||0)+1); } }catch(e){} }
    return [...m].map(([q, n], i)=>({naam:'speler '+(i+1)+' ('+n+' spellen)', sk:JSON.parse(q)})); }
  if(wie!=='alle') return [{naam:path.basename(wie), sk:lees(wie)}];
  const ids = await p.evaluate(()=>Object.keys(PRESETS)), dir = path.join(__dirname, 'kaarten');
  return fs.readdirSync(dir).filter(f=>/\.json$/.test(f)).sort().map(f=>({naam:f, sk:lees(path.join(dir, f))})).concat(ids.map(id=>({naam:'preset:'+id, preset:id})));
}
async function regels(p){ for(const f of fs.readdirSync(__dirname).filter(x=>/^regels.*\.js$/.test(x)).sort()) await p.addScriptTag({content:fs.readFileSync(path.join(__dirname, f), 'utf8')}); }
// zet de kaart klaar in de app en geeft de nummers van de regels die erop staan
const zet = (p, K) => p.evaluate(({sk, preset, los})=>{
  window.__leeg = window.__leeg || JSON.stringify(state); const keep = JSON.parse(window.__leeg); for(const k of Object.keys(state)) delete state[k]; Object.assign(state, keep); WZ_OKEYS.forEach(k=>{ delete state[k]; });
  if(sk) Object.assign(state, JSON.parse(JSON.stringify(sk))); else { const P = PRESETS[preset || 'app']; Object.assign(state, JSON.parse(JSON.stringify(P.opts))); state.card = CARDKEYS.filter(k=>P.card.includes(k)); }
  if(los) SK.los(los);
  state.oppSys = 'eigen'; sysGlobals(); window.__zaad = 20261225; return {nrs:SK.R.map((r, i)=>!r.bij || r.bij() ? i : -1).filter(i=>i>=0), kaart:JSON.stringify(glSkSnap())}; }, K);
const toets = (p, i) => p.evaluate(([i, N])=>{ const r = SK.R[i];
  let z = (window.__zaad + i*7919)>>>0; const rnd = ()=>{ z = (z+0x6D2B79F5)>>>0; let t = z; t = Math.imul(t^(t>>>15), t|1); t ^= t+Math.imul(t^(t>>>7), t|61); return ((t^(t>>>14))>>>0)/4294967296; };      // vaste reeks handen: twee keer draaien geeft hetzelfde
  const deck = [...Array(52).keys()], hand = ()=>{ for(let k=0;k<13;k++){ const j = k+Math.floor(rnd()*(52-k)); [deck[k], deck[j]] = [deck[j], deck[k]]; } return deck.slice(0, 13); };
  window.__oppMulti = r.multi ? true : undefined; state.oppSys = r.opp || 'eigen'; const out = {blok:r.blok, tekst:r.tekst, nooit:!r.als||!!(r.nooit&&r.nooit()), ctx:[]}, kws = r.kw===undefined ? [false, true] : [r.kw];
  for(const na of [].concat(r.na)){ const calls = na ? na.split(' ') : [], dl = ((-calls.length)%4+4)%4, o = {na, n:0, ok:0, fout:{}, b:0, bs:0, bf:{}};
    const bied = (c, h, kw)=>{ let y = null; try{ y = brBidV({we:kw, they:!!r.tkw}, h, calls, dl); }catch(e){ return {bid:'ERR '+e.message, why:''}; } if(y && y.bid!=='pas' && !bidLegal({calls, dealer:dl}, y.bid)) return {bid:'ongeldig '+y.bid, why:y.why}; return y || {bid:'niets', why:''}; };
    // wat de speler eerder in deze bieding deed moet kloppen met de hand (ook een eigen pas)
    const eigen = calls.map((x, j)=>j).filter(j=>(dl+j)%4===0), past = (h, kw)=>eigen.every(j=>{ let y = null; try{ y = brBidV({we:kw, they:!!r.tkw}, h, calls.slice(0, j), dl); }catch(e){} return (y ? y.bid : 'pas')===calls[j]; });
    const st = c=>CK.str(c), noteer = (m, k, t)=>{ const f = m[k] = m[k]||{n:0, ex:[]}; f.n++; if(f.ex.length<2) f.ex.push(t.replace(/\uFE0E/g, '')); };
    if(r.als) for(let t=0, t0=Date.now();t<600000 && o.n<N && Date.now()-t0<(o.n ? 9000 : 5000);t++){ const c = hand(), h = makeHand(c); if(!r.als(h, na)) continue; const kw = kws[o.n%kws.length]; if(!past(h, kw)) continue; const y = bied(c, h, kw); o.n++; const m = typeof r.moet==='function' ? r.moet(h, na) : r.moet;
      if(m[0]==='*niet pas' ? y.bid!=='pas' && !/^(ERR|ongeldig)/.test(y.bid) : m.includes(y.bid)) o.ok++; else noteer(o.fout, y.bid, st(c)+' '+h.hcp+'p, moet '+m.join('/')+' | '+(y.why||'')); }
    if(r.belooft) for(let t=0, u=0, t1=Date.now();u<N*25 && t<400000 && Date.now()-t1<6000;t++){ const c = hand(), h = makeHand(c), kw = kws[t%kws.length]; if(!past(h, kw)) continue; u++; const y = bied(c, h, kw), f = r.belooft[y.bid]; if(!f) continue; o.b++; if(f(h, na)) o.bs++; else noteer(o.bf, y.bid, st(c)+' '+h.hcp+'p | '+(y.why||'')); }
    out.ctx.push(o); }
  return out; }, [i, N]);
(async()=>{
  const open = require('../nacontrole/open'), werk = Math.max(1, Math.min(4, os.cpus().length)), eerste = await open(port); await regels(eerste.p);
  const lijst = await kaarten(eerste.p), taken = [], res = lijst.map(()=>[]);
  for(let k=0;k<lijst.length;k++){ const z = await zet(eerste.p, lijst[k]); lijst[k].snap = z.kaart; const teksten = await eerste.p.evaluate(()=>SK.R.map(r=>r.blok+' '+r.tekst)); const nrs = z.nrs.filter(i=>!filt || new RegExp(filt, 'i').test(teksten[i])); lijst[k].n = nrs.length; for(let a=0;a<nrs.length;a+=30) taken.push([k, nrs.slice(a, a+30)]); }
  const doe = async x => { for(;;){ const t = taken.shift(); if(!t) break; await zet(x.p, lijst[t[0]]); for(const i of t[1]) res[t[0]].push([i, await toets(x.p, i)]); } await x.b.close(); };
  const ps = [doe(eerste)]; for(let w=1;w<werk;w++) ps.push((async()=>{ const x = await open(port); await regels(x.p); await doe(x); })()); await Promise.all(ps);
  let totaal = 0;
  lijst.forEach((K, k)=>{ let fout = 0, n = 0, s = 0, bn = 0, bs = 0; const uit = [];
    for(const [, x] of res[k].sort((a, b)=>a[0]-b[0])){ const r = []; let bad = false, iets = false;
      for(const c of x.ctx){ n += c.n; s += c.n-c.ok; bn += c.b; bs += c.b-c.bs; if(c.n || c.b) iets = true; if(c.ok===c.n && c.bs===c.b) continue; bad = true;
        r.push('   na ['+(c.na||'niets')+'] plicht '+c.ok+'/'+c.n+', belofte '+c.bs+'/'+c.b);
        for(const [b, f] of Object.entries(c.fout)) r.push('      biedt '+b+' ('+f.n+'x)  '+f.ex.join('\n                     '));
        for(const [b, f] of Object.entries(c.bf)) r.push('      '+b+' zonder de belofte ('+f.n+'x)  '+f.ex.join('\n                     ')); }
      if(!iets && !x.nooit){ bad = true; r.push('   geen enkele hand gevonden: de regel wordt niet getoetst'); }
      if(bad){ fout++; uit.push('FOUT '+x.blok+': '+x.tekst, ...r); } }
    totaal += fout; console.log('== '+K.naam+': '+(K.n-fout)+' van '+K.n+' regels goed | plicht fout '+s+' van '+n+' | belofte fout '+bs+' van '+bn); if(uit.length) console.log(uit.join('\n')); if(uit.length && K.los) console.log('   kaart: '+K.snap); });
  console.log(totaal ? '\nNIET GOED: '+totaal+' regels met een afwijking' : '\nAlles goed op '+lijst.length+' kaarten'); process.exit(totaal ? 1 : 0);
})();
