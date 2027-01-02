// De theorie als toetsbare zinnen: elke regel koppelt een zin uit de theorie (letterlijk, zonder opmaak) aan een situatie en aan wat de robot dan moet bieden.
// z = de zin (moet letterlijk in de theorie, de stapuitleg of de systeemkaartuitleg staan), na = biedingen ervoor (de speler is steeds aan de beurt), als = de handen waarover de zin gaat, moet = de biedingen die daarbij horen ('niet pas' = alles behalve pas).
// kaart = afspraken erbij, zonder = afspraken eraf, st = keuzes op de systeemkaart; verder geldt de standaardkaart van de app. L = lengtes [schoppen, harten, ruiten, klaveren], h.hcp = punten.
// Wijzigt een zin of een puntengrens in de theorie, pas dan deze lijst mee aan: de toets meldt een zin die niet meer bestaat. Schrijf de regel op naar de tekst, niet naar wat de robot doet.
window.TZ = (() => { const S=0, H=1, D=2, C=3, R = [], tus = (x, a, b)=>x>=a && x<=b, hon = (h, i, r)=>h.suits[i].filter(x=>x>=r).length, mx = h=>Math.max(...h.len), bal = h=>{ const s = [...h.len].sort((a, b)=>a-b); return s[0]>=2 && s[1]>=3 && s[3]<=5; }, top2 = h=>{ const s = [...h.len].sort((a, b)=>b-a); return s[0]+s[1]; },
    stop = (h, i)=>h.suits[i][0]===14 || (h.suits[i][0]===13 && h.len[i]>=2) || (h.suits[i][0]===12 && h.len[i]>=3), geen5 = h=>h.len[S]<5 && h.len[H]<5, geen4 = h=>h.len[S]<4 && h.len[H]<4, r = (z, na, als, moet, o)=>R.push(Object.assign({z, na, als, moet}, o)), azen = h=>h.suits.filter(x=>x[0]===14).length, sleutel = (h, t)=>azen(h)+(h.suits[t].includes(13) ? 1 : 0);
  // openen
  r('15–17 punten, evenwichtig, geen vijfkaart hoog: 1SA.', '', h=>bal(h) && geen5(h) && tus(h.hcp, 15, 17), ['1N']);
  r('20–22 punten, evenwichtig: 2SA.', '', h=>bal(h) && geen5(h) && tus(h.hcp, 20, 22), ['2N']);
  r('Met 20 of 21 punten en een 5-4-2-2 met een vijfkaart laag open je ook 2SA.', '', h=>tus(h.hcp, 20, 21) && geen5(h) && [...h.len].sort().join('')==='2245', ['2N']);      // v924
  r('dan bied je met een evenwichtige hand en 18 of meer punten 3SA.', '1C pas 2C pas', h=>bal(h) && geen5(h) && tus(h.hcp, 18, 19), ['3N'], {zonder:['inverted']});
  r('Met 4-4 open je 1♣ (te kiezen op de systeemkaart), met 3-3 open je 1♣.', '', h=>tus(h.hcp, 12, 14) && geen5(h) && h.len[D]===4 && h.len[C]===4, ['1C']);
  r('Met 4-4 open je 1♦ (te kiezen op de systeemkaart), met 3-3 open je 1♣.', '', h=>tus(h.hcp, 12, 14) && geen5(h) && h.len[D]===4 && h.len[C]===4, ['1D'], {st:{m44:'ruiten'}});
  r('Met 4-4 open je 1♣ (te kiezen op de systeemkaart), met 3-3 open je 1♣.', '', h=>tus(h.hcp, 12, 14) && geen5(h) && h.len[D]===3 && h.len[C]===3, ['1C']);
  r('Met vier-vier open je 1♣, met drie-drie 1♣.', '', h=>tus(h.hcp, 12, 14) && geen5(h) && h.len[D]===4 && h.len[C]===4, ['1C']);
  r('met twee even lange kleuren de hoogste.', '', h=>tus(h.hcp, 12, 19) && h.len[S]===5 && h.len[H]===5, ['1S']);
  r('Is de som 20 of meer, dan open je op 1-niveau; anders pas je.', '', h=>tus(h.hcp, 10, 11) && top2(h)+h.hcp>=20 && mx(h)<7, ['1C', '1D', '1H', '1S']);
  r('2♣: sterk en kunstmatig, vanaf 23 punten', '', h=>h.hcp>=23, ['2C']);
  // v949: biedgrenzen van Berry5 voor Clubspelers
  r('Na 1SA zonder vierkaart hoog: met 9 punten bied je 2SA, met 8 punten pas je.', '1N pas', h=>bal(h) && geen4(h) && h.len[D]<5 && h.len[C]<5 && h.hcp===9, ['2N'], {st:{bgr:'berry'}});
  r('Na 1SA zonder vierkaart hoog: met 9 punten bied je 2SA, met 8 punten pas je.', '1N pas', h=>bal(h) && geen4(h) && h.len[D]<5 && h.len[C]<5 && h.hcp===8, ['pas'], {st:{bgr:'berry'}});
  r('Een vijfkaart klaveren of ruiten telt een punt extra: dan bied je met 8 punten 2SA en met 9 punten 3SA.', '1N pas', h=>bal(h) && geen4(h) && (h.len[D]===5 || h.len[C]===5) && h.hcp===8, ['2N'], {st:{bgr:'berry'}});
  r('Een vijfkaart klaveren of ruiten telt een punt extra: dan bied je met 8 punten 2SA en met 9 punten 3SA.', '1N pas', h=>bal(h) && geen4(h) && (h.len[D]===5 || h.len[C]===5) && h.hcp===9, ['3N'], {st:{bgr:'berry'}});
  r('Na een transfer toont 2SA precies 8 punten; met 9 punten of meer en een vijfkaart hoog bied je 3SA.', '1N pas 2D pas 2H pas', h=>bal(h) && h.len[H]===5 && h.len[S]<4 && h.hcp===9, ['3N'], {st:{bgr:'berry'}});
  r('Het 1SA-volgbod belooft 15–17 punten; met 18 punten doubleer je eerst.', '1H', h=>bal(h) && mx(h)===4 && h.len[H]===3 && stop(h, H) && h.hcp===18, ['X'], {st:{bgr:'berry'}});
  r('Na 1♠ belooft 2♥ een vijfkaart harten en 10 punten of meer.', '1S pas', h=>h.len[H]===5 && h.len[S]<=2 && h.hcp===10 && mx(h)===5, ['2H'], {st:{bgr:'berry'}});
  r('Zonder deze keuze nodig je na 1SA met 8 of 9 punten uit met 2SA.', '1N pas', h=>bal(h) && geen4(h) && h.len[D]<5 && h.len[C]<5 && h.hcp===8, ['2N']);
  // v917: sprong in eigen kleur bij het tweede bod
  r('Ook de sprong van de antwoorder in zijn eigen hoge kleur bij zijn tweede bod, nadat de openaar een nieuwe kleur bood: een zeskaart met 13 of meer punten (of NF met 9–12 punten, als dat zo op je kaart staat).', '1D pas 1H pas 2C pas', h=>h.len[H]===6 && mx(h)===6 && h.len[S]<4 && h.len[D]<4 && h.len[C]<4 && tus(h.hcp, 13, 15), ['3H'], {st:{sek:'mf'}});
  r('Ook de sprong van de antwoorder in zijn eigen hoge kleur bij zijn tweede bod, nadat de openaar een nieuwe kleur bood: een zeskaart met 13 of meer punten (of NF met 9–12 punten, als dat zo op je kaart staat).', '1D pas 1H pas 2C pas', h=>h.len[H]===6 && mx(h)===6 && h.len[S]<4 && h.len[D]<4 && h.len[C]<4 && tus(h.hcp, 10, 11) && hon(h, H, 11)>=2, ['3H'], {st:{sek:'inv'}});
  // v909: steun van een gepaste hand
  r('dan toon je steun meteen, met de korte kleuren meegeteld: 6–9 punten naar 2, 10–12 naar 3 (ook met drie troeven) en met vier troeven en 13 of meer naar 4.', 'pas pas 1S pas', h=>h.len[S]===3 && h.hcp===10 && h.len.every(n=>n>=2) && mx(h)<6, ['3S']);
  r('dan toon je steun meteen, met de korte kleuren meegeteld: 6–9 punten naar 2, 10–12 naar 3 (ook met drie troeven) en met vier troeven en 13 of meer naar 4.', 'pas pas 1H pas', h=>h.len[H]===4 && h.len[S]<4 && h.hcp===11 && h.len.includes(1) && mx(h)<6, ['4H']);
  r('Je steunt meteen, bij beide structuren: 2 met 6–9 steunpunten, 3 met 10–12 (ook met drie troeven) en 4 met vier troeven en 13 of meer, of zwak met vijf troeven.', 'pas pas 1S pas', h=>h.len[S]===3 && h.hcp===10 && h.len.every(n=>n>=2) && mx(h)<6, ['3S'], {kaart:['twee1'], st:{t1r:'wet'}});
  r('Je steunt meteen, bij beide structuren: 2 met 6–9 steunpunten, 3 met 10–12 (ook met drie troeven) en 4 met vier troeven en 13 of meer, of zwak met vijf troeven.', 'pas pas 1S pas', h=>h.len[S]===4 && h.hcp===8 && h.len.every(n=>n>=2) && mx(h)<6 && h.len.filter(n=>n===2).length===1, ['2S'], {kaart:['twee1'], st:{t1r:'wet'}});
  r('Na die sprong naar 3 biedt de openaar de manche vanaf 14 punten en zoekt hij slem pas vanaf 21, steeds met zijn korte kleuren meegeteld.', 'pas pas 1S pas 3S pas', h=>h.len[S]===5 && [...h.len].sort().join('')==='2335' && h.hcp===12, ['pas']);
  r('Na die sprong naar 3 biedt de openaar de manche vanaf 14 punten en zoekt hij slem pas vanaf 21, steeds met zijn korte kleuren meegeteld.', 'pas pas 1S pas 3S pas', h=>h.len[S]===5 && [...h.len].sort().join('')==='2335' && tus(h.hcp, 15, 19), ['4S'], {kaart:['twee1', 'controle'], st:{t1r:'wet'}});
  r('Met vijf troeven en 6–9 punten bied je ook eerst 1SA en spring je daarna naar 4 in partners kleur: samen tien troeven.', '1S pas', h=>h.len[S]===5 && tus(h.hcp, 6, 9) && mx(h)<6, ['1N'], {kaart:['twee1'], st:{t1r:'wet'}, zonder:['bergen']});
  r('Met vijf troeven en 6–9 punten bied je ook eerst 1SA en spring je daarna naar 4 in partners kleur: samen tien troeven.', '1S pas 1N pas 2C pas', h=>h.len[S]===5 && tus(h.hcp, 6, 9) && mx(h)<6, ['4S'], {kaart:['twee1'], st:{t1r:'wet'}, zonder:['bergen']});
  r('Na een volgbod van de tegenpartij bied je met die hand direct 4.', '1S 2C', h=>h.len[S]===5 && tus(h.hcp, 6, 9) && mx(h)<6 && h.len[C]<=3, ['4S'], {kaart:['twee1'], st:{t1r:'wet'}, zonder:['bergen']});
  r('Dit 1SA belooft nooit steun.', 'pas pas 1S pas', h=>h.len[S]===2 && bal(h) && tus(h.hcp, 7, 10), ['1N'], {kaart:['twee1'], st:{t1r:'wet'}});
  r('Met steun en minder dan 10 punten steun je gewoon op 2-niveau, met vijf troeven op 4-niveau.', 'pas pas 1S pas', h=>h.len[S]===3 && tus(h.hcp, 7, 8) && h.len.every(n=>n>=2) && mx(h)<6, ['2S'], {kaart:['twee1', 'drury'], st:{t1r:'wet'}});
  r('Met een zeskaart of langer in een ongeboden kleur en 12 of meer punten bied je die kleur gewoon, ook na 1SA of steun van de tweede tegenstander.', '1D pas 1H', h=>h.len[S]===6 && h.len[C]<4 && tus(h.hcp, 12, 14), ['1S']);      // v868
  r('Met een zeskaart in een hoge kleur met een aas, heer, vrouw of boer erin bied je na twee kleuren op 1-niveau al met 10 of 11 punten, als je kleur nog op 1-niveau past.', '1C pas 1D', h=>h.len[S]===6 && hon(h, S, 11)>=1 && h.len[H]<4 && tus(h.hcp, 10, 11), ['1S']);      // v924
  r('Met een zeskaart of langer in een ongeboden kleur en 12 of meer punten bied je die kleur gewoon, ook na 1SA of steun van de tweede tegenstander.', '1H pas 1N', h=>h.len[S]===6 && tus(h.hcp, 12, 17) && mx(h)===6, ['2S']);
  r('Na twee kleuren op 1-niveau toont een sprong 15 of meer punten.', '1C pas 1H', h=>h.len[S]===6 && h.len[D]<4 && tus(h.hcp, 15, 18) && mx(h)===6, ['2S']);
  r('Heb je ook vier kaarten in de andere ongeboden kleur en 12–16 punten, dan gaat het doublet voor.', '1D pas 1H', h=>h.len[S]===6 && h.len[C]===4 && h.len[H]<=2 && tus(h.hcp, 12, 16), ['X']);
  r('bied je na 1♦ – pas – 1♥ een volgbod van 1♠', '1D pas 1H', 'AHV1065 H6 432 V5', ['1S']);
  r('na hun opening van 1 in een kleur met 10–19 punten, na partners opening van 1 in een andere kleur met 5–14 punten.', '1D', h=>h.len[H]===8 && tus(h.hcp, 10, 19), ['4H']);
  r('na hun opening van 1 in een kleur met 10–19 punten, na partners opening van 1 in een andere kleur met 5–14 punten.', '1C pas', h=>h.len[S]===8 && tus(h.hcp, 5, 9), ['4S']);
  r('bied je na 4♣ de manche 5♣', '4C pas', 'AB74 B82 AV95 H3', ['5C']);
  r('Partner opent 4♣ of 4♦: verhoog naar 5 met 15 of meer punten en minstens twee troeven', '4D pas', h=>tus(h.hcp, 15, 17) && h.len[D]>=2 && h.len[S]<6 && h.len[H]<6, ['5D']);
  r('Je belooft een renonce in die kleur en een aas: je troeft de uitkomst en maakt daarna je aas.', '1H pas 2S pas 3N pas 6S pas pas', h=>h.len[H]===0 && h.len[S]>=1 && (h.suits[D][0]===14 || h.suits[C][0]===14), ['X'], {st:{lig:'lig'}});      // v883
  r('Zonder aas pas je, want één slag is niet genoeg.', '1H pas 2S pas 3N pas 6S pas pas', h=>h.len[H]===0 && h.len[S]>=1 && azen(h)===0, ['pas'], {st:{lig:'lig'}});
  // na 1SA
  r('met 0–7 punten, 2SA met 8–9, 3SA met 10–14.', '1N pas', h=>geen4(h) && bal(h) && h.hcp<=7, ['pas']);
  r('met 0–7 punten, 2SA met 8–9, 3SA met 10–14.', '1N pas', h=>geen4(h) && bal(h) && tus(h.hcp, 8, 9), ['2N']);
  r('met 0–7 punten, 2SA met 8–9, 3SA met 10–14.', '1N pas', h=>geen4(h) && bal(h) && tus(h.hcp, 10, 14), ['3N']);
  r('8 of meer punten met een vierkaart harten of schoppen: 2♣.', '1N pas', h=>geen5(h) && !geen4(h) && h.hcp>=8 && mx(h)<6 && h.hcp<16, ['2C']);
  r('2♦ met harten, 2♥ met schoppen. Dat doe je met elke kracht, ook met 0 punten.', '1N pas', h=>h.len[H]>=5 && h.len[S]<4, ['2D']);
  r('2♦ met harten, 2♥ met schoppen. Dat doe je met elke kracht, ook met 0 punten.', '1N pas', h=>h.len[S]>=5 && h.len[H]<4, ['2H']);
  r('De openaar biedt altijd de kleur erboven: 2♥ na 2♦, 2♠ na 2♥.', '1N pas 2D pas', h=>bal(h), ['2H', '3H']);
  r('De openaar antwoordt 2♦ (geen vierkaart hoog), 2♥ (vier harten, misschien ook vier schoppen) of 2♠ (vier schoppen, geen vier harten).', '1N pas 2C pas', h=>h.len[H]===4, ['2H']);
  r('De openaar antwoordt 2♦ (geen vierkaart hoog), 2♥ (vier harten, misschien ook vier schoppen) of 2♠ (vier schoppen, geen vier harten).', '1N pas 2C pas', h=>h.len[S]===4 && h.len[H]<4, ['2S']);
  r('3 in de kleur met 8–9 punten, 4 in de kleur met 10–14.', '1N pas 2C pas 2H pas', h=>h.len[H]===4 && tus(h.hcp, 10, 14) && bal(h), ['4H']);
  r('3 in de kleur met 8–9 punten, 4 in de kleur met 10–14.', '1N pas 2C pas 2H pas', h=>h.len[H]===4 && tus(h.hcp, 8, 9) && h.len.every(n=>n>=3), ['3H']);
  r('2SA: vijfkaart, inviterend (8–9). 3SA: vijfkaart, partner kiest het contract (10–14).', '1N pas 2D pas 2H pas', h=>h.len[H]===5 && bal(h) && tus(h.hcp, 8, 9), ['2N']);
  r('2SA: vijfkaart, inviterend (8–9). 3SA: vijfkaart, partner kiest het contract (10–14).', '1N pas 2D pas 2H pas', h=>h.len[H]===5 && bal(h) && tus(h.hcp, 10, 14), ['3N']);
  r('4 in je kleur: zeskaart, om te spelen (10–14).', '1N pas 2H pas 2S pas', h=>h.len[S]===6 && h.len[H]<4 && tus(h.hcp, 10, 13), ['4S']);
  // bijbod
  r('0–5 punten: pas.', '1H pas', h=>h.hcp<=4 && h.len[H]<3, ['pas']);
  r('Met twee vierkaarten hoog bied je eerst de laagste, met twee vijfkaarten eerst de hoogste.', '1D pas', h=>h.len[S]===4 && h.len[H]===4 && tus(h.hcp, 6, 15), ['1H']);
  r('Met twee vierkaarten hoog bied je eerst de laagste, met twee vijfkaarten eerst de hoogste.', '1D pas', h=>h.len[S]===5 && h.len[H]===5 && tus(h.hcp, 6, 15), ['1S']);
  r('1SA met 6–10 punten, 2SA met 11–12 (uitnodigend) en 3SA met 13–15.', '1D pas', h=>geen4(h) && bal(h) && h.len[D]<4 && h.len[C]<5 && tus(h.hcp, 6, 10), ['1N']);
  r('1SA met 6–10 punten, 2SA met 11–12 (uitnodigend) en 3SA met 13–15.', '1D pas', h=>geen4(h) && bal(h) && h.len[D]<4 && h.len[C]<5 && tus(h.hcp, 11, 12), ['2N']);
  r('1SA met 6–10 punten, 2SA met 11–12 (uitnodigend) en 3SA met 13–15.', '1D pas', h=>geen4(h) && bal(h) && h.len[D]<4 && h.len[C]<5 && tus(h.hcp, 13, 15), ['3N']);
  r('heb je precies 5 punten, hooguit één klaveren en een vierkaart of langer in harten of schoppen, dan antwoord je wel.', '1C pas', h=>h.hcp===5 && h.len[C]<=1 && !geen4(h), ['1D', '1H', '1S', '2H', '2S', '3H', '3S', '3D', '4H', '4S']);
  r('Voor 2♥ na 1♠ heb je een vijfkaart nodig.', '1S pas', h=>h.len[H]===4 && h.len[S]<3 && tus(h.hcp, 11, 15), ['1N', '2C', '2D', '2N', '3N']);
  r('herhaalt', '1C pas 1S pas', h=>h.len[S]===4 && tus(h.hcp, 12, 13) && bal(h), ['2S'], {z:'(bijvoorbeeld 1♣ – 1♠ – 2♠: vier troeven en 12–14 punten)'});
  { const ps = h=>h.len.reduce((t, n, i)=>{ const s = h.suits[i], A = s.includes(14), K = s.includes(13), Q = s.includes(12); return t+Math.min(n, (A ? 1 : 0)+(K && n>=2 ? (A || Q || n>=3 ? 1 : .5) : 0)+(Q && n>=3 ? (A || K ? 1 : .5) : 0)+Math.max(0, n-3)); }, 0), een = (h, i)=>h.len[i]>=7 && h.len.every((n, j)=>j===i || n<=3);      // v861
    r('Met een hoge kleur en acht of meer speelslagen biedt hij meteen de manche.', '1H pas 1S pas', h=>een(h, H) && tus(h.hcp, 11, 17) && ps(h)>=8, ['4H']);
    r('Steunt partner die hoge kleur op 2-niveau, dan zijn zeven speelslagen genoeg.', '1S pas 2S pas', h=>een(h, S) && tus(h.hcp, 11, 17) && ps(h)>=7, ['4S']);
    r('biedt hij 5 in die kleur als de tegenpartij meebiedt.', '1C 1D X 1S', h=>een(h, C) && tus(h.hcp, 11, 17) && ps(h)>=9, ['5C']);
    r('Past de tegenpartij, dan doet hij dat alleen met een negenkaart.', '1D pas 1S pas', h=>een(h, D) && h.len[D]===9 && tus(h.hcp, 11, 17) && ps(h)>=8, ['5D']);
    r('3 in zijn kleur met acht speelslagen, de manche met negen (in een lage kleur met tien).', '1D 1S pas 2S', h=>een(h, D) && tus(h.hcp, 12, 15) && ps(h)>=8 && ps(h)<10, ['3D']);
    r('3 in zijn kleur met acht speelslagen, de manche met negen (in een lage kleur met tien).', '1H 1S pas 2S', h=>een(h, H) && tus(h.hcp, 12, 17) && ps(h)>=9, ['4H']); }
  // v941: de openaar na partners cuebid: een zeskaart of een korte kleur telt als extra
  r('Een zeskaart, een singleton of een renonce telt als extra: dan bied je de manche al met 13.', '1S 2C 3C pas', h=>(h.len[S]===6 || h.len[S]===5 && Math.min(...h.len)<=1) && h.len[H]<=4 && h.len[D]<=4 && h.len[C]<=4 && tus(h.hcp, 13, 14), ['4S']);
  // v955: vrij bod over hun 1SA na partners doublet op 1 laag
  r('dan bied je met 5–8 punten een vijfkaart hoog op 2-niveau.', '1D X 1N', h=>h.len[H]===5 && h.len[S]<5 && mx(h)===5 && tus(h.hcp, 5, 8), ['2H']);
  // v877: SA na partners volgbod, en niet te vroeg passen
  r('Met een singleton in partners kleur en iets minder nodig je uit: 2SA met 11–12 punten na een volgbod op 2-niveau', '1S 2H pas', h=>h.len[S]===5 && h.len[H]===1 && mx(h)===5 && h.len[D]<5 && h.len[C]<5 && stop(h, S) && tus(h.hcp, 11, 12), ['2N']);
  r('na een volgbod op 2-niveau met 13 of meer punten, na een volgbod op 1-niveau met 14 of meer.', '1S 2H pas', h=>h.len[S]===5 && h.len[H]===2 && h.len.every(n=>n>=2) && mx(h)===5 && stop(h, S) && tus(h.hcp, 13, 16), ['3N']);
  r('na een volgbod op 2-niveau met 13 of meer punten, na een volgbod op 1-niveau met 14 of meer.', '1D 1S pas', h=>h.len[D]===5 && h.len[S]===2 && h.len.every(n=>n>=2) && mx(h)===5 && stop(h, D) && tus(h.hcp, 14, 16), ['3N']);
  r('Met twee kaarten in partners kleur pas je dan: uitnodigen mag ook', '1S 2H pas', 'AV976 62 B7 HB87', ['pas']);
  r('Met 18 of meer punten bied je 5, met minder pas je.', '1C 3S 4C pas', h=>h.len[C]>=5 && h.len[S]<4 && h.len[H]<5 && h.len[D]<5 && tus(h.hcp, 18, 19), ['5C']);
  r('Met 18 of meer punten bied je 5, met minder pas je.', '1C 3S 4C pas', h=>h.len[C]>=5 && h.len[S]<4 && h.len[H]<5 && h.len[D]<5 && tus(h.hcp, 14, 17), ['pas']);
  r('Met 9 of meer punten en twee kaarten mee bied je 4.', '1H 1S pas pas 3H pas', h=>h.len[H]===2 && h.len[S]>=4 && mx(h)<6 && h.hcp===9, ['4H', '3N']);
  r('met 12 punten bied je 4.', '1C 1S 2H pas 3H pas', h=>h.len[H]===5 && h.len[S]<4 && h.hcp===12 && mx(h)===5, ['4H']);
  r('heeft partner een stop, dan biedt hij 3SA, anders 5 in jullie kleur.', '1D 1S 2S pas 3D pas 3S pas', h=>h.len[D]>=4 && h.len[S]>=3 && h.len[H]<4 && stop(h, S) && tus(h.hcp, 12, 14), ['3N']);
  // doublet en volgbod
  r('0–8 punten: je langste ongeboden kleur zo laag mogelijk. Je moet bieden, ook met 0 punten.', '1D X pas', h=>h.hcp<=6 && h.len[S]>=5 && h.len[S]>Math.max(h.len[H], h.len[C]) && h.len[D]<5, ['1S']);
  r('1SA: 8–10 punten, verdeeld, met een stop in hun kleur.', '1H X pas', h=>tus(h.hcp, 8, 10) && bal(h) && hon(h, H, 13)>=1 && h.len[H]>=3 && h.len[S]<4 && mx(h)<5, ['1N']);
  r('Sprong in een hoge kleur: 9–11 punten met een vierkaart of langer, aanmoedigend.', '1D X pas', h=>tus(h.hcp, 9, 11) && h.len[S]>=4 && !(h.len[S]>=5 && [0,1,2,3].reduce((a, i)=>a+Math.max(0, 3-h.len[i]), h.hcp)>=(h.len[S]===5 ? 12 : 11)) && h.len[H]<4 && h.len[D]<4 && h.len[C]<7, ['2S']);
  r('Met een vijfkaart hoog telt de verdeling mee: vanaf 12 steunpunten (punten plus 3 voor een renonce, 2 voor een singleton, 1 voor een doubleton) bied je meteen de manche.', '1C X pas', h=>tus(h.hcp, 9, 11) && h.len[S]===5 && h.len[H]<5 && h.len[C]<4 && mx(h)===5 && [0,1,2,3].reduce((a, i)=>a+Math.max(0, 3-h.len[i]), h.hcp)>=12, ['4S']);
  r('1SA toont 18–20 punten, een sprong naar 2SA 21–22.', '1D X pas 1H pas', h=>bal(h) && geen5(h) && h.len[H]<4 && stop(h, D) && tus(h.hcp, 18, 20), ['1N']);
  for(const [a, b, bod] of [[17, 19, '2S'], [20, 22, '3S'], [23, 25, '4S']]) r('Na een antwoord op 1-niveau verhoogt hij met 17–19 naar 2, met 20–22 naar 3 en vanaf 23 naar de manche.', '1H X pas 1S pas', h=>h.len[S]===4 && h.len[H]<=2 && mx(h)<=5 && tus([0,1,2,3].reduce((q, i)=>q+Math.max(0, 3-h.len[i]), h.hcp), a, b), [bod]);
  for(const [a, b, bod] of [[18, 21, '3H'], [22, 24, '4H']]) r('gaat hij met 18–21 naar 3 en vanaf 22 naar de manche.', '1S X pas 2H pas', h=>h.len[H]===4 && h.len[S]<=2 && mx(h)<=5 && tus([0,1,2,3].reduce((q, i)=>q+Math.max(0, 3-h.len[i]), h.hcp), a, b), [bod]);
  r('Met 19 of meer punten en een stop in hun kleur past hij nooit: zonder vierkaart mee en zonder eigen vijfkaart biedt hij dan SA zo laag mogelijk, ook na een antwoord op 2-niveau.', '1S X pas 2C pas', h=>bal(h) && mx(h)<5 && h.len[C]===3 && stop(h, S) && tus(h.hcp, 19, 20), ['2N']);
  r('1SA toont 18–20 punten, een sprong naar 2SA 21–22.', '1D X pas 1H pas', h=>bal(h) && geen5(h) && h.len[H]<4 && stop(h, D) && tus(h.hcp, 21, 22), ['2N']);
  r('Met 15 bied je 3SA.', '1N pas 2D pas 2H pas', h=>h.len[H]===5 && bal(h) && h.hcp===15 && h.len[S]<4 && h.len[D]<4 && h.len[C]<4, ['3N']);
  r('Een doublet mag al met 15 punten als je minstens twee kaarten in hun kleur hebt', '4H', h=>tus(h.hcp, 15, 16) && h.len[H]>=2 && mx(h)<6, ['X']);
  r('is dan 11 punten genoeg, en na een zwakke twee ook.', '1D', h=>h.hcp===11 && h.len[S]===4 && h.len[H]===4 && h.len[D]<=1 && mx(h)===4, ['X']);
  r('Met drie kaarten in hun kleur en steun voor alle andere kleuren (4-3-3-3) doubleer je vanaf 14 punten.', '1D', h=>h.hcp===14 && h.len[D]===3 && mx(h)===4 && Math.min(...h.len)===3, ['X']);
  r('dan bied je met 16 of meer punten je eigen vijfkaart of langer, als je niet de verdeling hebt voor een tweede doublet.', '1H X 2H pas pas', h=>tus(h.hcp, 17, 19) && h.len[H]<=2 && h.len[S]<=2 && h.len[D]>=5 && h.len[C]<5, ['3D']);
  r('Na 1SA van partner (8–10) past de doubleerder met 12–14 punten', '1D X pas 1N pas', h=>tus(h.hcp, 12, 14) && h.len[S]===4 && h.len[H]===4 && h.len[D]===2 && h.len[C]===3, ['pas']);
  r('Zeskaart en 11–15 punten: een gewoon volgbod, zo laag mogelijk.', '1D', h=>h.len[S]===6 && h.len[H]<5 && h.len[C]<6 && tus(h.hcp, 11, 15) && hon(h, S, 11)>=2, ['1S']);
  r('dan bied je een goede zeskaart op 2-niveau met 11–15 punten.', '1N', h=>h.len[S]===6 && h.len[H]<4 && h.len[D]<5 && h.len[C]<5 && tus(h.hcp, 11, 15) && hon(h, S, 12)>=2, ['2S'], {zonder:['landy', 'mlandy', 'dont', 'cappelletti']});      // v913
  r('In harten of schoppen mag dat al vanaf 8 punten als je ook een singleton of renonce hebt, ook kwetsbaar.', '1N', h=>h.len[H]===6 && h.len[S]<4 && h.len[D]<5 && h.len[C]<5 && Math.min(...h.len)<=1 && tus(h.hcp, 8, 10) && hon(h, H, 12)>=2, ['2H'], {zonder:['landy', 'mlandy', 'dont', 'cappelletti']});      // v915
  r('Goede zeskaart en 6–10 punten: bied met een sprong naar 2-niveau.', '1D', h=>h.len[S]===6 && h.len[H]<4 && h.len[C]<5 && tus(h.hcp, 6, 9) && hon(h, S, 12)>=2 && mx(h)===6 && azen(h)<2, ['2S']);
  r('1SA-volgbod: 15–18 punten, een evenwichtige hand en een dekking in hun kleur.', '1H', h=>bal(h) && tus(h.hcp, 15, 18) && stop(h, H) && h.len[H]>=3 && h.len[S]<4 && mx(h)<5, ['1N']);
  r('met ♠H63 ♥A1064 ♦A87542', '1S', null, ['2D'], {z:'♠H63 ♥A1064 ♦A87542 met 11 punten is 21: bied 2♦ op hun 1♠', hand:'H63 AT64 A87542 -'});
  r('1♥ – pas – pas en jij hebt ♠V1098542 ♥8 ♦B8 ♣A87: bied 1♠.', '1H pas pas', 'VT98542 8 B8 A87', ['1S']);
  r('Voorbeeld: ♠74 ♥B853 ♦A83 ♣AB93.', '1D pas 1S pas 2S pas pas', '74 B853 A83 AB93', ['X']);
  r('Voorbeeld: met ♠10 ♥A98732 ♦8 ♣B10942 bied je 3♥.', '1D pas 3D pas pas', 'T A98732 8 BT942', ['3H'], {kaart:['inverted']});
  r('met ♠AHB62 ♥A9872 bied je 2♥', '1C 1S pas 2C pas pas', 'AHB62 A9872 74 5', ['2H'], {eigen:0});
  r('Met drie of meer kaarten mee en 6–9 punten: de enkele verhoging, 2 in partners kleur.', '1D 1S pas', h=>h.len[S]===3 && tus(h.hcp, 6, 9), ['2S']);
  r('Met drie of meer kaarten mee en 10–12 punten: bied hun kleur (cue).', '1D 1S pas', h=>h.len[S]===3 && tus(h.hcp, 10, 12), ['2D']);
  // negatief doublet
  r('Na een volgbod van 1♥: doublet met precies vier schoppen.', '1C 1H', h=>h.len[S]===4 && tus(h.hcp, 6, 10) && h.len[C]<5 && h.len[D]<6, ['X']);
  r('1♠ belooft een vijfkaart.', '1C 1H', h=>h.len[S]===5 && tus(h.hcp, 6, 14) && mx(h)===5, ['1S']);
  r('Na een volgbod van 1♠: doublet met vier harten.', '1C 1S', h=>h.len[H]===4 && tus(h.hcp, 6, 10) && h.len[C]<5 && h.len[D]<6, ['X']);
  r('2♠ met 12–14 punten, 3♠ met 15–17 en 4♠ met 18 of meer.', '1C 1H 1S pas', h=>h.len[S]===3 && tus(h.hcp, 12, 14) && h.len.every(n=>n>=2), ['2S'], {zonder:['steundbl']});
  r('Voorbeeld: 1♦ – (2♠) – 3♠.', '1D 2S', h=>h.len[D]===4 && tus(h.hcp, 14, 15) && h.len[H]<4 && h.len[C]<5 && tus(h.len[S], 2, 4) && !stop(h, S) && hon(h, S, 11)===0, ['3S']);
  r('12 of meer punten met een singleton', '1H 1S pas pas', h=>h.len[H]===5 && mx(h)===5 && h.len[S]===1 && h.len[C]>=3 && h.len[D]>=3 && tus(h.hcp, 12, 15), ['X']);
  r('op 1-niveau 13 of meer met een tweekaart', '1H 1S pas pas', h=>h.len[H]===5 && h.len[S]===2 && h.len[C]===3 && h.len[D]===3 && tus(h.hcp, 13, 14), ['X']);
  r('Jouw doublet vraagt dan 16 of meer punten.', '1H 1S pas pas', h=>h.len[H]===5 && mx(h)===5 && h.len[S]===1 && h.len[C]>=3 && h.len[D]>=3 && tus(h.hcp, 12, 14), ['pas'], {zonder:['negatief']});
  r('Dan doubleer je al met 13 of meer punten en een singleton (11 met een renonce)', '1H 3C pas pas', h=>h.len[H]===5 && mx(h)===5 && h.len[C]===1 && h.len[S]>=3 && h.len[D]>=3 && tus(h.hcp, 13, 15), ['X']);
  r('met een tweekaart blijft het 16 of meer.', '1H 3C pas pas', h=>h.len[H]===5 && h.len[C]===2 && h.len[S]===3 && h.len[D]===3 && tus(h.hcp, 12, 15), ['pas']);
  // steunen, 2 over 1, steunconventies
  r('De openaar na 2 in zijn kleur: pas met een minimum (tot 15 punten)', '1H pas 2H pas', h=>h.len[H]===5 && bal(h) && tus(h.hcp, 12, 14), ['pas']);
  r('De openaar na 2 in zijn kleur: pas met een minimum (tot 15 punten), 3 in de kleur als uitnodiging met 16–18, de manche met 19 of meer.', '1S pas 2S pas', h=>h.len[S]===5 && h.hcp===19, ['4S', '3N']);
  r('De openaar na een storende sprong: meestal pas.', '1H 1S 3H pas', h=>h.len[H]===5 && bal(h) && tus(h.hcp, 12, 14), ['pas']);
  r('Alleen met 17 of meer punten bied je de manche, of vanaf 14 met een zeskaart, een singleton of een renonce.', '1H 1S 3H pas', h=>h.len[H]===5 && bal(h) && tus(h.hcp, 17, 18), ['4H']);
  r('Alleen met 17 of meer punten bied je de manche, of vanaf 14 met een zeskaart, een singleton of een renonce.', '1H 1S 3H pas', h=>h.len[H]===5 && tus(h.hcp, 14, 16) && Math.min(...h.len)<=1 && mx(h)===5, ['4H']);
  r('Alleen met 17 of meer punten bied je de manche, of vanaf 14 met een zeskaart, een singleton of een renonce.', '1H 1S 3H pas', h=>h.len[H]===5 && tus(h.hcp, 14, 16) && Math.min(...h.len)>1, ['pas']);
  r('De enkele verhoging (2 in partners kleur) is sterk: 10 of meer punten, 1 ronde forcing.', '1C pas', h=>geen4(h) && h.len[C]>=5 && h.len[D]<4 && tus(h.hcp, 11, 15), ['2C'], {kaart:['inverted']});
  r('De openaar na de sterke verhoging: 2SA met een evenwichtige hand en 12–14 punten', '1C pas 2C pas', h=>bal(h) && geen5(h) && tus(h.hcp, 12, 14) && [S, H, D].every(i=>stop(h, i)), ['2N'], {kaart:['inverted']});
  r('Een antwoord van 1♥ of 1♠ belooft bij deze afspraak altijd een vijfkaart.', '1C pas', h=>h.len[H]===5 && h.len[S]<5 && tus(h.hcp, 6, 12) && mx(h)===5, ['1H'], {kaart:['montreal'], zonder:['walsh', 'twalsh']});
  r('Heb je geen vijfkaart hoog, dan bied je 1♦', '1C pas', h=>geen5(h) && !geen4(h) && h.len[C]<5 && h.len[D]<6 && tus(h.hcp, 6, 12), ['1D'], {kaart:['montreal'], zonder:['walsh', 'twalsh']});
  r('Met 6–11 punten bied je een vierkaart harten of schoppen vóór je ruiten', '1C pas', h=>h.len[D]===5 && h.len[H]===4 && h.len[S]<4 && tus(h.hcp, 6, 11), ['1H'], {kaart:['walsh'], zonder:['montreal', 'twalsh']});
  r('1♦ toont vier harten of meer, 1♥ vier schoppen of meer.', '1C pas', h=>tus(h.len[H], 4, 7) && h.len[S]<4 && h.len[C]<5 && h.len[D]<5 && tus(h.hcp, 6, 15), ['1D'], {kaart:['twalsh'], zonder:['montreal', 'walsh']});
  r('2♣ toont steun (drie of meer kaarten) en 10–11 punten', 'pas pas 1S pas', h=>h.len[S]===3 && tus(h.hcp, 10, 11) && top2(h)+h.hcp<20, ['2C'], {kaart:['drury']});
  r('In de app spring je vanaf 15 punten, met in beide kleuren twee van de vijf hoogste honneurs (A, H, V, B, 10).', '2S', h=>h.len[H]===5 && h.len[C]===5 && tus(h.hcp, 15, 19) && hon(h, H, 10)>=2 && hon(h, C, 10)>=2, ['4C'], {kaart:['leaping']});
  r('3♥ = vier harten en vijf schoppen, 3♠ = vier schoppen en vijf harten.', '1N pas 2C pas 2D pas', h=>h.len[S]===5 && h.len[H]===4 && tus(h.hcp, 10, 14), ['3H'], {kaart:['smolen']});
  r('Doublet = precies drie kaarten steun. Verhogen naar 2 = vier kaarten steun.', '1D pas 1H 1S', h=>h.len[H]===3 && bal(h) && tus(h.hcp, 12, 14), ['X'], {kaart:['steundbl']});
  r('Doublet = precies drie kaarten steun. Verhogen naar 2 = vier kaarten steun.', '1D pas 1H 1S', h=>h.len[H]===4 && tus(h.hcp, 12, 13) && bal(h), ['2H'], {kaart:['steundbl']});
  r('Na 1♣ of 1♦: een 5-5 in harten en schoppen.', '1D', h=>h.len[S]===5 && h.len[H]===5 && tus(h.hcp, 9, 11) && hon(h, S, 11)>=2 && hon(h, H, 11)>=2, ['2D'], {kaart:['michaels'], zonder:['uppercue']});
  // zwakke twee, Muiderberg, Multi
  r('Een zwakke twee belooft een zeskaart met 6–10 punten, en de kracht zit in die kleur.', '', h=>h.len[S]===6 && h.len[H]<4 && mx(h)===6 && tus(h.hcp, 6, 9) && hon(h, S, 12)>=2 && azen(h)<2 && top2(h)+h.hcp<20, ['2S']);
  r('3♣ minimum met een slechte kleur, 3♦ minimum met een goede kleur, 3♥ maximum met een slechte kleur, 3♠ maximum met een goede kleur, 3SA een dichte kleur met aas, heer en vrouw.', '2S pas 2N pas', h=>tus(h.hcp, 6, 8) && hon(h, S, 12)===2, ['3D'], {st:{w2:'ogust'}});
  r('3♣ minimum met een slechte kleur, 3♦ minimum met een goede kleur, 3♥ maximum met een slechte kleur, 3♠ maximum met een goede kleur, 3SA een dichte kleur met aas, heer en vrouw.', '2S pas 2N pas', h=>tus(h.hcp, 9, 10) && hon(h, S, 12)===2, ['3S'], {st:{w2:'ogust'}});
  r('Antwoorden: pas met twee of drie kaarten mee, 3 in partners kleur met vier kaarten mee (storend).', '2S pas', h=>h.len[S]===3 && h.hcp<=11, ['pas'], {kaart:['muiderberg'], zonder:['zwak2h', 'zwak2a'], st:{d2:'multi', multi:true}});
  r('2♥: pas of corrigeer. Partner past met harten en biedt 2♠ met schoppen.', '2D pas 2H pas', h=>h.len[S]===6, ['2S'], {kaart:['multi'], zonder:['zwak2h', 'zwak2a'], st:{d2:'multi', multi:true}});
  // 2SA-opening
  r('3♦ met vijf of meer harten, 3♥ met vijf of meer schoppen. Dat doe je met elke kracht', '2N pas', h=>h.len[H]>=5 && h.len[S]<4 && h.hcp<=10, ['3D'], {kaart:['na2sa'], zonder:['puppet2']});
  r('Geen vier- of vijfkaart hoog: pas met 0–3 punten, 3SA met 4–10.', '2N pas', h=>geen4(h) && bal(h) && tus(h.hcp, 4, 10), ['3N'], {kaart:['na2sa'], zonder:['puppet2']});
  r('Geen vier- of vijfkaart hoog: pas met 0–3 punten, 3SA met 4–10.', '2N pas', h=>geen4(h) && bal(h) && h.hcp<=3, ['pas'], {kaart:['na2sa'], zonder:['puppet2']});
  r('3♥ of 3♠ met een vijfkaart; 3♦ zonder vijfkaart maar met een vierkaart hoog; 3SA zonder vier- of vijfkaart hoog.', '2N pas 3C pas', h=>bal(h) && h.len[S]===4 && h.len[H]<5, ['3D'], {kaart:['puppet2'], zonder:['na2sa']});
  // tegen 1SA
  r('2♣ toont beide hoge kleuren, minstens 5-4, met 8–15 punten.', '1N', h=>h.len[S]===5 && h.len[H]===5 && tus(h.hcp, 9, 14), ['2C'], {kaart:['landy'], zonder:['dont', 'mlandy', 'cappelletti']});
  r('Met een goede zevenkaart in een lage kleur bied je die op 3-niveau, met 8–15 punten.', '1N', h=>h.len[C]===7 && h.len[S]<4 && h.len[H]<4 && h.len[D]<5 && tus(h.hcp, 8, 15) && hon(h, C, 12)>=2, ['3C'], {kaart:['landy'], zonder:['dont', 'mlandy', 'cappelletti']});
  r('Een bod op 3-niveau is natuurlijk: een goede zevenkaart met 8–15 punten.', '1N', h=>h.len[S]===7 && h.len[H]<4 && h.len[D]<5 && h.len[C]<5 && tus(h.hcp, 8, 15) && hon(h, S, 12)>=2, ['3S'], {kaart:['mlandy'], zonder:['dont', 'landy', 'cappelletti']});
  r('Een doublet is negatief: een vierkaart of langer in een ongeboden hoge kleur, met 8 of meer punten na 3♣ of 3♦ en 10 of meer na 3♥ of 3♠.', '1N 3C', h=>h.len[H]===4 && h.len[S]<5 && tus(h.hcp, 8, 14), ['X']);
  r('3 in een nieuwe hoge kleur is mancheforcing: een vijfkaart met 10 of meer punten.', '1N 3D', h=>h.len[S]===5 && h.len[H]<5 && tus(h.hcp, 10, 14), ['3S']);
  r('3SA is 10 of meer punten zonder vierkaart in een ongeboden hoge kleur, met of zonder stop.', '1N 3H', h=>h.len[S]<4 && tus(h.hcp, 10, 14), ['3N']);
  r('Doublet: één lange kleur (zeskaart of langer). Partner biedt 2♣, jij past of verbetert.', '1N X pas', h=>h.hcp<=9 && bal(h), ['2C'], {kaart:['dont'], zonder:['landy', 'mlandy', 'cappelletti']});
  r('2♦: beide hoge kleuren, minstens 5-4. Partner kiest.', '1N', h=>h.len[S]===5 && h.len[H]===5 && tus(h.hcp, 9, 14), ['2D'], {kaart:['cappelletti'], zonder:['landy', 'mlandy', 'dont']});
  // azen vragen
  r('5♣ geen of vier, 5♦ één, 5♥ twee, 5♠ drie.', '1S pas 3S pas 4N pas', h=>h.len[S]===4 && azen(h)===1 && tus(h.hcp, 10, 11), ['5D'], {kaart:['blackwood'], zonder:['rkcb'], eigen:0});
  r('Antwoorden bij 1430: 5♣ = 1 of 4, 5♦ = 0 of 3.', '1S pas 3S pas 4N pas', h=>h.len[S]===4 && sleutel(h, S)===1 && tus(h.hcp, 10, 11), ['5C'], {kaart:['rkcb'], zonder:['blackwood'], st:{rkc:'1430'}, eigen:0});
  r('Antwoorden bij 3014: 5♣ = 0 of 3, 5♦ = 1 of 4.', '1S pas 3S pas 4N pas', h=>h.len[S]===4 && sleutel(h, S)===1 && tus(h.hcp, 10, 11), ['5D'], {kaart:['rkcb'], zonder:['blackwood'], st:{rkc:'3014'}, eigen:0});
  r('4♦ geen of vier azen, 4♥ één, 4♠ twee, 4SA drie.', '1N pas 4C pas', h=>azen(h)===2 && bal(h), ['4S'], {kaart:['gerber']});
  r('4SA direct na 1SA is kwantitatief: met 16–17 punten nodig je uit voor 6SA.', '1N pas', h=>bal(h) && geen4(h) && tus(h.hcp, 16, 17), ['4N']);
  // herbod openaar
  r('zo laag mogelijk met een zeskaart en 12–15 punten, zonder fit voor partner en zonder tweede vierkaart', '1D pas 1S pas', h=>h.len[D]===6 && h.len[S]<3 && h.len[H]<4 && h.len[C]<4 && tus(h.hcp, 12, 15), ['2D']);
  r('na 1♣ – 1♦ bied je met vier harten 1♥ en met vier schoppen 1♠, ook met een evenwichtige hand', '1C pas 1D pas', h=>h.len[H]===4 && tus(h.hcp, 12, 14) && h.len[D]<4, ['1H'], {zonder:['walsh', 'twalsh', 'montreal']});
  r('na 1♣ – 1♦ bied je met vier harten 1♥ en met vier schoppen 1♠, ook met een evenwichtige hand', '1C pas 1D pas', h=>h.len[S]===4 && h.len[H]<4 && tus(h.hcp, 12, 14) && h.len[D]<4, ['1S'], {zonder:['walsh', 'twalsh', 'montreal']});
  r('Met een evenwichtige hand zonder zeskaart herbied je 1SA.', '1D pas 1S pas', h=>bal(h) && h.len[S]<4 && h.len[H]<5 && tus(h.hcp, 12, 14) && h.len[C]<4 && mx(h)<6, ['1N']);
  r('Een gewone opening is genoeg. Met een vierkaart pas je tot en met 15 punten.', '1H 1S pas 2C', h=>h.len[H]===5 && h.len[D]===5 && tus(h.hcp, 11, 15), ['2D']);
  r('Een natuurlijk 2SA bestaat hier dus niet: met een stop in hun kleur en 11 of 12 punten bied je zelf 3SA, met minder pas je.', '1C 2H', h=>h.len[H]===4 && stop(h, H) && tus(h.hcp, 11, 12) && mx(h)<=4 && h.len[S]<=3, ['3N'], {kaart:['rubensohl']});
  r('Een natuurlijk 2SA bestaat hier dus niet: met een stop in hun kleur en 11 of 12 punten bied je zelf 3SA, met minder pas je.', '1C 2H', h=>h.len[H]===4 && stop(h, H) && tus(h.hcp, 8, 10) && mx(h)<=4 && h.len[S]<=3, ['pas'], {kaart:['rubensohl']});
  r('Springt partner in de uitpaspositie, dan heeft hij een opening met een goede zeskaart. Met 12 of meer punten bied je de manche: 4 in zijn hoge kleur met twee kaarten mee, anders 3SA met een stop in hun kleur.', '1C pas pas 2H pas', h=>h.len[H]===2 && tus(h.hcp, 12, 15) && bal(h), ['4H', '3N']);
  r('Springt partner in de uitpaspositie, dan heeft hij een opening met een goede zeskaart. Met 12 of meer punten bied je de manche: 4 in zijn hoge kleur met twee kaarten mee, anders 3SA met een stop in hun kleur.', '1C pas pas 2H pas', h=>h.len[H]<=1 && tus(h.hcp, 12, 15) && stop(h, C) && mx(h)<=5, ['3N']);
  r('Een gewone opening is genoeg. Met een vierkaart pas je tot en met 15 punten.', '1H 1S pas 2C', h=>h.len[H]===5 && h.len[D]===4 && tus(h.hcp, 11, 15), ['pas']);
  r('Volgden zij met 1SA, dan geldt dit niet.', '1H 1N pas 2C', h=>h.len[H]===5 && h.len[D]===5 && tus(h.hcp, 11, 15), ['pas']);
  r('Daarom belooft het 16 of meer punten, met een eerste kleur die langer is dan de tweede.', '1D pas 1S pas', h=>h.len[D]===5 && h.len[H]===4 && h.len[S]<3 && tus(h.hcp, 17, 19), ['2H'], {kaart:['reverse']});
  r('Antwoordt partner zwak met 2SA, dan biedt de openaar 3SA met 18 of meer punten.', '1D pas 1S pas 2H pas 2N pas', h=>h.len[D]===5 && h.len[H]===4 && h.len[S]<3 && tus(h.hcp, 18, 19), ['3N'], {kaart:['reverse']});
  r('dan biedt hij met 18 of meer en een dekking in de vierde kleur 3SA.', '1D pas 1S pas 2H pas 3D pas', h=>h.len[D]===5 && h.len[H]===4 && h.len[S]<3 && h.len[C]===2 && h.suits[C][0]===14 && tus(h.hcp, 18, 19), ['3N'], {kaart:['reverse']});
  r('Met 16–17 past hij in beide gevallen.', '1D pas 1S pas 2H pas 2N pas', h=>h.len[D]===5 && h.len[H]===4 && h.len[S]<3 && tus(h.hcp, 16, 17), ['pas'], {kaart:['reverse']});
  // na hun doublet
  r('Redoublet: 10 of meer punten, doorgaans zonder fit.', '1H X', h=>tus(h.hcp, 10, 13) && h.len[H]<3 && mx(h)<5, ['XX']);
  r('Met vier kaarten mee en 10 of meer punten bied je 2SA (Truscott)', '1H X', h=>h.len[H]===4 && tus(h.hcp, 10, 12) && h.len.every(n=>n>=2), ['2N'], {kaart:['nadbl']});
  // v845
  r('Met een zevenkaart in een hoge kleur en 8–10 punten bied je na hun volgbod meteen 4 in die kleur, om te spelen.', '1D 1S', h=>h.len[H]===7 && tus(h.hcp, 8, 10), ['4H']);
  r('Met 6–7 punten doe je dat alleen met twee van de drie tophonneurs.', '1D 1S', h=>h.len[H]===7 && tus(h.hcp, 6, 7) && hon(h, H, 12)===2, ['4H']);
  r('dan bied je na die 2SA de manche vanaf 6 punten.', '1H pas 1N pas 2N pas', h=>bal(h) && h.len[S]<4 && h.len[H]===2 && tus(h.hcp, 6, 9), ['3N']);
  r('Met een vierkaart, hooguit 9 punten en geen singleton of renonce pas je; een uitnodiging begint daar bij 10.', '1C pas 1S pas 2S pas', h=>h.len[S]===4 && mx(h)===4 && Math.min(...h.len)>=2 && tus(h.hcp, 6, 9), ['pas']);
  r('Heb je niets extra, dan bied je 4 in de troefkleur.', '1N pas 2D pas 3H pas 4D pas', h=>bal(h) && geen5(h) && h.len[H]===4 && tus(h.hcp, 15, 17) && azen(h)<=2, ['4H'], {eigen:0});
  // v882
  r('Was je antwoord 1SA op 1♣ of 1♦, dan doe je dat vanaf 7 punten.', '1D pas 1N pas 2N pas', h=>bal(h) && h.len[S]<4 && h.len[H]<4 && tus(h.hcp, 7, 9), ['3N']);
  r('Speel je splinters, dan doe je dit niet met harten na 1♠: partner leest 4♥ dan als een korte harten.', '1S pas', h=>h.len[H]===8 && h.len[S]<3 && tus(h.hcp, 5, 9), ['1N', '2H', '3H', 'pas'], {kaart:['splinter'], eigen:0});
  r('of met 8–9 punten en twee verliezers; anders 3 in de afgesproken kleur.', '1S pas 2S pas 3H pas', h=>h.len[S]===3 && h.len[H]===4 && h.suits[H].includes(12) && !h.suits[H].some(x=>x>12) && tus(h.hcp, 8, 9), ['4S']);
  // v850
  r('Zonder stop en met 10–12 punten steun je zijn tweede lage kleur met vier kaarten naar 3 (uitnodigend).', '1H pas 1S pas 2D pas', h=>h.len[S]===4 && h.len[D]===4 && h.len[H]===2 && !h.suits[C].some(x=>x>=11) && tus(h.hcp, 10, 12), ['3D']);
  r('3SA alleen met een stop in de vierde kleur. Zonder stop biedt hij 5 in de lage kleur met 17 of meer punten, korte kleuren meegeteld, en anders past hij.', '1H pas 1S pas 2D pas 3D pas', h=>h.len[H]===5 && h.len[D]>=4 && h.len[S]<3 && !h.suits[C].some(x=>x>=11) && tus(h.hcp, 15, 17), ['5D']);
  // v852
  { const zv = h=>h.len[S]<4 && h.len[H]<4 && h.len[D]===4 && h.len[C]===5 && !bal(h), hs = h=>[S, H].every(i=>h.suits[i].some(x=>x===14)); 
  r('2♦ met 12–15 punten, 3♦ met 16–18 (uitnodigend).', '1C pas 1D pas', h=>zv(h) && tus(h.hcp, 12, 15), ['2D'], {zonder:['twalsh', 'montreal']});
  r('2♦ met 12–15 punten, 3♦ met 16–18 (uitnodigend).', '1C pas 1D pas', h=>zv(h) && tus(h.hcp, 16, 18), ['3D'], {zonder:['twalsh', 'montreal']});
  r('3SA met een stop in beide hoge kleuren, anders 5♦.', '1C pas 1D pas', h=>zv(h) && hs(h) && tus(h.hcp, 19, 20), ['3N'], {zonder:['twalsh', 'montreal']}); }
  r('Met 15 of meer evenwichtig bied je dan 3SA (2SA is 12–14)', '1S pas 2C pas', h=>bal(h) && h.len[S]===5 && h.len[C]<4 && tus(h.hcp, 15, 18), ['3N'], {zonder:['twee1']});
  r('met een zeskaart en 16 of meer spring je naar 3 in je kleur', '1S pas 2D pas', h=>h.len[S]===6 && [H, D, C].every(i=>h.len[i]<4) && tus(h.hcp, 16, 18), ['3S'], {zonder:['twee1']});
  // v853
  r('Met een minimum biedt hij 3SA met een stop in de andere twee kleuren', '1S pas 2D pas 3D pas', h=>h.len[D]===5 && h.len[S]===2 && h.len[H]===3 && h.len[C]===3 && [H, C].every(i=>h.suits[i][0]===14) && tus(h.hcp, 10, 11), ['3N'], {zonder:['twee1']});
  r('anders 3♠ met twee schoppen', '1S pas 2D pas 3D pas', h=>h.len[D]===5 && h.len[S]===2 && h.len[H]===3 && h.len[C]===3 && h.suits[C][0]<10 && tus(h.hcp, 10, 11), ['3S'], {zonder:['twee1']});
  r('en anders 4♦.', '1S pas 2D pas 3D pas', h=>h.len[D]===5 && h.len[S]===1 && h.len[C]<5 && h.len[H]<5 && Math.min(h.suits[C][0], h.suits[H][0])<10 && tus(h.hcp, 10, 11), ['4D'], {zonder:['twee1']});
  // v864
  r('bied je een vijfkaart hoog op 2- of 3-niveau vanaf 12 punten', '3D', h=>h.len[H]===5 && h.len[S]<4 && h.len[D]>=2 && h.len[C]<5 && tus(h.hcp, 12, 15), ['3H']);
  r('Een vijfkaart in een lage kleur bied je op 3-niveau vanaf 13.', '2S', h=>h.len[D]===5 && h.len[H]<4 && h.len[S]===3 && h.len[C]<5 && h.hcp===13, ['3D', 'X']);
  r('Doubleer dan al vanaf 12 punten met hooguit vier kaarten in hun kleur', '2S pas pas', h=>h.len[H]===4 && h.len[S]===3 && h.len[D]===3 && tus(h.hcp, 12, 14), ['X']);
  r('dan steun je pas naar 4 vanaf 11 punten', '2S 3D pas', h=>h.len[D]===4 && h.len[S]===3 && h.len[H]===3 && h.hcp<=8, ['pas']);
  r('dan pas je met drie kaarten mee tot en met 8 punten', '3D 3S pas', h=>h.len[S]===3 && h.len[H]<5 && h.len[C]<6 && h.hcp<=8, ['pas']);
  r('en bied je met twee kaarten mee de manche vanaf 11 punten', '3D 3S pas', h=>h.len[S]===2 && h.len[H]<5 && h.len[D]>=3 && !h.suits[D].some(x=>x>=12) && tus(h.hcp, 12, 15), ['4S', '3N']);
  // v867
  r('Heb je 15 of meer nuttige punten, zoek dan slem.', '1S pas 2N pas 3D pas', h=>h.len[S]===4 && h.len[D]>=2 && h.suits[D][0]<11 && tus(h.hcp, 15, 16) && Math.min(...h.len)>=2, ['4N', '4C', '4H'], {kaart:['jac2n']});
  // v881
  r('Bied je na 2♣ in de volgende ronde 3♣ of 3♦, dan is dat een echte kleur (vier of meer kaarten), 13 of meer punten en mancheforcing.', '1C pas 1S pas 1N pas 2C pas 2D pas 3C pas', h=>h.len[S]<3 && bal(h) && tus(h.hcp, 12, 14), ['niet pas'], {kaart:['checkback'], st:{cbv:'een'}});
  r('Bied je na 2♣ in de volgende ronde 3♣ of 3♦, dan is dat een echte kleur (vier of meer kaarten), 13 of meer punten en mancheforcing.', '1C pas 1S pas 1N pas 2C pas 2D pas', h=>h.len[S]===5 && h.len[C]===5 && h.suits[D][0]!==14 && h.suits[H][0]!==14 && tus(h.hcp, 13, 16), ['3C'], {kaart:['checkback'], st:{cbv:'een'}});
  r('met een driekaart steun en 13 of 14 punten biedt hij 4 in jouw kleur, zonder steun met 14 punten 3SA.', '1C pas 1S pas 1N pas 2C pas 2D pas 2S pas', h=>h.len[S]===3 && tus(h.hcp, 13, 14), ['4S'], {kaart:['checkback'], st:{cbv:'twee'}});      // v935
  r('met een driekaart steun en 13 of 14 punten biedt hij 4 in jouw kleur, zonder steun met 14 punten 3SA.', '1C pas 1S pas 1N pas 2C pas 2D pas 2S pas', h=>h.len[S]===2 && h.hcp===14, ['3N'], {kaart:['checkback'], st:{cbv:'twee'}});
  r('Anders past hij.', '1C pas 1S pas 1N pas 2C pas 2D pas 2S pas', h=>h.hcp===12, ['pas'], {kaart:['checkback'], st:{cbv:'twee'}});
  r('De openaar biedt 3SA met stops in de andere kleuren; anders toont hij de stop die hij wel heeft.', '1C pas 1S pas 1N pas 2C pas 2D pas 3C pas', h=>h.len[S]===2 && h.suits[H][0]===14 && h.suits[D][0]===14 && tus(h.hcp, 12, 14), ['3N'], {kaart:['checkback'], st:{cbv:'een'}});
  // v880
  { const dk = h=>h.hcp+h.len.reduce((a, n)=>a+Math.max(0, 3-n), 0);
    r('De openaar neemt aan vanaf 14 na de sprong 1♥ – 3♥ (met een 5-3-3-2 telt de doubleton niet mee), en vanaf 15 als partner eerst iets anders bood (1♥ – 2♣ – 2♥ – 3♥ of 1♦ – 1♠ – 2♠ – 3♠).', '1H pas 3H pas', h=>h.len[H]===5 && !bal(h) && tus(h.hcp, 11, 14) && tus(dk(h), 14, 15), ['4H'], {zonder:['bergen']});
    r('De openaar neemt aan vanaf 14 na de sprong 1♥ – 3♥ (met een 5-3-3-2 telt de doubleton niet mee), en vanaf 15 als partner eerst iets anders bood (1♥ – 2♣ – 2♥ – 3♥ of 1♦ – 1♠ – 2♠ – 3♠).', '1D pas 1S pas 2S pas 3S pas', h=>h.len[S]===4 && h.len[D]>=4 && h.len[H]<4 && h.len[C]<4 && tus(h.hcp, 12, 14) && dk(h)>=15, ['4S']);
    r('Springt de openaar naar 3 in jouw kleur (1♦ – 1♠ – 3♠, 16–18 punten), dan neem je aan vanaf 7.', '1D pas 1S pas 3S pas', h=>h.len[S]>=4 && h.len[H]<5 && tus(h.hcp, 6, 9) && dk(h)>=7, ['4S']);
    r('Dat geldt ook als de tegenpartij direct na de opening één keer tussenbood of doubleerde', '1C 1D 1S pas 3S pas', h=>h.len[S]===5 && h.len[H]<4 && tus(h.hcp, 6, 9) && dk(h)>=7, ['4S'], {zonder:['twalsh']});      // v956
    r('Na 1♠ – 2♥ – 3♥ bied je altijd de manche', '1S pas 2H pas 3H pas', h=>h.len[H]===5 && h.len[S]<3 && tus(h.hcp, 11, 12), ['4H'], {zonder:['twee1']});
    r('ga je met een vijfkaart hoog terug naar 2 in die kleur, behalve met een 5-3-3-2.', '1D pas 1S pas 1N pas', h=>h.len[S]===5 && h.len[H]<4 && h.len[D]<4 && h.len[C]<6 && Math.min(...h.len)<=1 && tus(h.hcp, 6, 9), ['2S']);
    r('Na 3♣ en 3♦ gaat die vijfkaart met 13–16 punten voor een doublet.', '3D', h=>h.len[S]===5 && h.len[H]<5 && h.len[C]<5 && tus(h.hcp, 13, 15), ['3S']);
    r('bieden zij 4♥ en hebben jullie samen zeker tien schoppen, bied dan 4♠ (tien troeven = 4-niveau).', '1S 2H 2S 4H', h=>h.len[S]===7 && h.len[H]<=2 && tus(h.hcp, 11, 13), ['4S']); }
  // v897: de theorie sprak zichzelf tegen (2SA na hun doublet) en beloofde meer dan de robot doet (renonce na partners doublet op 4-niveau)
  r('Met vier kaarten mee en 10 of meer punten bied je 2SA (Truscott): sterke steun, minstens uitnodigend.', '1H X', h=>h.len[H]===4 && tus(h.hcp, 10, 13), ['2N'], {kaart:['nadbl']});
  r('dan pas je met een gewone hand, ook met een renonce en 5-4-4-0.', '1H 4S X pas', h=>h.len[H]===5 && h.len[S]===0 && h.len[D]===4 && tus(h.hcp, 12, 15), ['pas']);
  r('Je biedt met een renonce in hun kleur en een tweede vijfkaart of een eigen zevenkaart', '1H 4S X pas', h=>h.len[S]===0 && h.len[H]>=5 && Math.max(h.len[D], h.len[C])>=5 && tus(h.hcp, 12, 15), ['5C', '5D', '5H']);
  r('Je biedt met een renonce in hun kleur en een tweede vijfkaart of een eigen zevenkaart', '1H 4S X pas', h=>h.len[S]===0 && h.len[H]===7 && Math.max(h.len[D], h.len[C])<5 && tus(h.hcp, 12, 15), ['5H']);
  r('of met een 6-5-verdeling en hooguit één kaart in hun kleur.', '1H 4S X pas', h=>h.len[S]===1 && h.len[H]===6 && Math.max(h.len[D], h.len[C])===5 && tus(h.hcp, 12, 15), ['5C', '5D']);
  // --- v899: zinnen over uitkomen en signaleren. De robot speelt de kaart, en die kaart moet zeggen wat de zin zegt. maak = de stand waarin hij aan de beurt is (of null), goed = klopt zijn kaart (null = deze stand telt niet mee)? De eerste sleutel van st is de keuze waar de zin over gaat (over), de rest staat er alleen bij. ---
  const K = [], k = (z, st, tr, maak, goed)=>K.push({z, over:Object.keys(st)[0], st:Object.assign({sigChosen:true}, st), tr, maak, goed}), kl = c=>Math.floor(c/13), rg = c=>c%13+2, in_ = (h, i)=>h.filter(c=>kl(c)===i), klein = (h, i)=>in_(h, i).filter(c=>rg(c)<10), plaat = (h, i)=>in_(h, i).some(c=>rg(c)>=12), hoog = c=>rg(c)>=7, beide = L=>L.some(hoog) && L.some(c=>!hoog(c)), ev = c=>rg(c)%2===0;
  const stand = (d, tr)=>({hands:d.map(h=>h.slice()), trump:tr, turn:3, trick:[], played:[], voids:[{}, {}, {}, {}], defSuit:null, ns:0, ew:0, over:false, level:3, contract:'3'+(tr===4 ? 'N' : 'SHDC'[tr]), need:9, dbl:0}), laagst = (h, i)=>in_(h, i).sort((a, b)=>a-b)[0], leg = (st, c)=>c!==undefined && gPlay(st, st.turn, c);
  // West komt uit met de aas (van aas-heer) of de heer (van heer-vrouw) tegen 3 schoppen; Oost is aan de beurt
  const opUitkomst = (top, som)=>d=>{ const W = d[3], O = d[1], s = [1, 2, 3].find(i=>(top===14 ? [14, 13] : [13, 12]).every(r=>in_(W, i).some(c=>rg(c)===r)) && !(top===13 && in_(W, i).some(c=>rg(c)===14)) && in_(O, i).length>=2 && !in_(O, i).some(c=>rg(c)===10 || rg(c)===11 || rg(c)===14) && in_(d[0], i).length>=2 && som(klein(O, i))); if(s===undefined) return null; const st = stand(d, 0); if(!leg(st, s*13+top-2) || !leg(st, laagst(d[0], s))) return null; return {st, s}; };
  const par = L=>L.some(ev) && L.some(c=>!ev(c)), wil = f=>(c, h, x)=>f(c)===plaat(h, x.s), even = (c, h, x)=>(c!==laagst(h, x.s))===(in_(h, x.s).length%2===0);
  k('Hoog is aan: een hoge kaart vraagt partner de kleur door te spelen, een lage kaart wijst hem af.', {att:'hoog', dis:'aanaf', first:'att'}, 0, opUitkomst(14, beide), wil(hoog));
  k('Een lage kaart vraagt partner de kleur door te spelen, een hoge kaart wijst hem af.', {att:'laag', dis:'aanaf', first:'att'}, 0, opUitkomst(14, beide), wil(c=>!hoog(c)));
  k('Romeins: een oneven kaart is aan, een even kaart is af.', {att:'oneven', dis:'aanaf', first:'att'}, 0, opUitkomst(14, par), wil(c=>!ev(c)));
  k('Met de kaart die je bijspeelt of weggooit vertel je partner welke kleur je wilt.', {first:'att', att:'hoog', dis:'aanaf'}, 0, opUitkomst(13, beide), (c, h, x)=>hoog(c)===plaat(h, x.s));
  k('Eerst lengte (Italiaans): op partners uitkomst geef je in de eerste slag je aantal kaarten in plaats van aan/af.', {first:'cnt', cnt:'std', att:'hoog', dis:'aanaf'}, 0, opUitkomst(14, beide), even);
  k('komt partner uit met de aas, dan zeg je of je de kleur wilt.', {first:'ak', cnt:'std', att:'hoog', dis:'aanaf'}, 0, opUitkomst(14, beide), wil(hoog));
  k('Komt hij uit met de heer, dan geef je je aantal kaarten.', {first:'ak', cnt:'std', att:'hoog', dis:'aanaf'}, 0, opUitkomst(13, beide), even);
  // slag 1 is voor de leider, daarna speelt hij een plaatje uit een nieuwe kleur, zodat een kleintje van de tegenspelers nooit de slag kan winnen
  const naSlag1 = (tr, wie, eis)=>d=>{ const W = d[3], s = [0, 1, 2, 3].filter(i=>i!==tr && in_(W, i).length>=3).sort((a, b)=>in_(W, b).length-in_(W, a).length)[0]; if(s===undefined) return null; const st = stand(d, tr); if(!leg(st, laagst(W, s)) || !leg(st, laagst(d[0], s)) || !leg(st, laagst(d[1], s)) || !leg(st, in_(d[2], s).sort((a, b)=>b-a)[0]) || st.turn!==2) return null;
    for(const q of [0, 1, 2, 3]){ if(q===tr || q===s) continue; const c = in_(st.hands[2], q).sort((a, b)=>b-a)[0]; if(c===undefined || rg(c)<12 || !eis(st, s, q)) continue; leg(st, c); while(st.turn!==wie){ const x = laagst(st.hands[st.turn], q); if(!leg(st, x)) return null; } return {st, s, q}; } return null; };
  const lengte = (st, s, q)=>{ const L = in_(st.hands[3], q); return L.length>=2 && L.every(c=>rg(c)<10) && beide(L); };
  k('Meestal is hoog-laag een even aantal en laag-hoog een oneven aantal.', {cnt:'std', smith:false}, 0, naSlag1(0, 3, lengte), (c, h, x)=>(c!==laagst(h, x.q))===(in_(h, x.q).length%2===0));
  k('laag-hoog een even aantal, hoog-laag een oneven aantal.', {cnt:'rev', smith:false}, 0, naSlag1(0, 3, lengte), (c, h, x)=>(c!==laagst(h, x.q))===(in_(h, x.q).length%2===1));
  k('in de eerste kleur die de leider speelt, zeg je met hoog of laag of je partners uitkomstkleur wilt terugzien.', {smith:true, att:'hoog', dis:'aanaf'}, 4, naSlag1(4, 1, (st, s, q)=>{ const L = in_(st.hands[1], q), D = in_(st.hands[0], q); return L.length>=2 && L.every(c=>rg(c)<10) && L.some(c=>rg(c)===7 || rg(c)===8) && L.some(c=>rg(c)<7) && D.length>0 && in_(st.hands[1], s).length>0; }), (c, h, x)=>hoog(c)===plaat(h, x.s));
  // West kan niet bekennen: zijn eerste afgooier. Hij heeft zijn plaatjes in precies één kleur, en de dummy heeft nergens een vierkaart waar hij kaarten tegen moet bewaren
  const af = eis=>naSlag1(4, 3, (st, s, q)=>{ const h = st.hands[3]; return !in_(h, q).length && [0, 1, 2, 3].filter(i=>i!==q && plaat(h, i)).length===1 && [0, 1, 2, 3].some(i=>i!==q && in_(h, i).some(c=>rg(c)>=13)) && [0, 1, 2, 3].every(i=>i===q || in_(st.hands[0], i).length<4) && eis(h, s, q, [0, 1, 2, 3].find(i=>i!==q && plaat(h, i))); }), doel = (h, x)=>[0, 1, 2, 3].find(i=>i!==x.q && plaat(h, i)), paar = (i, q)=>[0, 1, 2, 3].filter(j=>j!==i && j!==q);
  k('Lavinthal bij niet bekennen: je gooit een kaart weg uit een kleur die je níét wilt. Een hoge kaart vraagt om de hoogste van de twee overgebleven kleuren, een lage om de laagste.', {dis:'lav'}, 4, af((h, s, q, w)=>[0, 1, 2, 3].filter(i=>i!==q && i!==w).every(i=>beide(klein(h, i)) && !in_(h, i).some(c=>rg(c)>=10))), (c, h, x)=>{ const P = paar(kl(c), x.q); return P[hoog(c) ? 0 : 1]===doel(h, x); });
  k('Een even kaart wijst de kleur af en wijst een andere aan: een hoge even de hoogste overgebleven kleur, een lage even de laagste.', {dis:'ital'}, 4, af((h, s, q, w)=>[0, 1, 2, 3].filter(i=>i!==q && i!==w && i!==s).some(i=>[0, 1].every(z=>klein(h, i).filter(ev).some(c=>(rg(c)>=6)===!!z)) && !in_(h, i).some(c=>rg(c)>=10))), (c, h, x)=>{ const P = paar(kl(c), x.q); return ev(c) ? P[rg(c)>=6 ? 0 : 1]===doel(h, x) : kl(c)===doel(h, x); });
  k('Een hoge kaart vraagt de kleur erboven, een lage kaart de kleur eronder. Boven schoppen kom je weer bij klaveren.', {dis:'rev'}, 4, af((h, s, q, w)=>[0, 1, 2, 3].some(i=>i!==q && i!==w && i!==s && in_(h, i).length && in_(h, i).every(c=>rg(c)<10) && klein(h, i).some(c=>(i+(hoog(c) ? 3 : 1))%4===w))), (c, h, x)=>(kl(c)+(hoog(c) ? 3 : 1))%4===doel(h, x));
  k('Hoog is aan: een hoge kaart vraagt partner de kleur door te spelen, een lage kaart wijst hem af.', {dis:'aanaf', att:'hoog'}, 4, af((h, s, q, w)=>[0, 1, 2, 3].filter(i=>i!==q && i!==w).every(i=>beide(klein(h, i)) && !in_(h, i).some(c=>rg(c)>=10))), (c, h, x)=>hoog(c)===(kl(c)===doel(h, x)));
  // Uitkomen: de robot (West) kiest kleur en kaart zelf. Alleen de uitkomst uit de soort kleur waar de zin over gaat telt mee: f krijgt de kaarten van hoog naar laag en geeft de kaart die het moet zijn (undefined = hier gaat de zin niet over)
  const uitk = (z, st, tr, f, lv)=>k(z, st, tr, d=>{ const x = stand(d, tr); if(lv){ x.level = lv; x.contract = lv+x.contract.slice(1); x.need = 6+lv; } return {st:x, tr}; }, (c, h)=>{ if(tr===0 && kl(c)===0) return null; const L = in_(h, kl(c)).sort((a, b)=>b-a), m = f(L, L.map(rg)); return m===undefined ? null : c===m; });
  const heeftPl = R=>R.length>=3 && (R[0]===11 && R[1]!==10 || R[0]===12 && R[1]<11 || R[0]===13 && R[1]<12 && !(R[1]===11 && R[2]===10)), niks = R=>R.length>=3 && R[0]<10, onev = (L, R)=>L.filter((c, i)=>R[i]<=9 && R[i]%2===1).pop();
  for(const [f, trs] of [['leadLen', 4], ['leadSuit', 0]]){ const x = trs===4 ? 'xs' : 'xt';
    uitk('Een binnenste serie telt ook: van heer, boer, 10 kom je uit met de boer.', {}, trs, (L, R)=>R.length>=3 && R[0]===13 && R[1]===11 && R[2]===10 ? L[1] : undefined);      // v910
    uitk('Van boer, 10, 9 kom je uit met de boer.', {}, trs, (L, R)=>R.length>=3 && R[0]===11 && R[1]===10 && R[2]===9 ? L[0] : undefined);      // v910
    uitk('Welke kleine kaart hangt af van jullie afspraak: de vierde van boven', {[f]:'4'}, trs, (L, R)=>heeftPl(R) && L.length>3 ? L[3] : undefined);
    uitk('derde of vijfde (uit een even aantal de derde van boven, uit een oneven aantal de laagste)', {[f]:'35'}, trs, (L, R)=>heeftPl(R) ? L.length%2 ? L[L.length-1] : L[2] : undefined);
    uitk('Eerste, derde of vijfde: uit een oneven aantal de laagste, uit een vierkaart de vierde.', {[f]:'135'}, trs, (L, R)=>heeftPl(R) && (L.length%2 || L.length===4) ? L[L.length-1] : undefined);
    uitk('Tweede en vierde: met een plaatje de vierde van boven, zonder plaatje de tweede van boven', {[f]:'24', [x]:'2e'}, trs, (L, R)=>heeftPl(R) && L.length>3 ? L[3] : niks(R) ? L[1] : undefined);
    uitk('Uit een kleur die je terug wilt zien kom je uit met je laagste oneven kaart.', {[f]:'rom'}, trs, (L, R)=>heeftPl(R) ? onev(L, R) : undefined);
    uitk('Uit een kleur die je terug wilt zien kom je uit met je laagste oneven kaart.', {[f]:'rl'}, trs, (L, R)=>heeftPl(R) ? onev(L, R) : undefined);
    uitk('Kleintje belooft plaatje: je laagste kaart belooft een honneur in die kleur. Heb je alleen kleintjes, dan kom je hoger uit.', {[f]:'kbp', [x]:'top'}, trs, (L, R)=>heeftPl(R) && L.length<5 ? L[L.length-1] : niks(R) ? L[R.length===3 ? 0 : 3] : undefined);
  }
  for(const [v, z, f] of [['top', 'top of nothing (uit drie de hoogste)', L=>L.length===3 ? L[0] : undefined], ['mud', 'MUD (uit drie eerst de middelste, daarna de hoogste)', L=>L.length===3 ? L[1] : undefined], ['2e', 'de tweede van boven, of de laagste', L=>L[1]], ['laag', 'de tweede van boven, of de laagste', L=>L[L.length-1]]]) uitk(z, {xs:v, xt:v}, 0, (L, R)=>niks(R) ? f(L) : undefined);
  const ah = i=>(L, R)=>L.length>2 && R[0]===14 && R[1]===13 ? L[i] : undefined, hv = (L, R)=>L.length>2 && R[0]===13 && R[1]===12;
  uitk('Van A H kom je uit met de aas of met de heer, afhankelijk van jullie afspraak', {leadAK:'A'}, 0, ah(0)); uitk('Van A H kom je uit met de aas of met de heer, afhankelijk van jullie afspraak', {leadAK:'K'}, 0, ah(1));
  uitk('Sommige paren spreken af dat je op 5-niveau en hoger altijd de aas speelt', {ak5:'A', leadAK:'K'}, 0, ah(0), 5); uitk('Sommige paren spreken af dat je op 5-niveau en hoger altijd de aas speelt', {ak5:'=', leadAK:'K'}, 0, ah(1), 5);
  uitk('Tegen een troefcontract is een serie van twee hoge kaarten al genoeg: de heer van H V, de vrouw van V B.', {lp:{serie:'top'}}, 0, (L, R)=>hv(L, R) || L.length>2 && R[0]===12 && R[1]===11 ? L[0] : undefined);
  uitk('Rusinow: van een serie hoge kaarten kom je uit met de tweede: de heer van A H, de vrouw van H V, de boer van V B.', {lp:{serie:'rus'}, leadAK:'K'}, 0, (L, R)=>hv(L, R) || L.length>2 && R[0]===12 && R[1]===11 ? L[1] : ah(1)(L, R));
  // de losse beweringen die geen bod zijn: kansen, nagerekend in theorie.js
  // --- v900 ---
  { const kp = h=>h.hcp+h.len.reduce((t, l)=>t+Math.max(0, 3-l), 0);
  r('Heeft partner al Stayman of een transfer geboden en komen zij daarna, dan blijft zijn bod gewoon gelden.', '1D 1N pas 2H X', h=>bal(h) && tus(h.hcp, 15, 17) && h.len[S]>=2 && h.len[S]<4 && stop(h, D), ['2S', '3S']);
  r('2SA met 10 of 11 punten en te weinig kaarten voor het strafdoublet, 3SA vanaf 12.', '1S X XX pas pas 2D', h=>tus(h.hcp, 10, 11) && h.len[D]===2 && stop(h, D) && h.len[S]<=2 && h.len[H]===4, ['2N']);
  r('Het is nooit een echte kleur, dus de openaar past niet: hij gaat terug naar de troefkleur.', '1S 2H 4H pas', h=>h.len[S]===5 && tus(h.hcp, 12, 15) && mx(h)===5, ['4S']);
  r('antwoordt rechts 1SA, dan doubleer je met 12 of meer punten, hooguit twee kaarten in hun kleur en minstens drie in elke andere kleur.', '1C pas 1N', h=>tus(h.hcp, 12, 15) && h.len[C]<=2 && h.len[S]>=3 && h.len[H]>=3 && h.len[D]>=3 && mx(h)<6 && !(h.len[S]===5 && h.len[H]===5), ['X']);
  r('dan toont 2 in hun kleur ook hier de hoge kleuren, minstens 5-5, vanaf 8 punten.', '1D pas 1N', h=>tus(h.hcp, 8, 14) && h.len[S]===5 && h.len[H]===5, ['2D'], {kaart:['uppercue']});
  r('mag het doublet ook met precies drie kaarten in hun kleur, als je vier kaarten in de andere hoge kleur hebt en 11 of meer punten.', '1S pas pas', h=>tus(h.hcp, 11, 14) && h.len[S]===3 && h.len[H]===4 && h.len[D]===3 && !stop(h, S), ['X']);
  r('dan vraag je met een vijfkaart en 18 of meer punten azen met 4SA.', '1D pas 1S pas 2S pas', h=>h.len[S]===5 && kp(h)>=18 && h.hcp<=18 && h.len[H]<4 && h.len[D]<4 && h.len[C]<5, ['4N']);
  r('dan bied je met 18 of meer punten, korte kleuren meegeteld, meteen de manche.', '1S 2H 2S 3H', h=>tus(h.len[S], 5, 6) && h.len[H]<=2 && kp(h)>=18 && h.hcp<=17, ['4S']); }
  // --- v899: per keuze van de systeemkaart een zin die de robot naspeelt (afvinklijst). opt = de kaart (kaart/zonder) is zelf de keuze ---
  const tus4 = (h, i)=>h.len.every((n, j)=>j===i || n<=3), t3 = (h, i)=>hon(h, i, 12), so = h=>[...h.len].sort((a, b)=>b-a).join(''), hrn = (h, t)=>h.suits.filter((x, i)=>i!==t && x.includes(13)).length, W2 = ['zwak2a', 'zwak2h', 'muiderberg', 'multi', 'benji', 'acol2'], anders = (...k)=>W2.filter(x=>!k.includes(x)), MJ = [0, 1];
  // openen
  r('Met 4-4 open je 1♣ (te kiezen op de systeemkaart), met 3-3 open je 1♣.', '', h=>tus(h.hcp, 12, 14) && geen5(h) && h.len[D]===4 && h.len[C]===4, ['1C'], {st:{m44:'laag'}});
  r('met 15–17 punten open je ook 1SA met 5-4-2-2 en een vijfkaart in een lage kleur.', '', h=>tus(h.hcp, 15, 17) && so(h)==='5422' && geen5(h), ['1N'], {st:{nt1s:'5422'}});
  r('Of met 4-4-4-1 of 5-4-3-1, als de singleton een aas, heer, vrouw of boer is.', '', h=>tus(h.hcp, 15, 17) && /^(4441|5431)$/.test(so(h)) && geen5(h) && h.suits[h.len.indexOf(1)][0]>=11, ['1N'], {st:{nt1s:'single'}});
  r('Of je spreekt allebei af.', '', h=>tus(h.hcp, 15, 17) && geen5(h) && (so(h)==='5422' || /^(4441|5431)$/.test(so(h)) && h.suits[h.len.indexOf(1)][0]>=11), ['1N'], {st:{nt1s:'beide'}});
  const w5 = h=>tus(h.hcp, 6, 9) && MJ.some(i=>h.len[i]===5 && t3(h, i)>=2 && h.len[1-i]<=3) && mx(h)===5, w6 = h=>tus(h.hcp, 6, 9) && MJ.some(i=>h.len[i]===6 && t3(h, i)===0 && h.len[1-i]<=3) && mx(h)===6, w2h = h=>['2'+(h.len[S]===mx(h) ? 'S' : 'H')];
  r('Ook met een goede vijfkaart: twee van aas, heer en vrouw en 6–9 punten.', 'pas pas', h=>w5(h) && h.hcp+top2(h)<20 && !(h.len[S]===5 && h.len[H]===5), w2h, {st:{w2pos:'vijf'}});
  r('Ook met een mindere kleur: een zeskaart zonder aas, heer of vrouw.', 'pas pas', h=>w6(h) && h.hcp+top2(h)<20, w2h, {st:{w2pos:'kleur'}});
  r('Ook met een mindere kleur: een zeskaart zonder aas, heer of vrouw. Of allebei.', 'pas pas', h=>(w5(h) || w6(h)) && h.hcp+top2(h)<20 && !(h.len[S]===5 && h.len[H]===5), w2h, {st:{w2pos:'beide'}});
  r('met 15–17 punten en een evenwichtige hand open je ook 1SA als je een vijfkaart harten of schoppen hebt.', '', h=>tus(h.hcp, 15, 17) && bal(h) && !geen5(h), ['1N'], {st:{nt5:true}});
  r('met een minimum je kleur herhalen, met een maximum een bijkleur bieden waarin je aas of heer hebt, en anders 3SA.', '2H pas 2N pas', h=>tus(h.hcp, 6, 8), ['3H'], {st:{w2:'feature'}, kaart:['zwak2h']});
  r('met een minimum je kleur herhalen, met een maximum een bijkleur bieden waarin je aas of heer hebt, en anders 3SA.', '2H pas 2N pas', h=>tus(h.hcp, 9, 10) && h.suits[S][0]!==13 && h.suits[S][0]!==14, h=>[D, C].filter(i=>h.suits[i][0]>=13).map(i=>'3'+'SHDC'[i]).concat([D, C].some(i=>h.suits[i][0]>=13) ? [] : ['3N']), {st:{w2:'feature'}, kaart:['zwak2h']});
  r('met een minimum je kleur herhalen, met een maximum je singleton of renonce bieden, en zonder korte kleur 3SA.', '2H pas 2N pas', h=>tus(h.hcp, 9, 10), h=>[S, D, C].some(i=>h.len[i]<=1) ? [S, D, C].filter(i=>h.len[i]<=1).map(i=>'3'+'SHDC'[i]) : ['3N'], {st:{w2:'kort'}, kaart:['zwak2h']});
  const mk = h=>MJ.some(i=>h.len[i]===5 && t3(h, i)>=2 && h.len[1-i]<=3) && tus(h.hcp, 7, 9) && h.hcp+top2(h)<20, lk = h=>Math.max(h.len[D], h.len[C]);
  r('Altijd 5-4 genoeg: een vierkaart in een lage kleur mag altijd.', '', h=>mk(h) && lk(h)===4 && h.len[D]!==h.len[C], h=>['2'+(h.len[S]===5 ? 'S' : 'H')], {st:{muidl:'54'}, kaart:['muiderberg'], zonder:anders('muiderberg')});
  r('Altijd 5-5: ook in de lage kleur heb je een vijfkaart.', '', h=>mk(h) && lk(h)===5 && [D, C].some(i=>h.len[i]===5 && hon(h, i, 10)>=1), h=>['2'+(h.len[S]===5 ? 'S' : 'H')], {st:{muidl:'55'}, kaart:['muiderberg'], zonder:anders('muiderberg')});
  r('Altijd 5-5: ook in de lage kleur heb je een vijfkaart.', '', h=>mk(h) && lk(h)===4, ['pas'], {st:{muidl:'55'}, kaart:['muiderberg'], zonder:anders('muiderberg')});
  r('Minimum of maximum: 3♣ en 3♦ tonen die kleur met een minimum, 3♥ toont klaveren en 3♠ ruiten met een maximum.', '2H pas 2N pas', h=>h.len[D]!==h.len[C] && lk(h)>=4, h=>{ const c = h.len[C]>h.len[D]; return [h.hcp<=7 ? (c ? '3C' : '3D') : c ? '3H' : '3S']; }, {st:{muid:'minmax', muidl:'54'}, kaart:['muiderberg'], zonder:anders('muiderberg')});
  r('Vier- of vijfkaart: 3♣ en 3♦ tonen een vierkaart, 3♥ een vijfkaart klaveren en 3♠ een vijfkaart ruiten.', '2H pas 2N pas', h=>h.len[D]!==h.len[C] && lk(h)>=4, h=>{ const c = h.len[C]>h.len[D]; return [lk(h)===4 ? (c ? '3C' : '3D') : c ? '3H' : '3S']; }, {st:{muid:'lengte', muidl:'54'}, kaart:['muiderberg'], zonder:anders('muiderberg')});
  r('In klassiek Acol is ook 2♦ zo’n sterke opening, met ruiten.', '', h=>tus(h.hcp, 18, 21) && h.len[D]>=6 && h.len[D]<9 && t3(h, D)===3 && geen4(h) && h.len[C]<=3, ['2D'], {st:{acold:true, d2:'zwak'}, kaart:['acol2'], zonder:anders('acol2')});
  r('of met 22–23 punten evenwichtig', '', h=>tus(h.hcp, 22, 23) && bal(h) && geen5(h), ['2D'], {st:{d2:'multib', multi:true}, kaart:['multi'], zonder:anders('multi')});
  r('alles blijft gelden, pas = geen voorkeur, of redoublet = geen voorkeur.', '2D X', h=>h.len[S]===3 && h.len[H]===3 && h.len[D]<=4 && h.hcp<=9, ['pas'], {st:{d2:'multi', multi:true, mux:'pc'}, kaart:['multi'], zonder:anders('multi')});
  r('alles blijft gelden, pas = geen voorkeur, of redoublet = geen voorkeur.', '2D X', h=>h.len[S]===3 && h.len[H]===3 && h.len[D]<=4 && h.hcp<=9, ['XX'], {st:{d2:'multi', multi:true, mux:'xx'}, kaart:['multi'], zonder:anders('multi')});
  r('Gewone Benjamin: 2♣ is sterk voor één ronde, 2♦ is mancheforcing.', '', h=>h.hcp>=24, ['2D'], {st:{d2:'benji', benr:false}, kaart:['benji'], zonder:['zwak2a', 'multi']});
  r('Bij Reversed Benjamin is het andersom.', '', h=>h.hcp>=24, ['2C'], {st:{d2:'benji', benr:true}, kaart:['benji'], zonder:['zwak2a', 'multi']});
  r('dan mag het ook zonder tophonneurs.', '2C pas', h=>tus(h.hcp, 8, 11) && MJ.some(i=>h.len[i]===5 && t3(h, i)<=1) && mx(h)===5 && h.len.filter(n=>n===5).length===1, h=>[h.len[S]===5 ? '2S' : '2H'], {st:{c2p:'any'}});
  r('Een opening van 2SA kan ook 20–21 of 21–23 punten beloven (in te stellen).', '', h=>tus(h.hcp, 21, 23) && bal(h) && geen5(h), ['2N'], {st:{n2:'2123'}});
  r('Een opening van 2SA kan ook 20–21 of 21–23 punten beloven (in te stellen).', '', h=>tus(h.hcp, 20, 21) && bal(h) && geen5(h), ['2N'], {st:{n2:'2021'}});
  r('Met 21–22 punten evenwichtig open je direct 2SA.', '', h=>tus(h.hcp, 21, 22) && bal(h) && geen5(h), ['2N'], {st:{d2:'benji', bens:'acol'}, kaart:['benji'], zonder:['zwak2a', 'multi']});
  r('en 2SA is 20–21.', '', h=>tus(h.hcp, 20, 21) && bal(h) && geen5(h), ['2N'], {st:{d2:'benji', bens:'sef'}, kaart:['benji'], zonder:['zwak2a', 'multi']});
  r('Een opening van 3SA belooft een dichte zevenkaart in klaveren of ruiten (aas, heer en vrouw bovenaan) en geen aas of heer daarnaast.', '', h=>[D, C].some(i=>h.len[i]===7 && t3(h, i)===3 && h.suits.every((x, j)=>j===i || !(x[0]>=13)) && tus4(h, i)), ['3N'], {kaart:['gambling']});
  const kl8 = (h, L)=>L.find(i=>h.len[i]===8 && t3(h, i)>=2), z8 = (h, L)=>kl8(h, L)!==undefined && tus(h.hcp, 5, 9) && tus4(h, kl8(h, L)) && h.hcp+top2(h)<20 && ![D, C].some(i=>h.len[i]>=7 && t3(h, i)===3);
  r('3 in een kleur met een zevenkaart, 4 in een kleur met een achtkaart, met 5–10 punten: als je niet mag openen.', '', h=>z8(h, [S, H]), h=>['4'+'SHDC'[kl8(h, [S, H])]], {kaart:['o:3x', 'o:4x'], opt:1});
  r('dan open je ook met een achtkaart op 3-niveau.', '', h=>z8(h, [S, H, D, C]), h=>['3'+'SHDC'[kl8(h, [S, H, D, C])]], {kaart:['o:3x'], zonder:['o:4x'], opt:1});
  r('3 in een kleur met een zevenkaart, 4 in een kleur met een achtkaart, met 5–10 punten: als je niet mag openen.', '', h=>z8(h, [D, C]), h=>['4'+'SHDC'[kl8(h, [D, C])]], {st:{pre5:false}});
  r('met een achtkaart klaveren of ruiten en 5–10 punten open je 5♣ of 5♦.', '', h=>z8(h, [D, C]), h=>['5'+'SHDC'[kl8(h, [D, C])]], {st:{pre5:true}});
  // antwoorden
  const t2 = {kaart:['twee1'], zonder:['bijbod', 'inverted']};
  r('Na 1♦ kies je of 2♣ ook mancheforcing is, of 10 punten of meer belooft.', '1D pas', h=>tus(h.hcp, 10, 11) && h.len[C]>=5 && geen4(h) && h.len[D]<=3 && mx(h)<7, ['2C'], Object.assign({st:{t1d:'tien'}}, t2));
  r('Na 1♦ kies je of 2♣ ook mancheforcing is, of 10 punten of meer belooft.', '1D pas', h=>tus(h.hcp, 13, 15) && h.len[C]>=5 && geen4(h) && h.len[D]<=3 && mx(h)<7, ['2C'], Object.assign({st:{t1d:'gf'}}, t2));
  const bg = (h, a, b)=>h.len[H]===4 && h.len[S]<4 && tus(h.hcp, a, b) && bal(h), BG = {kaart:['bergen'], zonder:['jac2n', 'splinter']};
  r('3♣: vierkaart steun met 7–9 punten. 3♦: vierkaart steun met 10–12 punten, een uitnodiging.', '1H pas', h=>bg(h, 7, 8), ['3C'], Object.assign({st:{bergr:false}}, BG));
  r('3♣: vierkaart steun met 7–9 punten. 3♦: vierkaart steun met 10–12 punten, een uitnodiging.', '1H pas', h=>bg(h, 10, 11), ['3D'], Object.assign({st:{bergr:false}}, BG));
  r('Bij Reverse Bergen zijn die twee omgedraaid.', '1H pas', h=>bg(h, 7, 8), ['3D'], Object.assign({st:{bergr:true}}, BG));
  r('Bij Reverse Bergen zijn die twee omgedraaid.', '1H pas', h=>bg(h, 10, 11), ['3C'], Object.assign({st:{bergr:true}}, BG));
  r('Sprong in een nieuwe kleur: 16 of meer punten met een goede vijfkaart of langer (twee van de drie tophonneurs).', '1C pas', h=>tus(h.hcp, 16, 18) && h.len[H]===6 && t3(h, H)>=2 && h.len[S]<4 && h.len[C]<4 && h.len[D]<4, ['2H'], {st:{jsr:'sterk'}, zonder:['bergen']});
  r('een goede zeskaart en 3–6 punten, om te spelen.', '1C pas', h=>tus(h.hcp, 4, 6) && h.len[H]===6 && t3(h, H)>=2 && h.len[S]<4 && h.len[C]<=2, ['2H'], {st:{jsr:'zwak'}, zonder:['bergen']});
  r('Er is ook een variant waarin je alleen met een zevenkaart zwak springt, direct naar 3-niveau; een zeskaart met 0–5 punten past dan.', '1C pas', h=>tus(h.hcp, 4, 6) && h.len[H]===7 && t3(h, H)>=2 && h.len[S]<4 && h.len[C]<=2, ['3H'], {st:{jsr:'zwak7'}, zonder:['bergen']});
  r('Er is ook een variant waarin je alleen met een zevenkaart zwak springt, direct naar 3-niveau; een zeskaart met 0–5 punten past dan.', '1D pas', h=>h.hcp<=4 && h.len[H]===6 && h.len[S]<4 && h.len[D]<4, ['pas'], {st:{jsr:'zwak7'}, zonder:['bergen']});
  const v4 = (h, a, b)=>tus(h.hcp, a, b) && h.len[H]===5 && h.len[S]<=3 && h.len[C]<=3 && h.len[D]<=4 && !stop(h, D) && !h.suits[D].includes(11);
  r('Je stelt in of de vierde kleur mancheforcing is (12 of meer punten) of al vanaf een uitnodiging (11 of meer).', '1C pas 1H pas 1S pas', h=>v4(h, 13, 15), ['2D'], {st:{fkf:'gf'}, kaart:['vierde']});
  r('Je stelt in of de vierde kleur mancheforcing is (12 of meer punten) of al vanaf een uitnodiging (11 of meer).', '1C pas 1H pas 1S pas', h=>v4(h, 11, 15), ['2D'], {st:{fkf:'inv'}, kaart:['vierde']});
  r('Hij heeft een vijfkaart harten met twee schoppen', '1S pas 1N pas 2C pas', h=>h.len[H]===5 && h.len[S]===2 && tus(h.hcp, 6, 10), ['2D'], {kaart:['twee1', 'bart'], zonder:['bijbod', 'gazzilli']});
  r('een gewone opening met een vierkaart of langer in klaveren, óf elke hand vanaf 16 punten.', '1S pas 1N pas', h=>tus(h.hcp, 17, 19), ['2C'], {kaart:['gazzilli'], zonder:['bart']});
  r('De openaar herhaalt zijn kleur (2♥ of 2♠) met een lichte opening; daar past de antwoorder op. Met een volwaardige opening biedt hij 2♦.', 'pas pas 1S pas 2C pas', h=>h.hcp<=11 && h.len[S]===5 && mx(h)===5, ['2S'], {st:{drury:'omgekeerd'}, kaart:['drury']});
  r('De openaar biedt 2♦ met een lichte opening; de antwoorder biedt dan 2 in de troefkleur en daar blijft het bij.', 'pas pas 1S pas 2C pas', h=>h.hcp<=11 && h.len[S]===5 && mx(h)===5, ['2D'], {st:{drury:'klassiek'}, kaart:['drury']});
  // slem
  const RK = {kaart:['rkcb'], zonder:['blackwood', 'bergen']};
  r('Aantal heren: 6♣ geen, 6♦ één, 6♥ twee.', '1S pas 3S pas 4N pas 5C pas 5N pas', h=>h.len[S]===4, h=>[['6C', '6D', '6H', '6S'][hrn(h, S)]], Object.assign({st:{rkh:'aantal', rkc:'1430'}}, RK));
  r('Specifieke heren: je biedt de laagste kleur waarin je een heer hebt. Heb je geen heer buiten troef, dan bied je 6 in troef.', '1S pas 3S pas 4N pas 5C pas 5N pas', h=>h.len[S]===4, h=>{ const i = [C, D, H].find(i=>h.suits[i].includes(13)); return ['6'+(i===undefined ? 'S' : 'SHDC'[i])]; }, Object.assign({st:{rkh:'spec', rkc:'1430'}}, RK));
  r('De antwoorden gaan in stapjes vanaf dat bod: geen of vier, één, twee, drie.', '1S pas 3S pas 4N pas 5C pas 5D pas', h=>h.len[S]===4, h=>[['5H', '5S', '5N', '6C'][h.suits.filter(x=>x.includes(13)).length%4]], {st:{heren:'stroom'}, kaart:['blackwood'], zonder:['rkcb', 'bergen']});
  r('eerste stap 1 of 4, tweede stap 0 of 3, derde stap 2 zonder troefvrouw, vierde stap 2 met troefvrouw.', '1S pas 3S pas 5D pas', h=>h.len[S]===4, h=>{ const k = sleutel(h, S)-(h.suits[D][0]===14 ? 1 : 0); return [k===1 || k===4 ? '5H' : k===0 || k===3 ? '5S' : h.suits[S].includes(12) ? '6C' : '5N']; }, {st:{rkc:'1430'}, kaart:['rkcb', 'exclusion'], zonder:['blackwood', 'bergen'], opt:1});
  r('Partner biedt 7 in troef met twee van de drie. Met één of geen biedt hij 6 in troef.', '1S pas 5N pas', h=>h.len[S]>=5, h=>[t3(h, S)>=2 ? '7S' : '6S'], {kaart:['gsf'], opt:1});
  const ctl = (h, i, a)=>h.suits[i][0]===14 || h.len[i]===0 || !a && (h.suits[i][0]===13 || h.len[i]===1), zwH = h=>!ctl(h, H) && h.len[H]>=2;
  r('Bied eerst je goedkoopste controle en kijk of partner de rest heeft.', '1S pas 3S pas', h=>tus(h.hcp, 18, 20) && h.len[S]===5 && zwH(h) && ctl(h, C), ['4C'], {st:{ctrl:'gemengd'}, kaart:['controle', 'rkcb'], zonder:['blackwood', 'bergen'], opt:1});
  r('in de eerste ronde telt alleen een aas of renonce.', '1S pas 3S pas', h=>tus(h.hcp, 18, 20) && h.len[S]===5 && zwH(h) && !ctl(h, C, 1), ['niet', '4C'], {st:{ctrl:'klassiek'}, kaart:['controle', 'rkcb'], zonder:['blackwood', 'bergen']});
  r('zij bieden een kleur: doublet = 0, pas = 1, het eerstvolgende bod = 2, het bod daarna = 3.', '1S pas 3S pas 4N 5C', h=>h.len[S]===4, h=>[['X', 'pas', '5D', '5H'][sleutel(h, S)%4]], {st:{dopv:'dopi'}, kaart:['dopi', 'rkcb'], zonder:['blackwood', 'bergen'], opt:1});
  r('doublet = een even aantal (0, 2 of 4), pas = een oneven aantal (1 of 3).', '1S pas 3S pas 4N 5H', h=>h.len[S]===4, h=>[sleutel(h, S)%2 ? 'pas' : 'X'], {st:{dopv:'depo'}, kaart:['dopi', 'rkcb'], zonder:['blackwood', 'bergen']});
  // na 1SA
  const LN = ['landy', 'dont', 'cappelletti', 'mlandy'], h5 = h=>h.len[H]===5 && h.len[S]<4 && h.hcp<=5 && h.len[C]<5 && h.len[D]<5;
  r('Biedt de tegenpartij 2♣ (echt) op jullie 1SA, dan blijft alles gelden: het doublet neemt de plaats in van jullie 2♣', '1N 2C', h=>h.len[H]===5 && h.len[S]<4 && tus(h.hcp, 10, 13), ['2D'], {st:{nt2c:'geldt'}, zonder:LN});
  r('Biedt de tegenpartij 2♣ (echt) op jullie 1SA, dan vervallen Stayman en Jacoby: een nieuwe kleur is dan echt.', '1N 2C', h5, ['2H', 'pas'], {st:{nt2c:'vervalt'}, zonder:LN});
  r('Is hun 2♣ een conventie, zoals Landy (beide hoge kleuren), dan blijft bij jullie ook alles gelden: doublet is jullie 2♣ en 2♦ en 2♥ blijven Jacoby.', '1N 2C', h=>h.len[H]===5 && h.len[S]<4 && tus(h.hcp, 10, 13), ['2D'], {st:{nt2k:'geldt'}, kaart:['landy']});
  r('Is hun 2♣ een conventie, zoals Landy (beide hoge kleuren), dan vervallen Stayman en Jacoby: een nieuwe kleur is dan echt.', '1N 2C', h=>h.len[D]>=6 && geen4(h) && h.hcp<=6, ['2D'], {st:{nt2k:'vervalt'}, kaart:['landy']});
  r('2SA is kunstmatig: partner moet 3♣ bieden. Daarna: pas met klaveren', '1N 2S', h=>h.len[C]===6 && mx(h)===6 && h.len[D]<5 && h.len[H]<4 && h.len[S]<4 && h.hcp<=6, ['2N'], {kaart:['lebensohl'], zonder:['rubensohl', 'ntnat']});
  r('2SA toont klaveren, 3♣ ruiten, 3♦ harten, 3♥ schoppen.', '1N 2S', h=>h.len[H]>=5 && tus(h.hcp, 10, 13), ['3D'], {kaart:['rubensohl'], zonder:['lebensohl', 'ntnat']});
  r('dat toont de ongeboden hoge kleur(en) met te weinig voor de manche.', '1N 2S', h=>h.len[H]===4 && tus(h.hcp, 7, 8) && mx(h)<=4 && h.len[S]<=2, ['X'], {st:{rubd:'neg'}, kaart:['rubensohl'], zonder:['lebensohl', 'ntnat']});
  r('Standaard: zwak of met manchekracht.', '1N 2S', h=>h.len[H]>=6 && h.hcp<=5 && mx(h)===h.len[H], ['3D'], {st:{rubm:'pec'}, kaart:['rubensohl'], zonder:['lebensohl', 'ntnat']});
  r('De andere keuze: vanaf een uitnodiging (8 punten of meer)', '1N 2S', h=>h.len[H]>=5 && h.hcp===8 && mx(h)===h.len[H], ['3D'], {st:{rubm:'inv'}, kaart:['rubensohl'], zonder:['lebensohl', 'ntnat']});
  r('redoublet toont klaveren, 2♣ ruiten, 2♦ harten, 2♥ schoppen.', '1N X', h=>MJ.some(i=>h.len[i]>=6) && h.hcp<=6 && h.len.filter(n=>n>=5).length===1, h=>[h.len[S]>=6 ? '2H' : '2D'], {st:{rux:'tr'}, kaart:['rubensohl', 'landy'], zonder:['lebensohl', 'ntnat', 'ntx', 'dont', 'cappelletti', 'mlandy']});
  r('DONT-stijl: redoublet = één lange kleur; partner biedt 2♣ en jij past of verbetert.', '1N X', h=>[H, D, C].some(i=>h.len[i]>=6) && h.hcp<=6 && h.len.filter(n=>n>=4).length===1, ['XX'], {st:{ntxv:'dont'}, kaart:['ntx', 'landy'], zonder:['rubensohl', 'dont', 'cappelletti', 'mlandy']});
  r('Natuurlijk: 2♣, 2♦, 2♥ of 2♠ = een vijfkaart, om te spelen.', '1N X', h=>[S, H].some(i=>h.len[i]>=5) && h.hcp<=6 && h.len.filter(n=>n>=5).length===1, h=>[h.len[S]>=5 ? '2S' : '2H'], {st:{ntxv:'nat'}, kaart:['ntx', 'landy'], zonder:['rubensohl', 'dont', 'cappelletti', 'mlandy']});
  // tegen hen
  r('Tot en met welk volgbod het doublet negatief is, stel je in: tot en met 2♠, 3♠ of 4♠.', '1C 3H', h=>h.len[S]===4 && h.hcp===10 && h.len[H]<=2 && h.len[C]<=3 && !stop(h, H), ['niet', 'X'], {st:{ndl:'2S'}, kaart:['negatief']});
  r('Op 3-niveau heb je er 10 punten voor nodig, op 4-niveau 12.', '1C 3H', h=>h.len[S]===4 && tus(h.hcp, 10, 12) && h.len[H]<=2 && h.len[C]<=3 && !stop(h, H), ['X'], {st:{ndl:'3S'}, kaart:['negatief']});
  r('Op 3-niveau heb je er 10 punten voor nodig, op 4-niveau 12.', '1C 4H', h=>h.len[S]===4 && tus(h.hcp, 12, 15) && h.len[H]<=2 && h.len[C]<=3, ['X'], {st:{ndl:'4S'}, kaart:['negatief']});
  r('ook na 4♣, 4♦ en 4♥ vraag je partner een kleur te kiezen, vooral 4♠.', '4H', h=>h.len[S]===4 && h.len[H]<=1 && h.len[D]>=3 && h.len[C]>=3 && tus(h.hcp, 15, 18) && mx(h)<=5, ['X'], {st:{tdl:'4H'}});
  r('met vier kaarten en twee honneurs in hun kleur vanaf 12 punten, of met elke hand vanaf 17.', '3H', h=>h.len[H]>=4 && hon(h, H, 10)>=2 && tus(h.hcp, 12, 15) && h.len[S]<5 && mx(h)<6, ['X'], {st:{tdl:'2S'}});
  r('Spelen jullie het intermediate sprongvolgbod, dan belooft de sprong een goede zeskaart en 11–15 punten.', '1C', h=>h.len[H]===6 && t3(h, H)>=2 && tus(h.hcp, 11, 14) && h.len[S]<4 && h.len[D]<5 && h.len[C]<4, ['2H'], {st:{jov:'inter'}});
  r('8 troeven: 2-niveau. 9 troeven: 3-niveau. 10 troeven: 4-niveau.', '1S 2H', h=>h.len[S]===4 && tus(h.hcp, 4, 7) && h.len[H]>=2 && h.len.every(n=>n>=2), ['3S'], {kaart:['wet'], opt:1});
  r('Unusual 2SA: toont de twee laagste ongeboden kleuren.', '1S', h=>h.len[D]===5 && h.len[C]===5 && [D, C].every(i=>hon(h, i, 10)>=2) && [D, C].reduce((a, i)=>a+h.suits[i].filter(x=>x>10).reduce((q, x)=>q+x-10, 0), 0)===10 && h.hcp<=11, ['2N'], {kaart:['unusual']});
  const lm = h=>h.len[S]===5 && Math.max(h.len[D], h.len[C])===5 && [S, h.len[D]===5 ? D : C].every(i=>hon(h, i, 10)>=2) && tus(h.hcp, 15, 18), lb = h=>['4'+(h.len[D]===5 ? 'D' : 'C')];
  r('Na 2♥ of 2♠: 4♣ toont klaveren met de andere hoge kleur, 4♦ ruiten met de andere hoge kleur.', '2H', lm, lb, {st:{lm3:false}, kaart:['leaping']});
  r('De tegenpartij opent zwak op 2-niveau en jij hebt een sterk tweekleurenspel, minstens 5-5.', '3H', lm, ['niet', '4C', '4D'], {st:{lm3:false}, kaart:['leaping']});
  r('Je kunt afspreken dat het ook na een 3-opening geldt.', '3H', lm, lb, {st:{lm3:true}, kaart:['leaping']});
  r('een zwakke hand (0–7 punten) met een lange kleur die niet meer op 2-niveau kan.', '2S X pas', h=>h.hcp<=6 && [H, D, C].some(i=>h.len[i]>=5) && h.len[S]<=3 && h.len.filter(n=>n>=4).length===1, ['2N'], {kaart:['lebzw']});
  r('Met een zwakke hand (12–14 punten) bied je 2SA. Partner moet 3♣ bieden.', '1D pas 1S 2H', h=>(h.len[D]===6 || h.len[D]===7 && hon(h, D, 12)<2) && tus(h.hcp, 12, 14) && h.len[S]<=2 && h.len[H]<=3 && !(h.len[D]===7 && Math.min(...h.len)===0), ['2N'], {kaart:['goodbad'], zonder:['steundbl']});
  { const zw = h=>tus(h.hcp, 4, 5) && h.len[S]===5 && h.len[H]<=3 && h.len[D]<=4 && h.len[C]<=4, op = n=>h=>tus(h.hcp, 18, 19) && bal(h) && geen5(h) && h.len[S]===n && h.len[H]<=3 && h.len[D]<=4 && h.len[C]>=4;      // v940: Wolff sign-off
    r('Met een zwakke hand en een lange kleur kun je dan alleen passen.', '1C pas 1S pas 2N pas', zw, ['pas']);
    r('Met Wolff bied je 3♣ met 5 punten of minder en een vijfkaart of langer in je hoge kleur.', '1C pas 1S pas 2N pas', zw, ['3C'], {kaart:['wolff']});
    r('De openaar biedt 3 in jouw hoge kleur met een driekaart steun.', '1C pas 1S pas 2N pas 3C pas', op(3), ['3S'], {kaart:['wolff']});
    r('Zonder driekaart biedt hij verplicht 3♦.', '1C pas 1S pas 2N pas 3C pas', op(2), ['3D'], {kaart:['wolff']});
    r('Na 3♦ bied je 3 in je hoge kleur.', '1C pas 1S pas 2N pas 3C pas 3D pas', zw, ['3S'], {kaart:['wolff']});
    r('Dat is het eindcontract: de openaar past.', '1C pas 1S pas 2N pas 3C pas 3D pas 3S pas', op(2), ['pas'], {kaart:['wolff']}); }
  { const vl = h=>['3334', '2344', '2335'].includes([...h.len].sort().join('')) && geen5(h);      // v938: Kokish-relay
    r('2♥ van de openaar is dan een relay: echte harten, of een evenwichtige hand met 25 punten of meer.', '2C pas 2D pas', h=>vl(h) && tus(h.hcp, 25, 27), ['2H'], {kaart:['kokish']});
    r('Partner biedt verplicht 2♠.', '2C pas 2D pas 2H pas', h=>h.hcp<=7, ['2S'], {kaart:['kokish']});
    r('Daarna biedt de openaar 2SA met de evenwichtige hand van 25 of meer.', '2C pas 2D pas 2H pas 2S pas', h=>vl(h) && tus(h.hcp, 25, 27), ['2N'], {kaart:['kokish']});
    r('Met 23 of 24 punten evenwichtig biedt de openaar meteen 2SA.', '2C pas 2D pas', h=>vl(h) && tus(h.hcp, 23, 24), ['2N'], {kaart:['kokish']}); }
  { const dp = h=>h.len.reduce((a, n)=>a+Math.max(0, 3-n), 0), op = h=>h.len[S]>=5 && h.len[S]<=6 && h.len[H]<=2 && h.hcp>=13 && h.len.every((n, i)=>i===S || n<=4), st = h=>tus(h.hcp, 6, 9) && tus(h.len[S], 3, 4) && h.len[H]<=3 && mx(h)<=5;      // v936
    r('Je hebt 16 of 17 punten, je korte kleuren meegeteld (renonce 3, singleton 2, doubleton 1).', '1S 2H 2S 3H', h=>op(h) && tus(h.hcp+dp(h), 16, 17), ['X'], {kaart:['maxdbl']});
    r('Met 18 punten of meer bied je de manche zelf.', '1S 2H 2S 3H', h=>op(h) && h.hcp<=18 && tus(h.hcp+dp(h), 18, 20), ['4S'], {kaart:['maxdbl']});
    r('Partner antwoordt op het doublet: met 9 punten of meer, zijn korte kleuren meegeteld, biedt hij de manche.', '1S 2H 2S 3H X pas', h=>st(h) && h.hcp+dp(h)>=9, ['4S'], {kaart:['maxdbl']});
    r('Met minder biedt hij 3 in jullie kleur.', '1S 2H 2S 3H X pas', h=>st(h) && h.hcp+dp(h)<=8, ['3S'], {kaart:['maxdbl']}); }
  r('Na een lage kleur toont het beide hoge kleuren, 4-4.', '1D X 2D', h=>h.len[S]===4 && h.len[H]===4 && tus(h.hcp, 8, 10), ['X'], {kaart:['responsive']});
  r('Doublet: 13–15 punten en evenwichtig, óf 19 punten of meer met elke verdeling.', '2D', h=>bal(h) && geen5(h) && tus(h.hcp, 13, 15), ['X'], {st:{tmv:'bond'}, kaart:['tegenmulti'], multi:1});
  r('2♥ = kort in harten, 10–15. Doublet = kort in schoppen, 10–15, of 18+ met elke verdeling.', '2D', h=>h.len[H]<=1 && h.len[S]===4 && mx(h)<=5 && tus(h.hcp, 12, 15), ['2H'], {st:{tmv:'bergen'}, kaart:['tegenmulti'], multi:1});
  r('Redoubleert de tegenpartij, dan hoeft partner niet meer te bieden, maar met een vijfkaart doet hij het wel, ook zonder punten.', '1H X XX', h=>tus(h.hcp, 0, 5) && h.len[S]===5 && h.len[H]<=3 && mx(h)===5, ['1S']);
  r('Past partner toch, dan bied jij je beste kleur, ook op 3-niveau, tenzij je zelf hun troeven hebt.', '3S X XX pas pas', h=>h.len[S]<=2 && h.len[H]===5 && h.len[D]<=4 && h.len[C]<=4 && tus(h.hcp, 12, 16), ['4H']);
  // --- v903 ---
  { const kp = h=>h.hcp+h.len.reduce((t, l)=>t+Math.max(0, 3-l), 0);
  r('dus 4♣ is kunstmatig: vier harten mee, hooguit één klaveren en manchekracht.', '1D pas 1H pas', h=>h.len[H]===4 && h.len[C]===1 && h.suits[C][0]<13 && h.len[S]<4 && h.len[D]===5 && tus(kp(h), 18, 21), ['4C']);
  r('dan is de sprong naar 3 al een splinter: 1♣ – 1♠ – 3♦.', '1C pas 1S pas', h=>h.len[S]===4 && h.len[D]===1 && h.suits[D][0]<13 && h.len[C]===5 && tus(kp(h), 18, 21), ['3D']);
  r('De antwoorder vraagt azen met 12 of meer punten buiten zijn heer, vrouw en boer in de korte kleur', '1D pas 1H pas 4C pas', h=>h.len[H]===4 && h.len[S]<4 && tus(h.hcp, 13, 15) && h.len[C]>=2 && h.suits[C].every(x=>x<11 || x===14), ['4N']);
  r('Met minder biedt hij de manche, en dan past de openaar.', '1D pas 1H pas 4C pas', h=>h.len[H]===4 && h.len[S]<4 && tus(h.hcp, 6, 8) && mx(h)<6, ['4H']);
  r('De openaar past met een minimale 5-3-3-2 (tot en met 13 punten)', 'pas pas 1S pas 1N pas', h=>h.len[S]===5 && bal(h) && tus(h.hcp, 12, 13), ['pas'], {kaart:['twee1']});
  r('Met 4-5-2-2 en tot en met 13 punten past hij ook, want hij heeft geen kleur om te noemen.', 'pas pas 1H pas 1N pas', h=>h.len[S]===4 && h.len[H]===5 && h.len[D]===2 && tus(h.hcp, 12, 13), ['pas'], {kaart:['twee1']}); }
  // --- v910 ---
  { const kp = h=>h.hcp+h.len.reduce((t, l)=>t+Math.max(0, 3-l), 0);
  r('drie kaarten mee en 13–14 punten, of 18 of meer punten met steun.', '2S pas', h=>h.len[S]===3 && tus(h.hcp, 13, 14) && mx(h)<6 && h.len[H]<5, ['4S']);
  r('zoals 1♦ – (2♣) – doublet, dan spring je naar 3 vanaf 17 punten met de korte kleuren meegeteld.', '1D 2C X pas', h=>h.len[H]===4 && h.len[S]<4 && h.len[D]===5 && h.hcp<18 && tus(kp(h), 17, 19), ['3H']);
  r('Als openaar bied je 3 in jullie kleur met vier kaarten, als antwoorder met vijf: 1♣ – (1♥) – 2♣ – (2♥) – 3♣.', '1C 1H 2C 2H', h=>h.len[C]===4 && bal(h) && tus(h.hcp, 12, 14), ['3C']);
  r('Als openaar bied je 3 in jullie kleur met vier kaarten, als antwoorder met vijf: 1♣ – (1♥) – 2♣ – (2♥) – 3♣.', '1C 1H 2C 2H pas pas', h=>h.len[C]===5 && mx(h)===5 && h.len[H]<4 && h.len[S]<4 && tus(h.hcp, 6, 9), ['3C']);
  r('Volgen zij 1SA op partners opening, dan is je doublet voor straf, vanaf 9 punten.', '1H 1N', h=>bal(h) && h.len[H]<4 && tus(h.hcp, 9, 12), ['X']);
  r('Met 5–8 punten steun je partners hoge kleur op 2-niveau met drie kaarten mee', '1S 1N', h=>h.len[S]===3 && mx(h)<6 && tus(h.hcp, 5, 8), ['2S']);
  r('of je biedt een eigen zeskaart op 2-niveau: 1♥ – (1SA) – 2♠.', '1H 1N', h=>h.len[S]===6 && h.len[H]<3 && mx(h)===6 && tus(h.hcp, 5, 8), ['2S']);
  r('Partners lage kleur steun je met een vijfkaart en 5–7 punten.', '1D 1N', h=>h.len[D]===5 && mx(h)===5 && tus(h.hcp, 5, 7), ['2D']);
  r('Partner past, behalve met steun en 18 of meer punten, korte kleuren meegeteld.', '1H 1N 2S pas', h=>h.len[H]===5 && h.len[S]<3 && tus(h.hcp, 12, 17), ['pas']); }
  return {R, K}; })();
