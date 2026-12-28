// NF, 1F en MF (Bas, 26 dec 2026: "daar moet absolute duidelijkheid over zijn"). node tools/keuring/labels.js [poort] [spellen per kaart] [zaad]
// 1 een vaste tabel: elk bod heeft het label dat bij de systeemkaart en de bron hoort (bronnen: bronnen.json, v842). 2 op alle standaardkaarten, kaarten van spelers en willekeurige kaarten: niemand past op 1F of MF,
// de uitleg spreekt het label niet tegen, en het woord forcing staat niet nog eens los in de uitleg.
const fs = require('fs'), path = require('path'), L = require('./lib');
// c = bieding met - voor pas, l = het label van het laatste bod, k = kaart (standaard sayc), plus/min/o = conventies erbij, eraf, andere keuzes
const T = [
  {c:'1S', l:'nf'}, {c:'1N', l:'nf'}, {c:'2C', l:'mf'}, {c:'2H', l:'nf'}, {c:'3D', l:'nf'},
  {c:'1C - 1H', l:'r1'}, {c:'- - 1C - 1H', l:'nf'}, {c:'- 1C - 1H', l:'r1'}, {c:'1H - 1N', l:'nf'}, {c:'1H - 2H', l:'nf'}, {c:'1H - 3H', l:'nf'}, {c:'1H - 4H', l:'nf'},
  {c:'1S - 2C', l:'r1'}, {c:'1S - 2C', l:'mf', plus:['twee1']}, {c:'1S - 1N', l:'r1', plus:['twee1'], o:{t1n:'forcing'}}, {c:'1S - 1N', l:'nf', plus:['twee1'], o:{t1n:'semi'}}, {c:'1D - 2C', l:'r1', plus:['twee1'], o:{t1d:'tien'}},
  {c:'1C - 2C', l:'nf', min:['inverted']}, {c:'1C - 2C', l:'r1', plus:['inverted'], min:['twalsh']},
  {c:'1C - 2S', l:'mf', o:{jsr:'sterk'}}, {c:'1C - 2S', l:'nf', o:{jsr:'zwak'}}, {c:'1H - 2N', l:'mf', plus:['jac2n']}, {c:'1H - 4C', l:'mf', plus:['splinter']},
  {c:'1C - 1H - 1S', l:'nf'}, {c:'1D - 1S - 2C', l:'nf'}, {c:'1D - 1S - 2D', l:'nf'}, {c:'1D - 1S - 2H', l:'r1'}, {c:'1D - 2C - 2H', l:'mf'}, {c:'1D - 1S - 3C', l:'mf'}, {c:'1D - 1S - 3S', l:'nf'}, {c:'1H - 2H - 3C', l:'r1'}, {c:'1H - 2C - 2D', l:'r1'},
  {c:'1D - 1S - 2H - 2S', l:'r1'}, {c:'1D - 1S - 2H - 3C', l:'mf'}, {c:'1D - 1H - 1S - 2C', l:'mf', plus:['vierde'], o:{fkf:'gf'}}, {c:'1D - 1H - 1S - 2C', l:'r1', plus:['vierde'], o:{fkf:'inv'}},
  {c:'1D - 1S - 2N - 3S', l:'mf'}, {c:'1D - 1S - 2N - 3H', l:'mf'}, {c:'1C - 1S - 2C - 2H', l:'r1'}, {c:'1C - 1S - 1N - 2H', l:'nf', min:['checkback', 'nmf']}, {c:'1C - 1H - 1N - 2S', l:'mf', min:['checkback', 'nmf']}, {c:'1C - 1S - 2C - 2S', l:'nf'}, {c:'1C - 1S - 2C - 3C', l:'nf'},
  {c:'1C - 1H - 1N - 2C', l:'r1', plus:['checkback'], o:{cbv:'een'}}, {c:'1C - 1H - 1N - 2D', l:'mf', plus:['checkback'], o:{cbv:'twee'}},
  {c:'1C - 1S - 1N - 2C - 2D - 3C', l:'mf', plus:['checkback'], min:['nmf', 'twalsh'], o:{cbv:'een'}}, {c:'1D - 1H - 1N - 2C - 2D - 3D', l:'mf', plus:['checkback'], min:['nmf'], o:{cbv:'een'}}, {c:'1C - 1S - 1N - 2C - 2D - 3D', l:'mf', plus:['checkback'], min:['nmf', 'twalsh'], o:{cbv:'een'}},
  {c:'1N - 2C', l:'r1'}, {c:'1N - 2D', l:'r1', plus:['jacoby']}, {c:'1N - 2D - 2H', l:'nf', plus:['jacoby']}, {c:'1N - 2D - 2H - 3H', l:'nf', plus:['jacoby']}, {c:'1N - 2D - 2H - 3C', l:'mf', plus:['jacoby']}, {c:'1N - 2N', l:'nf'}, {c:'1N - 4N', l:'nf'}, {c:'1N - 4D', l:'r1', plus:['texas']},
  {c:'2C - 2D', l:'mf'}, {c:'3N - 4C', l:'nf', plus:['gambling']}, {c:'2H - 2N', l:'r1'}, {c:'2H - 3H', l:'nf'}, {c:'2H - 2S', l:'r1', min:['muiderberg']}, {c:'2D', l:'nf', k:'nbb'}, {c:'2D - 2H', l:'nf', k:'nbb'},
  {c:'1C 1D 1S', l:'r1'}, {c:'1C 1S 2H', l:'r1'}, {c:'1S 2H 3C', l:'mf'}, {c:'1S 2D 2H', l:'r1', plus:['twee1']}, {c:'1C X 1H', l:'r1'}, {c:'1S X 2C', l:'nf'}, {c:'1H 2C 3C', l:'r1'}, {c:'1C 1S X - 2D - 2H', l:'nf'},
  {c:'1C 1H - 1S', l:'nf', o:{nkv:'nf'}}, {c:'1C 1H - 1S', l:'r1', o:{nkv:'f1'}}, {c:'1D 1S - 2H', l:'nf', o:{nkv:'f1n'}}, {c:'1C 1H - 2C', l:'r1'}, {c:'2H 2S - 3D', l:'r1'}, {c:'1C 1H - 2H', l:'nf'}, {c:'1H X - 2H', l:'r1'}, {c:'1D X 1S 2S', l:'nf'}, {c:'1D X 1S 2D', l:'r1'}, {c:'1H X - 2C', l:'nf'},
  {c:'1N - 3C', l:'r1', plus:['texas'], min:['puppet1']}, {c:'1N - 3C - 3D', l:'nf', plus:['texas'], min:['puppet1']}, {c:'1C 1S X 1N - - 2N - 3H', l:'nf'},
  {c:'1C 2S 3D', l:'r1', plus:['rubensohl']}, {c:'1C 2D 3C', l:'nf', plus:['rubensohl']},
];
(async()=>{ const [port, N, zaad] = [+(process.argv[2]||8765), +(process.argv[3]||1500), +(process.argv[4]||1)], b = await L.browser(), dir = path.join(L.root, 'tools/systeemkaart/kaarten'), regels = fs.readdirSync(path.join(L.root, 'tools/systeemkaart')).filter(x=>/^regels.*\.js$/.test(x)).sort().map(f=>path.join(L.root, 'tools/systeemkaart', f));
  const open = async () => { const p = await L.pagina(await L.context(b), port); for(const f of [path.join(L.root, 'tools/controle/lib.js'), path.join(L.root, 'tools/nacontrole/chk.js'), ...regels, path.join(__dirname, 'pagina.js')]) await p.addScriptTag({content:fs.readFileSync(f, 'utf8')}); return p; };
  const p = await open(), fout = await p.evaluate(T=>T.map(t=>{ K.kaart({preset:t.k||'sayc'}); state.oppSys = 'eigen'; state.card = state.card.filter(x=>!(t.min||[]).includes(x)); (t.plus||[]).forEach(x=>{ if(!state.card.includes(x)) state.card.push(x); }); Object.assign(state, t.o||{}); sysGlobals();
    const c = t.c.split(' ').map(x=>x==='-' ? 'pas' : x), s = fSoort(c, 0)[c.length-1]; return s===t.l ? '' : t.c+' ('+(t.k||'sayc')+' '+[...(t.plus||[]), ...(t.min||[]).map(x=>'zonder '+x), ...(t.o ? [JSON.stringify(t.o)] : [])].join(' ')+'): '+FS_NM[s]+', moet '+FS_NM[t.l]+' zijn'; }).filter(Boolean), T);
  const ids = await p.evaluate(()=>Object.keys(PRESETS)); await p.context().close(); let n = 0; const M = {};
  const kaarten = [...ids.map(id=>({preset:id, naam:id})), ...fs.readdirSync(dir).filter(f=>/\.json$/.test(f)).map(f=>({naam:f, sk:JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))})), ...[1,2,3,4].map(i=>({naam:'los '+(9000+zaad*10+i), los:9000+zaad*10+i}))];
  await L.parallel(kaarten, 4, async (k, ix) => { const p = await open(), r = await p.evaluate(([k, N, z])=>{ K.kaart(k); zaai(z); const F = {}; let n = 0; const meld = (s, ex) => { const q = F[s] = F[s]||{n:0, ex}; q.n++; };
      for(let g=0;g<N;g++){ const hs = CT.deal().map(makeHand), calls = [], W = [], d = g%4, stil = g%3===0; while(!brDone(calls) && calls.length<40){ const s = (d+calls.length)%4, r = stil && s%2!==d%2 ? {bid:'pas', why:''} : K.bod(hs[s], calls, d, ['', 'NZ', 'OW', 'Allen'][(g>>2)%4]); calls.push(r.bid); W.push(r.why||''); }
        let S; try{ S = fSoortDeal(calls, d); }catch(e){ meld('vastloper: '+e.message, calls.join(' ')); continue; }
        calls.forEach((c, i)=>{ const bod = /^[1-7]/.test(c); if(bod!==!!S[i]){ meld('bod zonder label of pas met label', calls.slice(0, i+1).join(' ')); return; } if(!bod) return; n++; const ex = calls.slice(0, i+1).join(' ');
          if(S[i]!=='nf' && calls[i+1]==='pas' && calls[i+2]==='pas') meld('gepast op '+FS_NM[S[i]]+' "'+W[i].replace(/\d+/g, '#').slice(0, 50)+'"', ex+' met '+hs[(d+i+2)%4].suits.map(a=>a.map(r=>'--23456789TJQKA'[r]).join('')||'-').join('.'));
          const gepast = calls.slice(0, i).some((x, j)=>x==='pas' && (i-j)%4===0) , t = W[i], rest = fsClean(t); if(S[i]==='nf' && !gepast && !fsManche(c) && /mancheforcing/.test(t) && !/partner|dus 1SA/.test(t)) meld('NF, maar de uitleg zegt mancheforcing: "'+t.slice(0, 60)+'"', ex);
          if(/(^|[|,:(] ?)(niet |manche)?forcing(?! (→|pas))/i.test(rest)) meld('los woord forcing in "'+rest.slice(0, 60)+'"', ex); }); }
      return {F, n}; }, [k, N, zaad*1000+ix]); n += r.n; for(const s in r.F){ const q = M[s] = M[s]||{n:0, ex:r.F[s].ex, wie:[]}; q.n += r.F[s].n; q.wie.push(k.naam); } await p.context().close(); });
  await b.close(); fout.forEach(x=>console.log('FOUT tabel '+x)); Object.entries(M).sort((a, b)=>b[1].n-a[1].n).forEach(([s, q])=>console.log('FOUT '+q.n+'x '+s+' na ['+q.ex+'] kaart '+q.wie.slice(0, 4).join(', ')));
  const f = fout.length+Object.keys(M).length; console.log(f ? '\nNIET GOED: '+f+' keer' : '\nAlles goed: '+T.length+' vaste labels en '+n+' biedingen op '+kaarten.length+' kaarten, niemand past op 1F of MF'); process.exit(f ? 1 : 0); })();
