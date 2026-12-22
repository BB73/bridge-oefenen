// Vaste toets: gespeelde spellen waarin de robot een fout maakte. Draaien vóór elke versie (python3 -m http.server 8765 in de repo).
// Nieuw foutspel: zet het erbij met de versie waarin het is opgelost. hand = ♠.♥.♦.♣, goed = biedingen die mogen.
const T = [
  {v:'v754', dl:0, vul:'', c:['1C','pas','1D','pas'], hand:'64.AK63.AJ5.QT83', goed:['1H'], t:'vierkaart harten niet overslaan'},
  {v:'v756', dl:1, vul:'', c:'pas 2D X pas 3C pas 3N X pas pas'.split(' '), hand:'AQ8.AKJT.Q5.AQT2', goed:['pas'], t:'3SA gedoubleerd: niet naar 4SA'},
  {v:'v756', dl:1, vul:'', c:'pas 1S 2H pas 3H pas 4H pas pas X'.split(' '), hand:'A.AQJ62.QJ875.84', goed:['pas'], t:'4♥ gedoubleerd: niet naar 5♥'},
];
(async()=>{ const {b, p} = await require('./open')(+(process.argv[2]||8765));
  const r = await p.evaluate(T=>{ CT.apply('app'); return T.map(x=>{ const h = CK.parse(x.hand), s = (x.dl+x.c.length)%4, H = []; H[s] = h; const hs = []; hs[s] = makeHand(h); return {n:h.length, bod:CK.bidAt(H, hs, x.dl, x.vul, x.c)}; }); }, T);
  let fout = 0; T.forEach((x, i)=>{ const ok = r[i].n===13 && x.goed.includes(r[i].bod); if(!ok) fout++; console.log(ok ? 'goed' : 'FOUT', x.v, x.t, '→', r[i].bod); });
  await b.close(); process.exit(fout ? 1 : 0); })();
