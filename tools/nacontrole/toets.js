// Vaste toets: gespeelde spellen waarin de robot een fout maakte. Draaien vóór elke versie (python3 -m http.server 8765 in de repo).
// k = afwijkende systeemkaart (t1: 2 over 1 met de storende sprong en Jacoby 2SA; ntx: variant na 1SA–doublet, dont:0 = zonder DONT).
// Nieuw foutspel: zet het erbij met de versie waarin het is opgelost. hand = ♠.♥.♦.♣, goed = biedingen die mogen.
const T = [
  {v:'v754', dl:0, vul:'', c:['1C','pas','1D','pas'], hand:'64.AK63.AJ5.QT83', goed:['1H'], t:'vierkaart harten niet overslaan'},
  {v:'v756', dl:1, vul:'', c:'pas 2D X pas 3C pas 3N X pas pas'.split(' '), hand:'AQ8.AKJT.Q5.AQT2', goed:['pas'], t:'3SA gedoubleerd: niet naar 4SA'},
  {v:'v756', dl:1, vul:'', c:'pas 1S 2H pas 3H pas 4H pas pas X'.split(' '), hand:'A.AQJ62.QJ875.84', goed:['pas'], t:'4♥ gedoubleerd: niet naar 5♥'},
  // tussenbiedingen
  {v:'v757', dl:2, vul:'', c:'1H 1S 2H 3H pas'.split(' '), hand:'KQJ96.K2.104.8542', goed:['3S'], t:'partners cuebid na het volgbod is forcing'},
  {v:'v757', dl:3, vul:'', c:'pas 1C X 1S pas 1N pas pas 2S pas'.split(' '), hand:'5.AK104.K83.A9742', goed:['3H'], t:'partners cuebid na mijn doublet is forcing'},
  {v:'v757', dl:2, vul:'', c:'pas 1D pas 1S X pas'.split(' '), hand:'AQ42.1063.J8732.Q', goed:['2C','2H'], t:'antwoord op doublet: niet hun tweede kleur'},
  {v:'v757', dl:0, vul:'', c:['1C'], hand:'K106.AQ10.AJ92.AK7', goed:['X'], t:'1SA-volgbod is 15–18: met 21 eerst doublet'},
  {v:'v758', dl:0, vul:'', c:'1C 1N pas'.split(' '), hand:'62.KJ985.Q74.863', goed:['2D'], t:'na ons 1SA-volgbod: Jacoby naar harten'},
  {v:'v758', dl:0, vul:'', c:'1C 1N pas 2D pas'.split(' '), hand:'AQ4.Q63.KJ85.A92', goed:['2H'], t:'na ons 1SA-volgbod: transfer uitvoeren'},
  {v:'v758', dl:0, vul:'', c:'1D 1N pas'.split(' '), hand:'KJ62.A985.74.Q63', goed:['2C'], t:'na ons 1SA-volgbod: Stayman'},
  {v:'v758', dl:0, vul:'', c:'pas 1H pas 4H'.split(' '), hand:'83.2.KQ985.KJ764', goed:['pas'], t:'4SA voor de lage kleuren niet na een eerdere pas'},
  {v:'v758', dl:3, vul:'', c:'1H pas 4H'.split(' '), hand:'83.2.KQ985.KJ764', goed:['4N'], t:'4SA voor de lage kleuren als je nog niet paste'},
  {v:'v788', dl:0, vul:'', c:'pas pas 1C pas'.split(' '), hand:'K8632.987.Q743.6', goed:['1S'], t:'5 punten en kort in klaveren: antwoorden op 1 klaveren (gespeeld spel 25 dec)'},
  {v:'v788', dl:2, vul:'', c:'1C pas'.split(' '), hand:'K8632.98.Q743.64', goed:['pas'], t:'5 punten met twee klaveren: passen'},
  {v:'v788', dl:2, vul:'', c:'1D pas'.split(' '), hand:'K8632.987.Q743.6', goed:['pas'], t:'5 punten op 1 ruiten: passen'},
  {v:'v788', dl:2, vul:'', c:'1C X'.split(' '), hand:'K8632.987.Q743.6', goed:['pas'], t:'5 punten na hun doublet: passen'},
  {v:'v762', dl:3, vul:'Allen', c:'pas pas 1N X'.split(' '), hand:'KJT943.J.K943.JT', goed:['2H'], k:{ntx:'dont'}, t:'hun DONT-doublet op onze 1SA is geen strafdoublet: gewoon transfer'},
  {v:'v762', dl:3, vul:'Allen', c:'pas pas 1N X 2H pas 2S pas'.split(' '), hand:'KJT943.J.K943.JT', goed:['3S','4S'], k:{ntx:'dont'}, t:'na hun DONT-doublet en onze transfer verder bieden'},
  {v:'v762', dl:3, vul:'Allen', c:'pas pas 1N X'.split(' '), hand:'KJT943.J.K943.JT', goed:['pas'], k:{ntx:'dont', dont:0}, t:'na een strafdoublet: ontsnappen in DONT-stijl, sterk = pas'},
  {v:'v760', dl:3, vul:'', c:'1D pas 1S pas 2S pas pas'.split(' '), hand:'74.J853.A83.AJ93', goed:['X'], t:'uitpasdoublet na twee kleuren met 4-4'},
  {v:'v760', dl:3, vul:'NZ', c:'1D pas 1S pas 2S pas pas'.split(' '), hand:'74.J853.A83.QJ93', goed:['pas'], t:'uitpasdoublet kwetsbaar pas vanaf 10'},
  {v:'v760', dl:3, vul:'', c:'1D pas 1S pas 2S pas pas'.split(' '), hand:'74.J85.A832.AJ93', goed:['pas'], t:'geen uitpasdoublet met een driekaart ongeboden'},
  {v:'v760', dl:3, vul:'', c:'1D pas 1S pas 2S pas pas X pas'.split(' '), hand:'J6.KQ42.96.K8654', goed:['3C'], t:'partner antwoordt laag op het uitpasdoublet'},
  {v:'v760', dl:3, vul:'', c:'1D pas 1S pas 2S pas pas X'.split(' '), hand:'AT53.AT6.KQ742.7', goed:['pas'], t:'openaar biedt niet zelf door na hun uitpasdoublet'},
  {v:'v760', dl:3, vul:'', c:'1D pas 1S pas 2S pas pas X pas 3C'.split(' '), hand:'KQ982.97.JT5.QT2', goed:['3S'], t:'negen troeven: door naar 3 na hun uitpasdoublet'},
  {v:'v760', dl:3, vul:'', c:'1H pas 2H pas pas X 3H'.split(' '), hand:'AK92.J6.95.JT862', goed:['pas'], t:'partner niet naar 4-niveau na het uitpasdoublet'},
  {v:'v771', dl:0, vul:'', c:'pas 1D 1S 2C pas'.split(' '), hand:'9754.AQ4.AT84.QJ', goed:['2D'], t:'hun kleur is niet je tweede kleur (echt spel 22 dec)'},
  {v:'v771', dl:1, vul:'', c:'pas 1C 1D 1S'.split(' '), hand:'KJT832.QJ4.9.QT3', goed:['pas'], t:'na partners volgbod: hun kleur niet als eigen kleur bieden'},
  {v:'v771', dl:2, vul:'Allen', c:'1C 1S X 3S'.split(' '), hand:'94.A53.AKQ8.T532', goed:['pas'], t:'zij boden door na het negatief doublet: minimum past'},
  {v:'v777', dl:1, vul:'NZ', c:'pas pas 1C'.split(' '), hand:'KT.832.AKJ9653.3', goed:['1D'], t:'zevenkaart met 11 punten: gewoon volgbod (echt spel 23 dec)'},
  {v:'v777', dl:3, vul:'OW', c:'pas pas 1D 1S X 2S 2N X'.split(' '), hand:'8.AT86543.K874.J', goed:['3H'], t:'na het negatief doublet alsnog de eigen lange kleur (echt spel 23 dec)'},
  {v:'v778', dl:1, vul:'', c:'pas 1D X 1H pas 1S pas'.split(' '), hand:'9.A854.T6.AJ8743', goed:['1N'], t:'geen steun voor partners tweede kleur: 1SA, niet passen (echt spel 24 dec)'},
  {v:'v778', dl:1, vul:'', c:'pas 1D pas 1H pas 1S pas'.split(' '), hand:'9.A8543.KT62.J74', goed:['2D'], t:'terug naar partners eerste kleur met een vierkaart'},
  {v:'v778', dl:1, vul:'', c:'pas 1D X 1H pas 1S pas'.split(' '), hand:'92.KJ8543.62.Q74', goed:['2H'], t:'zeskaart herhalen na hun doublet'},
  {v:'v780', dl:3, vul:'NZ', c:'pas pas 1D 1S X 2S'.split(' '), hand:'A53.KQ2.QJT92.T7', goed:['3D'], t:'zij boden door op 2-niveau na het negatief doublet: minimum met 5k herhaalt, geen 2SA (echt spel 23 dec)'},
  {v:'v786', dl:2, vul:'OW', c:'pas pas 1S 2H 2N pas'.split(' '), hand:'KQJ954.JT5.AT.73', goed:['3S'], t:'2SA na hun volgbod is natuurlijk, geen Jacoby (echt spel 24 dec)'},
  {v:'v786', dl:3, vul:'OW', c:'pas 1S pas 1N pas 2C pas 2H pas'.split(' '), hand:'AKT94.T5.AJ6.Q86', goed:['pas'], t:'1SA en daarna een nieuwe kleur is zwak: pas (echt spel 24 dec)'},
  {v:'v786', dl:2, vul:'', c:'pas pas 1S 2C 2N pas 3S pas'.split(' '), hand:'82.AKJ.Q84.J8652', goed:['pas'], t:'na natuurlijk 2SA is 3 in partners kleur een minimum'},
  {v:'v787', dl:1, vul:'', c:'pas pas pas 1H pas'.split(' '), hand:'J84.KJ963.63.AQ3', goed:['1N'], k:{t1:1}, t:'steun met 10–12 na een eigen pas: 1SA forcing, 4 harten is 0–5 (echt spel 25 dec)'},
  {v:'v787', dl:1, vul:'', c:'pas pas pas 1H pas 1N pas 2H pas'.split(' '), hand:'J84.KJ963.63.AQ3', goed:['3H'], k:{t1:1}, t:'na 1SA forcing de steun tonen'},
  {v:'v787', dl:1, vul:'', c:'pas pas pas 1H pas 1N pas 2H pas 3H pas'.split(' '), hand:'KQ.A87542.AK7.84', goed:['4H'], k:{t1:1}, t:'openaar neemt de uitnodiging aan vanaf 14'},
  {v:'v787', dl:1, vul:'', c:'pas pas pas 1H pas'.split(' '), hand:'84.KJ963.6532.93', goed:['4H'], k:{t1:1}, t:'4 in partners kleur: vijfkaart, 0–5, ook na een eigen pas'},
  {v:'v787', dl:3, vul:'', c:'1H pas'.split(' '), hand:'AQ4.KJ9.A863.754', goed:['2D'], k:{t1:1}, t:'Jacoby 2SA belooft vier troeven: met drie eerst een nieuwe kleur'},
  {v:'v791', dl:2, vul:'OW', c:'pas 1C pas 1H pas 1S pas 1N pas'.split(' '), hand:'K854.AK3.2.A6543', goed:['2H'], t:'kort in de vierde kleur en drie harten: 1SA niet laten staan (echt spel 25 dec)'},
  {v:'v791', dl:2, vul:'OW', c:'pas 1C pas 1H pas 1S pas 1N pas 2H pas'.split(' '), hand:'QT.QT987.A653.Q2', goed:['3H'], t:'vijfkaart harten en 10 punten: uitnodigen'},
  {v:'v791', dl:2, vul:'OW', c:'pas 1C pas 1H pas 1S pas 1N pas 2H pas 3H pas'.split(' '), hand:'K854.AK3.2.A6543', goed:['4H'], t:'met 14 de uitnodiging aannemen'},
  {v:'v791', dl:2, vul:'OW', c:'pas 1C pas 1H pas 1S pas 1N pas 2H pas'.split(' '), hand:'QT.QT98.A653.Q32', goed:['pas'], t:'vierkaart harten: 2 harten laten spelen'},
  {v:'v791', dl:2, vul:'OW', c:'pas 1C pas 1H pas 1S pas 1N pas'.split(' '), hand:'K854.AK3.62.A654', goed:['pas'], t:'evenwichtige hand: 1SA laten spelen'},
  {v:'v791', dl:2, vul:'OW', c:'pas 1C pas 1H pas 1S pas 1N pas'.split(' '), hand:'KQ54.AK3.2.AQ654', goed:['3H'], t:'16 of meer: 3 harten'},
  {v:'v791', dl:2, vul:'OW', c:'pas 1C pas 1H pas 1S pas 1N pas 3H pas'.split(' '), hand:'QT.QT98.A653.Q32', goed:['3N'], t:'vierkaart harten met 8 na 3 harten: 3SA'},
  {v:'v791', dl:2, vul:'OW', c:'pas 1D pas 1H pas 1S pas 1N pas'.split(' '), hand:'K854.AK3.A6543.2', goed:['2H'], t:'ook na 1 ruiten'},
  {v:'v792', dl:1, vul:'', c:'1D pas 3D pas pas'.split(' '), hand:'T.A98732.8.JT942', goed:['3H'], k:{inv:1}, t:'zeskaart en 5 punten na hun zwakke steun: 3 harten in de uitpas (echt spel 25 dec)'},
  {v:'v792', dl:1, vul:'Allen', c:'1D pas 3D pas pas'.split(' '), hand:'T.A98732.8.JT942', goed:['3H'], k:{inv:1}, t:'ook kwetsbaar 3 harten in de uitpas'},
  {v:'v792', dl:1, vul:'', c:'1D pas 3D pas pas'.split(' '), hand:'T.A98732.8.JT942', goed:['pas'], k:{inv:0}, t:'hun 3 ruiten is 10-12: partner heeft minder, dus pas'},
  {v:'v792', dl:1, vul:'', c:'1D pas 3D pas pas'.split(' '), hand:'T5.A9873.84.QJ94', goed:['pas'], k:{inv:1}, t:'uitpas op 3-niveau: vijfkaart is te weinig'},
  {v:'v792', dl:1, vul:'', c:'1D pas 3D pas pas'.split(' '), hand:'T.A98732.843.JT9', goed:['pas'], k:{inv:1}, t:'uitpas op 3-niveau: drie kaarten in hun kleur is te veel'},
  {v:'v792', dl:1, vul:'', c:'1D pas 3D pas pas 3H pas'.split(' '), hand:'QJ754.KT.J3.AK87', goed:['pas'], k:{inv:1}, t:'partner telde mijn punten al mee: met twee harten pas'},
  {v:'v792', dl:1, vul:'', c:'1D pas 3D pas pas 3H pas'.split(' '), hand:'QJ75.KT4.J3.AK87', goed:['4H'], k:{inv:1}, t:'drie troeven en 11+: 4 harten'},
  {v:'v792', dl:1, vul:'', c:'1D pas 3D pas pas 3H pas'.split(' '), hand:'QJ75.KT4.J32.Q87', goed:['pas'], k:{inv:1}, t:'drie troeven met minder dan 11: pas'},
  {v:'v792', dl:1, vul:'', c:'1H pas 3H pas pas'.split(' '), hand:'AT8632.4.J753.K4', goed:['3S'], k:{t1:1}, t:'ook na de storende sprong in een hoge kleur'},
  {v:'v794', dl:0, vul:'', c:'pas pas 1C 1H 1S 2D'.split(' '), hand:'832.KQT7.K.KQ984', goed:['2S'], k:{sd:0}, t:'partner belooft vijf schoppen na hun 1 harten: steunen met drie (echt spel 25 dec)'},
  {v:'v794', dl:0, vul:'', c:'pas pas 1C 1H 1S 2D'.split(' '), hand:'832.KQT7.K.KQ984', goed:['X'], t:'met het steundoublet op de kaart: doublet = drie schoppen'},
  {v:'v794', dl:0, vul:'', c:'pas pas 1C 1H 1S pas'.split(' '), hand:'832.KQT7.K.KQ984', goed:['2S'], t:'ook als zij passen'},
  {v:'v795', dl:2, vul:'', c:'2N pas 3H pas 3S pas 3N pas'.split(' '), hand:'A43.AKQ83.Q4.AQ3', goed:['4S'], t:'na de transfer op 2SA: partner heeft vijf schoppen, dus 4 schoppen'},
  {v:'v795', dl:2, vul:'', c:'1C pas 1H pas 1S pas 3H pas'.split(' '), hand:'QJ92.K9.AQJ.KQ63', goed:['4H'], t:'partner toont een zeskaart: twee kaarten is een fit'},
  {v:'v794', dl:0, vul:'', c:'pas pas 1C 1H 1S 2D'.split(' '), hand:'83.KQT7.K2.KQ984', goed:['pas','2N'], t:'met twee schoppen niet steunen'},
  {v:'v798', dl:2, vul:'', c:'pas pas 1D pas 1H pas'.split(' '), hand:'AJ53.K63.AKQJ7.8', goed:['2S'], t:'18 punten met een singleton: sprong in de tweede kleur (echt spel 25 dec)'},
  {v:'v798', dl:2, vul:'', c:'1D pas 1H pas'.split(' '), hand:'AJ53.K63.KQJ72.8', goed:['1S'], t:'14 punten: tweede kleur zonder sprong'},
  {v:'v798', dl:2, vul:'', c:'1D pas 1H pas 2S pas'.split(' '), hand:'QT8.J854.9.QJT73', goed:['3N'], t:'na de sprong naar 2 nooit passen: 3SA met een stop'},
  {v:'v798', dl:2, vul:'', c:'1D pas 1H pas 2S pas'.split(' '), hand:'QT82.J854.93.QJ7', goed:['4S'], t:'na de sprong naar 2: vierkaart steun, minimum → manche'},
  {v:'v798', dl:2, vul:'', c:'1D pas 1H pas 2S pas 3H pas'.split(' '), hand:'AJ53.K63.AKQJ7.8', goed:['4H'], t:'openaar steunt de vijfkaart harten na de sprong'},
  {v:'v798', dl:2, vul:'', c:'1D pas 1H pas 1S pas'.split(' '), hand:'QT8.J854.9.QJT73', goed:['pas'], t:'6 punten met drie schoppen en een korte kleur: passen op 1 schoppen'},
  {v:'v798', dl:2, vul:'', c:'1D pas 1H pas 1S pas'.split(' '), hand:'QT8.KJ854.9.QJT7', goed:['1N'], t:'9 punten met drie schoppen: 1SA'},
  {v:'v798', dl:2, vul:'', c:'1D pas 1S pas 2H pas'.split(' '), hand:'AJ42.3.Q4.T97532', goed:['2N','3D'], k:{vierde:1}, t:'partners reverse is forcing: niet passen met een lange vierde kleur'},
  {v:'v796', hand:'AQ2.AJ42.K9.QT64', dl:2, vul:'Allen', c:'1N pas 2C pas 2D pas'.split(' '), goed:['4N'], t:'na Stayman zonder fit met 16 punten 4SA kwantitatief'},
];
(async()=>{ const {b, p} = await require('./open')(+(process.argv[2]||8765));
  const r = await p.evaluate(T=>{ return T.map(x=>{ CT.apply('app'); const k = x.k || {}; if(k.ntx){ state.card.push('ntx'); state.ntxv = k.ntx; } if(k.t1){ state.card = state.card.filter(y=>!['bijbod','bergen','drury'].includes(y)).concat(['twee1','jac2n']); state.t1r = 'wet'; state.t1n = 'forcing'; delete state.jacv; } if(k.inv!==undefined) state.card = state.card.filter(y=>y!=='inverted').concat(k.inv ? ['inverted'] : []); if(k.sd===0) state.card = state.card.filter(y=>y!=='steundbl'); if(k.vierde) state.card = state.card.filter(y=>y!=='vierde').concat(['vierde']); if(k.dont===0) state.card = state.card.filter(y=>y!=='dont'); sysGlobals(); const h = CK.parse(x.hand.replace(/10/g, 'T')), s = (x.dl+x.c.length)%4, H = []; H[s] = h; const hs = []; hs[s] = makeHand(h); return {n:h.length, bod:CK.bidAt(H, hs, x.dl, x.vul, x.c)}; }); }, T);
  let fout = 0; T.forEach((x, i)=>{ const ok = r[i].n===13 && x.goed.includes(r[i].bod); if(!ok) fout++; console.log(ok ? 'goed' : 'FOUT', x.v, x.t, '→', r[i].bod); });
  // afspelen: vanaf een echt spel tot en met de gegeven kaarten; de robotleider mag de foute kaart in acht pogingen nooit kiezen
  const S = [{v:'v782', dl:3, vul:'OW', c:'pas 1H 2C 2H 3H pas 4C pas pas pas'.split(' '), H:['KQ4.AKT942.J.854', 'T32.7.AK3.AQT972', '9875.J86.98652.K', 'AJ6.Q53.QT74.J63'],
    L:'HJ H3 H9 H7 H6 H5 HK C2 DK D2 D4 DJ'.split(' '), fout:'DA', t:'plaatje onder de heer = singleton: ruitenaas niet laten introeven (echt spel 24 dec)'}];
  const q = await p.evaluate(S=>S.map(x=>{ CT.apply('app'); sysGlobals(); const id = t=>'SHDC'.indexOf(t[0])*13+'23456789TJQKA'.indexOf(t[1]);
    const ct = brContract(x.c, x.dl), k = (2-ct.decl+4)%4, H = []; x.H.forEach((h, s)=>{ H[(s+k)%4] = h.split('.').flatMap((g, i)=>[...g].map(r=>id('SHDC'[i]+r))); });
    const st = {hands:H, trump:ct.trump, turn:3, trick:[], played:[], voids:[{},{},{},{}], defSuit:null, ns:0, ew:0, over:false, contract:ct.bid, need:6+ct.level, dbl:ct.dbl, auc:{calls:x.c, dealer:x.dl, k, vul:x.vul, sys:(d, f)=>f()}};
    const stuk = x.L.some(c=>!gPlay(st, st.turn, id(c))); let n = 0; for(let i=0;i<8;i++) if(gDeclAI(st, st.turn)===id(x.fout)) n++;
    return {stuk, n, ok:!stuk && !n && st.turn%2===0 && gLegal(st, st.turn).includes(id(x.fout))}; }), S);
  S.forEach((x, i)=>{ if(!q[i].ok) fout++; console.log(q[i].ok ? 'goed' : 'FOUT', x.v, x.t, '→ fout gekozen', q[i].n, 'van 8'); });
  await b.close(); process.exit(fout ? 1 : 0); })();
