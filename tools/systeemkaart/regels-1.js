// De systeemkaart als toetsbare regels (los van de code van de robot opgeschreven, naar de tekst op de afgedrukte kaart).
// Per regel: na = biedingen vóór de speler (de speler is steeds aan de beurt), als = handen waarvoor de regel geldt, moet = biedingen die de kaart dan toestaat.
// belooft: {bod: test}: biedt de robot dit bod, dan moet de hand aan de test voldoen, met welke hand dan ook.
// bij = voorwaarde: de regel geldt alleen als hij op de kaart van deze speler staat (st = state, on(k) = staat k op de kaart). Zo draait dezelfde toets op elke systeemkaart.
// L = lengtes [schoppen, harten, ruiten, klaveren], p = punten, sp = steunpunten (renonce 3, singleton 2, doubleton 1), hon(i, r) = kaarten in kleur i vanaf rang r.
window.SK = (() => {
  const S=0, H=1, D=2, C=3, K='SHDC';
  const hon=(h,i,r)=>h.suits[i].filter(x=>x>=r).length, sp=h=>h.hcp+h.len.reduce((a,n)=>a+(n===0?3:n===1?2:n===2?1:0),0);
  const bal=h=>{const s=[...h.len].sort((a,b)=>a-b);return s[0]>=2&&s[1]>=3&&s[3]<=5;};
  const mx=h=>Math.max(...h.len), mn=h=>Math.min(...h.len), top2=h=>{const s=[...h.len].sort((a,b)=>b-a);return s[0]+s[1];};
  const stop=(h,i)=>h.suits[i][0]===14||(h.suits[i][0]===13&&h.len[i]>=2)||(h.suits[i][0]===12&&h.len[i]>=3)||(h.suits[i][0]===11&&h.len[i]>=4);
  const tus=(x,a,b)=>x>=a&&x<=b, dicht=h=>[D,C].some(i=>h.len[i]>=7&&hon(h,i,12)===3);
  const st=()=>state, on=k=>onCardK(k), t21=()=>on('twee1'), wetSteun=()=>t21()&&state.t1r==='wet'&&!on('bergen'), n2=()=>[N2LO,N2HI], sa2=h=>bal(h)&&h.hcp>=n2()[0], sa1=h=>bal(h)&&tus(h.hcp,15,17)&&(NT5||Math.max(h.len[S],h.len[H])<5), afw=h=>nt1sV()!=='strikt'&&tus(h.hcp,15,17)&&(mn(h)===1||[...h.len].sort((a,b)=>b-a).join('')==='5422'), acl=h=>on('acol2')&&h.hcp>=16&&[S,H,D].some(i=>h.len[i]>=6), drie=h=>(D2==='drie'||D2==='multi3')&&h.hcp>=17&&mn(h)<=1&&mx(h)<=5, mtl=h=>D2==='multis'&&h.hcp>=20&&mx(h)>=6;
  const vijf=()=>BASE!=='4h', c2gewoon=()=>C2==='std'&&D2!=='benji', w2=i=>i===D?D2==='zwak'&&on('zwak2a'):BR.weak2()&&!MULTI&&!on('acol2'), kortK=()=>BASE==='5h2';
  const R=[]; const goed=(h,i)=>hon(h,i,12)>=2; const r=(blok, tekst, o)=>R.push(Object.assign({blok, tekst}, o));
  // voor een eigen pas: zet de speler en de tussenzittende tegenstander met pas ervoor
  const metPas = na => [na, 'pas pas '+na];
  // ---------- Openingen ----------
  const eerst=['', 'pas', 'pas pas'], echt2=()=>C2!=='sa'&&D2!=='benji'&&D2!=='multib', vier=['pas pas pas'], OP='Opening', p1=/^1[CDHS]$/;
  const zwak2=(h,i)=>h.len[i]===6&&tus(h.hcp,6,10)&&hon(h,i,10)>=2;
  r(OP,'1 klaveren: 12–21, vanaf 2 (of 3) kaarten, geen vijfkaart hoog',{bij:()=>vijf()&&c2gewoon(), na:[...eerst,...vier], als:h=>tus(h.hcp,12,21)&&h.len[S]<5&&h.len[H]<5&&h.len[D]<4&&h.len[C]>=(kortK()?2:3)&&!sa1(h)&&!sa2(h)&&!dicht(h)&&!afw(h)&&!drie(h)&&!mtl(h), moet:['1C'],
    belooft:{'1C':h=>h.len[C]>=(kortK()?2:3)&&h.hcp<=21&&(h.hcp>=12||h.hcp>=10)&&(h.len[S]<5&&h.len[H]<5||h.len[C]>Math.max(h.len[S],h.len[H]))}});
  r(OP,'1 ruiten: 12–21, vierkaart (of driekaart)',{bij:()=>vijf()&&c2gewoon(), na:[...eerst,...vier], als:h=>tus(h.hcp,12,21)&&h.len[S]<5&&h.len[H]<5&&h.len[D]>=4&&h.len[D]>h.len[C]&&!sa1(h)&&!sa2(h)&&!dicht(h)&&!afw(h)&&!acl(h)&&!drie(h)&&!mtl(h), moet:['1D'], belooft:{'1D':h=>h.len[D]>=(BASE==='5h3'?3:4)&&h.hcp<=21}});
  r(OP,'1 harten/schoppen: 12–21, vijfkaart',{bij:()=>vijf()&&c2gewoon(), na:[...eerst,...vier], als:h=>tus(h.hcp,12,21)&&Math.max(h.len[S],h.len[H])>=5&&Math.max(h.len[S],h.len[H])>=Math.max(h.len[D],h.len[C])&&!sa1(h)&&!sa2(h)&&!afw(h)&&!acl(h)&&!drie(h)&&!(D2==='flan'&&h.len[S]===4&&h.len[H]===5&&h.hcp<=15), moet:h=>[h.len[S]>=h.len[H]?'1S':'1H'], belooft:{'1H':h=>h.len[H]>=5&&h.hcp<=21,'1S':h=>h.len[S]>=5&&h.hcp<=21}});
  r(OP,'1SA: 15–17 evenwichtig, ook met vijfkaart hoog',{na:[...eerst,...vier], als:h=>sa1(h), moet:['1N'], belooft:{'1N':h=>tus(h.hcp,15,17)&&(nt1sV()!=='strikt'?mn(h)>=1:bal(h))&&(NT5||Math.max(h.len[S],h.len[H])<5)}});
  r(OP,'Lichte opening: wet van 20 (3e hand ook licht met een goede vijfkaart hoog)',{bij:()=>c2gewoon()&&!on('muiderberg')&&D2!=='flan', na:eerst, als:h=>tus(h.hcp,10,11)&&top2(h)+h.hcp>=20&&!dicht(h), moet:['1C','1D','1H','1S'], belooft:Object.fromEntries(['1C','1D','1H','1S'].map(b=>[b,(h,na)=>h.hcp>=12||(h.hcp>=10&&top2(h)+h.hcp>=20)||(na==='pas pas'&&h.hcp>=10&&[S,H].some(i=>h.len[i]>=5&&goed(h,i)))]))});
  r(OP,'Lichte opening 4e hand: wet van 15',{bij:()=>c2gewoon()&&!on('muiderberg')&&D2!=='flan', na:vier, als:h=>tus(h.hcp,10,11)&&h.hcp+h.len[S]>=15&&mx(h)<=6&&!zwak2(h,S)&&!zwak2(h,H)&&!zwak2(h,D), moet:['1C','1D','1H','1S'], belooft:Object.fromEntries(['1C','1D','1H','1S'].map(b=>[b,h=>h.hcp>=12||h.hcp+h.len[S]>=15]))});
  r(OP,'2 klaveren: sterk, boven de 2SA-opening (23+)',{bij:c2gewoon, na:[...eerst,...vier], als:h=>h.hcp>=(bal(h)?n2()[1]+1:23)&&!drie(h)&&!(D2==='multib'&&bal(h)&&h.hcp<=23), moet:['2C'], belooft:{'2C':h=>h.hcp>=23||(h.hcp>=n2()[1]+1&&bal(h))||(h.hcp>=19&&!bal(h)&&mx(h)>=5)||h.hcp===22}});
  const w2ok=(h,i,kw)=>h.len[i]===6&&tus(h.hcp,6,10)&&(kw?hon(h,i,12)>=2||hon(h,i,10)>=3:hon(h,i,10)>=2);
  for(const kw of [false,true]) r(OP,'2 ruiten/harten/schoppen: zwak, zeskaart, 6–10, '+(kw?'kwetsbaar 2 van AHV':'2 van AHVB10'),{kw, bij:()=>w2(S)||w2(D), na:['','pas'], als:h=>{const i=[S,H,D].find(i=>h.len[i]===6);return i!==undefined&&w2(i)&&tus(h.hcp,6,9)&&(kw?hon(h,i,12)>=2:hon(h,i,10)>=2)&&hon(h,i,12)>=1&&![S,H].some(j=>j!==i&&h.len[j]>=4)&&h.suits.filter((x,j)=>j!==i&&x[0]===14).length===0&&h.suits.reduce((a,x,j)=>a+(j===i?0:x.reduce((t,q)=>t+Math.max(0,q-10),0)),0)<=3&&h.hcp+top2(h)<20;}, moet:h=>['2'+K[[S,H,D].find(i=>h.len[i]===6)]],
    belooft:Object.fromEntries([D,H,S].map(i=>['2'+K[i],h=>!w2(i)||w2ok(h,i,kw)]))});
  r(OP,'2SA: 20–22 (of 20–21, 21–23) evenwichtig',{bij:()=>c2gewoon()&&D2!=='multib', na:[...eerst,...vier], als:h=>bal(h)&&tus(h.hcp,...n2()), moet:['2N'], belooft:{'2N':h=>(bal(h)||semi2N(h))&&tus(h.hcp,...n2())}});
  r(OP,'3SA: Gambling, dichte zevenkaart laag',{bij:()=>on('gambling'), na:eerst, als:h=>[D,C].some(i=>h.len[i]===7&&hon(h,i,12)===3&&[0,1,2,3].every(j=>j===i||(h.len[j]<=3&&!(h.suits[j][0]>=13))))&&h.hcp<=12, moet:['3N'], belooft:{'3N':h=>dicht(h)}});
  for(const kw of [false,true]) r(OP,'3 en 4 in een kleur: 7- of 8-kaart, 5–10'+(kw?', kwetsbaar 2 van AHV of 3 van AHVB10 (3e hand 2 van AHVB10)':''),{kw, bij:()=>on('o:3x')&&on('o:4x')&&stoV()!=='agr', na:eerst, als:h=>{const i=[0,1,2,3].find(i=>h.len[i]===7||h.len[i]===8);return i!==undefined&&tus(h.hcp,5,9)&&hon(h,i,12)>=2&&h.hcp+top2(h)<20&&!h.len.some((n,j)=>j!==i&&n>=4)&&!dicht(h);}, moet:h=>{const i=h.len.findIndex(n=>n>=7);return [(h.len[i]===7?'3':state.pre5&&i>=D?'5':'4')+K[i]];},
    belooft:Object.fromEntries([3,4].flatMap(n=>[0,1,2,3].map(i=>[n+K[i],(h,na)=>(h.len[i]===n+4||n===4&&i<=H&&h.len[i]===9)&&tus(h.hcp,5,10)&&(!kw||hon(h,i,12)>=2||hon(h,i,10)>=(na==='pas pas'?2:3))])))});
  // ---------- Na partners 1 klaveren / 1 ruiten ----------
  for(const m of [C,D]){ const o='1'+K[m], A='Antwoord op '+(m===C?'1 klaveren':'1 ruiten'), na=metPas(o+' pas');
    r(A,'1SA: 6–10, geen vierkaart hoog',{bij:()=>m===D||!on('twalsh'), na, als:h=>tus(h.hcp,6,10)&&h.len[S]<4&&h.len[H]<4&&bal(h)&&h.len[D]<4&&h.len[C]<(m===C?5:9)&&!(m===D&&on('twee1')&&state.t1d==='tien'&&h.hcp===10&&h.len[C]>=5), moet:['1N'], belooft:{'1N':h=>tus(h.hcp,6,m===C?10:11)&&h.len[S]<4&&h.len[H]<4}});
    r(A,'nieuwe hoge kleur op 1-niveau: vierkaart, 6+',{bij:()=>(m===D||!on('twalsh')&&!on('montreal'))&&vijf(), na, als:h=>tus(h.hcp,6,17)&&(h.len[S]>=4)!==(h.len[H]>=4)&&h.len[D]<4&&h.len[C]<5&&mx(h)<7&&!(h.hcp<=6&&mx(h)>=6&&state.jsr==='zwak')&&!(h.hcp>=15&&mx(h)>=5&&!['zwak','zwak7'].includes(state.jsr)), moet:h=>['1'+(h.len[S]>=4?'S':'H')], belooft:{'1H':h=>h.len[H]>=4&&h.hcp>=5,'1S':h=>h.len[S]>=4&&h.hcp>=5}});
    r(A,'Inverted minors: enkele verhoging 10+, sprong zwak, geen vierkaart hoog',{bij:()=>on('inverted')&&(m===D||!on('twalsh')), na, als:h=>h.len[S]<4&&h.len[H]<4&&h.len[m]>=5&&tus(h.hcp,10,15)&&h.len[5-m]<4, moet:['2'+K[m]], belooft:{['2'+K[m]]:h=>h.hcp>=10&&h.len[m]>=(m===C?5:4)&&h.len[S]<4&&h.len[H]<4,['3'+K[m]]:h=>h.hcp<=9&&h.len[m]>=5&&h.len[S]<4&&h.len[H]<4}});
    r(A,'Inverted minors: zwakke sprong met vijfkaart mee',{bij:()=>on('inverted')&&(m===D||!on('twalsh')), na, als:h=>h.len[S]<4&&h.len[H]<4&&h.len[m]>=6&&tus(h.hcp,5,8)&&h.len[5-m]<4&&!bal(h), moet:['3'+K[m]]});
  }
  r('Antwoord op 1 ruiten','1 ruiten – 2 klaveren: mancheforcing',{bij:()=>t21()&&state.t1d!=='tien', na:['1D pas'], als:h=>h.hcp>=12&&h.len[C]>=5&&h.len[S]<4&&h.len[H]<4&&h.len[D]<4&&!(h.hcp>=16&&mx(h)>=6)&&h.hcp<=(['zwak','zwak7'].includes(state.jsr)?20:15), moet:['2C'], belooft:{'2C':h=>h.hcp>=12||(h.hcp>=10&&h.len[C]>=6)}});
  // ---------- Na partners 1 harten / 1 schoppen ----------
  for(const M of [H,S]){ const o='1'+K[M], A='Antwoord op 1 '+(M===H?'harten':'schoppen'), na=metPas(o+' pas'), k=n=>n+K[M];
    r(A,'2 = driekaart steun, 6–9',{bij:vijf, na, als:h=>h.len[M]===3&&h.hcp>=6&&sp(h)<=9, moet:[k(2)], belooft:{[k(2)]:h=>h.len[M]>=3&&(tus(h.hcp,5,9)||!t21()&&tus(sp(h),6,10)||h.len[M]>=4&&tus(sp(h),6,9))}});      // v909: een gepaste hand met vier troeven telt zijn korte kleuren mee
    r(A,'3 = vierkaart steun, 0–5',{bij:wetSteun, na:[o+' pas'], als:h=>h.len[M]===4&&tus(h.hcp,2,5)&&mx(h)<7, moet:[k(3)], belooft:{[k(3)]:h=>h.len[M]===4&&h.hcp<=5}});
    r(A,'4 = vijfkaart steun, 0–5',{bij:wetSteun, na:[o+' pas'], als:h=>h.len[M]===5&&tus(h.hcp,0,5)&&mx(h)<7, moet:[k(4)], belooft:{[k(4)]:h=>h.len[M]>=5&&h.hcp<=5}});
    r(A,'2SA = Jacoby: vierkaart steun, mancheforcing',{bij:()=>on('jac2n')&&!jacBerry()&&vijf(), na:[o+' pas'], als:h=>h.len[M]===4&&h.hcp>=13&&mn(h)>=2&&!h.len.some((n,i)=>i!==M&&n>=5), moet:['2N'], belooft:{'2N':h=>h.len[M]>=4&&(h.hcp>=11||sp(h)>=13)}});
    r(A,'2SA (Jacoby) niet na een eigen pas',{bij:()=>on('jac2n')&&wetSteun(), na:['pas pas '+o+' pas'], als:h=>h.len[M]===4&&tus(h.hcp,10,11), moet:h=>['1N','2C','2D','2H','1S','3S','4S','4C','4D','4H','3H'], belooft:{'2N':h=>false}});
    // v909 (Bas, 30 dec 2026): na een eigen pas is 1SA niet forcing, dus steun meteen: 2 = 6–9, 3 = 3k 10–12, 4 = 13+ steunpunten; Drury en Bergen gaan voor
    r(A,'na een eigen pas: 3 = 10–12 steunpunten, 4 = 13+',{bij:()=>vijf()&&!on('drury')&&!on('bergen'), na:['pas pas '+o+' pas'], als:h=>tus(h.len[M],3,4)&&h.hcp>=6&&h.hcp<=11&&sp(h)>=10&&mx(h)<6&&(M===S||h.len[S]<4), moet:h=>[k(sp(h)>=13?4:3)], belooft:{[k(3)]:h=>h.len[M]>=3&&tus(sp(h),10,12)}});
    r(A,'na een eigen pas: 1SA zonder steun, 6–11, niet forcing',{bij:()=>t21()&&vijf()&&!(on('bergen')&&!on('drury')), na:['pas pas '+o+' pas'], belooft:{'1N':h=>h.len[M]<3&&tus(h.hcp,5,12)}});
    r(A,'sprong nieuwe kleur: zwak, zevenkaart, 3–6',{bij:()=>state.jsr==='zwak7'&&!on('bergen'), na, als:h=>{const i=[0,1,2,3].find(i=>i!==M&&h.len[i]===7);return i!==undefined&&tus(h.hcp,3,5)&&h.len[M]<3&&hon(h,i,10)>=2;}, moet:h=>{const i=h.len.findIndex(n=>n===7);return [(M===H&&i===S?'2':'3')+K[i]].concat(M===H&&i===S&&!on('splinter')?['3S']:[]);},
      belooft:Object.fromEntries([0,1,2,3].filter(i=>i!==M).map(i=>[(i===S?'2':'3')+K[i],h=>h.len[i]>=7&&tus(h.hcp,3,6)]))});
    r(A,'dubbele sprong: splinter',{bij:()=>on('splinter')&&vijf(), na:[o+' pas'], als:h=>h.len[M]===4&&tus(h.hcp,11,13)&&h.len.some((n,i)=>i!==M&&n<=1&&!(h.suits[i][0]>=13))&&!h.len.some((n,i)=>i!==M&&n>=5), moet:h=>{const i=h.len.findIndex(n=>n<=1);return [(M===H&&i===S?'3':'4')+K[i]];},
      belooft:Object.fromEntries([0,1,2,3].filter(i=>i!==M).map(i=>[(M===H&&i===S?'3':'4')+K[i],h=>h.len[M]>=4&&h.len[i]<=1&&h.hcp>=9]))});
    r(A,'2 over 1: mancheforcing (12+)',{bij:t21, na:[o+' pas'], als:h=>h.hcp>=13&&h.hcp<=18&&h.len[M]<3&&(M===S||h.len[S]<4)&&[D,C].some(i=>h.len[i]>=5)&&!(h.hcp>=16&&mx(h)>=6), moet:h=>['2C','2D'].filter(b=>h.len[K.indexOf(b[1])]>=4).concat(M===S&&h.len[H]>=5?['2H']:[]),
      belooft:Object.fromEntries((M===S?[H,D,C]:[D,C]).map(i=>['2'+K[i],h=>(h.hcp>=12||(h.hcp>=10&&h.len[i]>=6))&&h.len[i]>=(i===H?5:3)]))});
    r(A,'2 over 1 na een eigen pas belooft geen manche, wel een vijfkaart',{bij:()=>t21()&&!on('drury'), na:['pas pas '+o+' pas'], belooft:Object.fromEntries((M===S?[H,D,C]:[D,C]).map(i=>['2'+K[i],h=>h.len[i]>=5&&h.hcp>=9]))});
    r(A,'1SA: 6–11, forcing',{bij:t21, na, als:h=>tus(h.hcp,6,11)&&h.len[M]<3&&(M===S||h.len[S]<4)&&mx(h)<=5, moet:h=>['1N'], belooft:{'1N':h=>tus(h.hcp,5,12)&&(h.len[M]<(BASE==="4h"?4:3)||sp(h)>=10)}});
  }
  r('Herbod openaar','1SA is forcing: openaar past niet',{bij:()=>t21()&&state.t1n!=='semi', na:['1H pas 1N pas','1S pas 1N pas'], als:h=>true, moet:['*niet pas']});
  r('Herbod openaar','1SA van een gepaste hand is niet forcing: openaar past alleen met een minimale 5-3-3-2',{bij:()=>t21(), na:['pas pas 1H pas 1N pas','pas pas 1S pas 1N pas'], als:h=>bal(h)&&Math.max(h.len[S],h.len[H])===5&&tus(h.hcp,12,13), moet:['pas']});      // v903 (tip Bas)
  return {R, r, echt2, afw, acl, drie, on, t21, wetSteun, n2, sa1, sa2, vijf, c2gewoon, w2, bal, sp, hon, tus, stop, mx, mn, top2, dicht, K, metPas};
})();
