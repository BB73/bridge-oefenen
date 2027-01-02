// Vervolg: herbiedingen, SA, tussenbiedingen, volgbiedingen, slem en overige conventies
{ const {r, bal, sp, hon, tus, stop, mx, mn, top2, K, on, t21, vijf, c2gewoon, w2} = SK, S=0, H=1, D=2, C=3, NM=['schoppen','harten','ruiten','klaveren'];
  const az=(h,t)=>[0,1,2,3].filter(i=>h.suits[i].includes(14)).length+(h.suits[t].includes(13)?1:0), vr=(h,t)=>h.suits[t].includes(12);
  const goed=(h,i)=>hon(h,i,12)>=2, ctl=(h,i)=>h.len[i]<=1||h.suits[i][0]>=13, pp=na=>[].concat(na).flatMap(x=>[x,'pas pas '+x]);
  const puppet=()=>on('puppet1')&&state.pup1==='2c', chk=()=>on('checkback')&&!on('nmf')&&cbV()==='een'&&!on('twalsh')&&BASE==='5h2', jac=()=>on('rkcb')&&on('jac2n')&&!jacBerry()&&vijf();
  // ---------- Herbod openaar ----------
  const HB='Herbod openaar';
  for(const [M,na] of [[H,'1H pas 1S pas'],[S,'1S pas 1N pas'],[H,'1H pas 1N pas'],[D,'1D pas 1S pas'],[C,'1C pas 1H pas'],[D,'1D pas 1H pas'],[C,'1C pas 1S pas']]){
    const vrij=h=>h.len[M]===6&&h.len.every((n,i)=>i===M||n<=3);
    r(HB,'eigen kleur herhalen: 12–15 ('+na+')',{bij:()=>!(M===C&&on('twalsh')), na, als:h=>vrij(h)&&tus(h.hcp,12,15), moet:['2'+K[M]], belooft:{['2'+K[M]]:h=>h.hcp<=15&&h.len[M]>=5}});
    r(HB,'eigen kleur met sprong: goede zeskaart, 16–18 ('+na+')',{bij:()=>!(M===C&&on('twalsh'))&&!(on('gazzilli')&&/1N/.test(na)), na, als:h=>vrij(h)&&tus(h.hcp,16,18)&&goed(h,M), moet:['3'+K[M]], belooft:{['3'+K[M]]:h=>h.len[M]>=6&&tus(h.hcp,16,18)}});
  }
  for(const [M,na] of [[H,'1H pas 1S pas'],[S,'1S pas 1N pas'],[S,'1S 2C X pas']])      // v861: standaardafspraak Zevenkaart
    r(HB,'zevenkaart hoog en acht of meer speelslagen: manche ('+na+')',{bij:()=>!(on('gazzilli')&&/1N/.test(na)), na, als:h=>h.len[M]===7&&h.len.every((n,i)=>i===M||n<=3)&&tus(h.hcp,12,16)&&hon(h,M,12)===3&&h.len.some((n,i)=>i!==M&&n>=2&&h.suits[i][0]===14), moet:['4'+K[M]]});
  for(const [M,T,na] of [[S,D,'1S pas 1N pas'],[S,C,'1S pas 1N pas'],[S,H,'1S pas 1N pas'],[H,D,'1H pas 1S pas'],[H,C,'1H pas 1S pas'],[H,C,'1H pas 1N pas'],[D,C,'1D pas 1S pas'],[D,C,'1D pas 1H pas']]){
    const vrij=h=>h.len[M]===5&&h.len[T]===4&&h.len.every((n,i)=>i===M||i===T||n<=3);
    r(HB,'nieuwe kleur: 12–17 ('+na+', '+NM[T]+')',{bij:()=>!(on('gazzilli')&&/1N/.test(na)), na, als:h=>vrij(h)&&tus(h.hcp,12,17)&&!(bal(h)&&(h.hcp>=15||/1N/.test(na))), moet:['2'+K[T]], belooft:{['2'+K[T]]:h=>h.hcp<=17&&h.len[T]>=((/1N/.test(na)&&t21())||(!NT5&&bal(h)&&h.hcp>=16)?3:4)}});
    r(HB,'nieuwe kleur met sprong: 18+, mancheforcing ('+na+', '+NM[T]+')',{bij:()=>!(on('gazzilli')&&/1N/.test(na)), na, als:h=>vrij(h)&&tus(h.hcp,18,21)&&!bal(h), moet:['3'+K[T]], belooft:{['3'+K[T]]:h=>h.hcp>=18&&(h.len[T]>=4||h.len[T]===3&&h.len[M]>=6)}});
  }
  for(const [M,T,na] of [[D,S,'1D pas 1H pas'],[C,S,'1C pas 1H pas'],[C,H,'1C pas 1D pas'],[C,S,'1C pas 1D pas'],[D,S,'pas pas 1D pas 1H X']]){      // v798: tweede kleur op 1-niveau
    const vrij=h=>h.len[M]>=5&&h.len[T]===4&&h.len.every((n,i)=>i===M||i===T||n<=3)&&!(na.endsWith('X')&&on('steundbl')&&h.len[H]===3), bij=()=>!(M===C&&on('twalsh'));
    r(HB,'nieuwe kleur op 1-niveau: 12–17 onevenwichtig ('+na+', '+NM[T]+')',{bij, na, als:h=>vrij(h)&&tus(h.hcp,12,17)&&!bal(h), moet:['1'+K[T]]});
    r(HB,'nieuwe kleur met sprong naar 2: 18+, mancheforcing ('+na+', '+NM[T]+')',{bij, na, als:h=>vrij(h)&&tus(h.hcp,18,21)&&!bal(h), moet:['2'+K[T]], belooft:{['2'+K[T]]:h=>h.hcp>=18&&h.len[T]>=4}});
  }
  for(const na of ['1S pas 2D pas','1S pas 2C pas','1H pas 2C pas','1S pas 2H pas','1H pas 2D pas'])
    r(HB,'2 over 1: nieuwe kleur op 3-niveau belooft een vierkaart, niemand past ('+na+')',{bij:t21, na, als:h=>true, moet:['*niet pas'], belooft:Object.fromEntries([0,1,2,3].filter(i=>'SHDC'[i]!==na[1]&&'SHDC'[i]!==na[8]).map(i=>['3'+K[i],h=>h.len[i]>=4]))});
  { const nat=()=>!on('twalsh')&&!on('montreal'), vier=h=>h.len[D]===4&&h.len[C]===5&&h.len[S]<4&&h.len[H]<4&&!bal(h), nt21=()=>!t21()&&vijf();      // v852
    r(HB,'steun voor partners ruiten: 12–15 naar 2',{bij:nat, na:'1C pas 1D pas', als:h=>vier(h)&&tus(h.hcp,12,15), moet:['2D'], belooft:{'2D':h=>h.hcp<=15&&h.len[D]>=4}});
    r(HB,'steun voor partners ruiten: 16–18 naar 3, uitnodigend',{bij:nat, na:'1C pas 1D pas', als:h=>vier(h)&&tus(h.hcp,16,18), moet:['3D'], belooft:{'3D':h=>tus(h.hcp,16,18)&&h.len[D]>=4}});
    r(HB,'steun voor partners ruiten: 19+ de manche',{bij:nat, na:'1C pas 1D pas', als:h=>vier(h)&&tus(h.hcp,19,21), moet:['3N','5D']});
    for(const na of ['1S pas 2C pas','1S pas 2D pas','1H pas 2C pas','1H pas 2D pas']){ const M=na[1]==='S'?S:H;
      r(HB,'na partners 2-niveau (10+): evenwichtig 15+ is 3SA ('+na+')',{bij:nt21, na, als:h=>bal(h)&&h.len[M]===5&&h.len[na[7]==='C'?C:D]<4&&h.len[S]<(M===S?6:4)&&tus(h.hcp,15,19)&&[C,D,H].every(i=>i===M||h.len[i]<4), moet:['3N'], belooft:{'3N':h=>h.hcp>=15,'2N':h=>h.hcp<=14}});
      r(HB,'na partners 2-niveau (10+): zeskaart met 16+ is 3 in de kleur ('+na+')',{bij:nt21, na, als:h=>h.len[M]===6&&h.len.every((n,i)=>i===M||n<=3)&&tus(h.hcp,16,20), moet:['3'+K[M]], belooft:{['3'+K[M]]:h=>h.hcp>=16&&h.len[M]>=6,['2'+K[M]]:h=>h.len[M]<6||h.hcp<=15}}); } }
  r(HB,'Jacoby 2SA is mancheforcing: niet passen',{bij:()=>on('jac2n'), na:['1H pas 2N pas','1S pas 2N pas'], als:h=>true, moet:['*niet pas']});
  for(const [na, T] of [['1C pas 1D 1S',H],['1C pas 1H 2D',S]]) r(HB,'Transfer Walsh: ook na hun tussenbod steun voor de kleur die de transfer beloofde ('+na+')',{bij:()=>on('twalsh'), na, als:h=>h.len[T]===4&&h.len[C]>=4&&h.len[1-T]<=3&&h.len[D]<=3&&tus(h.hcp,12,14), moet:['2'+K[T]]});      // v855
  r(HB,'Inverted minors: 2 in de kleur is forcing',{bij:()=>on('inverted')&&!on('twalsh'), na:['1C pas 2C pas','1D pas 2D pas'], als:h=>true, moet:['*niet pas']});
  r(HB,'1 ruiten – 2 klaveren is mancheforcing: niet passen',{bij:()=>t21()&&state.t1d!=='tien', na:'1D pas 2C pas', als:h=>true, moet:['*niet pas']});
  r(HB,'sprong in een nieuwe kleur (18+) is mancheforcing: antwoorder past niet',{bij:()=>!on('gazzilli'), na:['1S pas 1N pas 3D pas','1H pas 1S pas 3C pas','1D pas 1S pas 3C pas','1D pas 1H pas 2S pas'], als:h=>true, moet:['*niet pas']});
  r(HB,'sprong naar 2 in een nieuwe kleur (18+) na 1 klaveren: antwoorder past niet',{bij:()=>!on('twalsh'), na:['1C pas 1D pas 2H pas','1C pas 1H pas 2S pas','1C pas 1D pas 2S pas'], als:h=>true, moet:['*niet pas']});
  // ---------- 1SA ----------
  const A1='Na partners 1SA';
  for(const na of ['1N pas','pas pas 1N pas','1D 1N pas']){ const v=na[0]==='1'&&na[1]==='D' ? ' (na ons 1SA-volgbod)' : '';
    r(A1,'Jacoby: vijfkaart hoog → transfer, met elke kracht'+v,{bij:()=>on('jacoby'), na, als:h=>(h.len[S]>=5)!==(h.len[H]>=5)&&mx(h)<=(on('texas')||on('gerber')?5:6)&&Math.min(h.len[S],h.len[H])<=3, moet:h=>[h.len[H]>=5?'2D':'2H'], belooft:{'2D':h=>h.len[H]>=5,'2H':h=>h.len[S]>=5}});
    r(A1,'Puppet Stayman: 2 klaveren met een vierkaart hoog, 8+'+v,{bij:puppet, na, als:h=>Math.max(h.len[S],h.len[H])===4&&tus(h.hcp,8,14)&&mx(h)<=5, moet:['2C'], belooft:{'2C':h=>h.hcp>=8&&Math.max(h.len[S],h.len[H])>=3}}); }
  for(const pre of ['1N pas','1D 1N pas']){ const n='na: '+pre;
    r(A1,'openaar maakt de transfer af ('+n+')',{bij:()=>on('jacoby'), na:[pre+' 2D pas'], als:h=>h.len[H]<=3, moet:['2H']}); r(A1,'openaar maakt de transfer naar schoppen af ('+n+')',{bij:()=>on('jacoby'), na:[pre+' 2H pas'], als:h=>h.len[S]<=3, moet:['2S']});
    r(A1,'openaar op Puppet: vijfkaart tonen, anders 2 ruiten ('+n+')',{bij:puppet, na:[pre+' 2C pas'], als:h=>true, moet:h=>[h.len[S]>=5?'2S':h.len[H]>=5?'2H':state.pupnm&&h.len[S]<4&&h.len[H]<4?'2N':'2D']}); }
  r(A1,'Puppet: na 2 ruiten de hoge kleur die je niet hebt',{bij:puppet, na:['1N pas 2C pas 2D pas','pas pas 1N pas 2C pas 2D pas'], als:h=>(h.len[S]===4)!==(h.len[H]===4)&&h.len[S]<5&&h.len[H]<5&&mx(h)<=5, moet:h=>[h.len[S]===4?'2H':'2S'], belooft:{'2H':h=>h.len[S]>=4,'2S':h=>h.len[H]>=4}});
  // v796: 4SA na Stayman of Puppet zonder fit is kwantitatief
  const sp0=h=>h.len.reduce((a,n)=>a+(n===0?3:n===1?2:n===2?1:0),0);
  const stay1=()=>on('stayman')&&!puppet(), vlak=h=>bal(h)&&mx(h)<=5, slem=['6N'];
  r(A1,'na Stayman – 2 ruiten: 4SA kwantitatief met 16–17',{bij:stay1, na:'1N pas 2C pas 2D pas', als:h=>tus(h.hcp,16,17)&&vlak(h)&&Math.max(h.len[S],h.len[H])===4, moet:['4N'], belooft:{'4N':h=>tus(h.hcp,16,17)}});
  r(A1,'na Stayman – 2 ruiten: met een zeskaart en 18+ klein slem in die kleur, geen 4SA',{bij:()=>stay1()&&!on('ballumer')&&!on('smolen'), na:'1N pas 2C pas 2D pas', als:h=>tus(h.hcp,18,20)&&mx(h)===6&&h.len.filter(n=>n>=6).length===1, moet:h=>['6'+'SHDC'[h.len.indexOf(6)]]});
  r(A1,'na Stayman – 2 ruiten – 4SA: minimum past, meer biedt 6SA',{bij:stay1, na:'1N pas 2C pas 2D pas 4N pas', als:h=>h.len[S]<=3&&h.len[H]<=3, moet:h=>h.hcp<=15?['pas']:slem});
  r(A1,'Puppet: partner toont 16–17 zonder fit, 4SA met 16, 6SA met 17+',{bij:puppet, na:['1N pas 2C pas 2D pas 2S pas 3N pas','1N pas 2C pas 2D pas 2H pas 3N pas'], als:h=>tus(h.hcp,14,19)&&vlak(h)&&Math.max(h.len[S],h.len[H])===4, moet:h=>h.hcp<16?['pas']:h.hcp===16?['4N']:slem, belooft:{'4N':h=>h.hcp===16}});
  r(A1,'Puppet: op 4SA past de openaar met 16 en biedt hij 6SA met 17',{bij:puppet, na:['1N pas 2C pas 2D pas 2S pas 3N pas 4N pas','1N pas 2C pas 2D pas 2H pas 3N pas 4N pas'], als:h=>h.len[S]<=4&&h.len[H]<=4, moet:h=>h.hcp<=16?['pas']:slem});
  r(A1,'Niemeijer: 4SA kwantitatief na 2SA van de openaar',{bij:()=>puppet()&&!!state.pupnm, na:'1N pas 2C pas 2N pas', als:h=>tus(h.hcp,16,17)&&vlak(h)&&h.len[S]<=4&&h.len[H]<=4, moet:['4N'], belooft:{'4N':h=>tus(h.hcp,16,17)}});
  // v805 (keuze Bas, 25 dec): na 2 harten/2 schoppen is 4SA kwantitatief zonder fit; met fit en sleminteresse eerst 3 in de andere hoge kleur
  for(const [M, om] of [[H,'3S'],[S,'3H']]){ const v='1N pas 2C pas 2'+'SH'[M]+' pas', T='SH'[M], bijS=()=>stay1()&&!on('ballumer'), sl=h=>h.hcp+sp0(h), excl=h=>on('exclusion')&&h.len.includes(0);
    r(A1,'na Stayman – 2 '+NM[M]+': zonder fit 4SA met 16–17, 6SA met 18+',{bij:bijS, na:v, als:h=>tus(h.hcp,16,20)&&vlak(h)&&h.len[M]<=3&&h.len[1-M]===4, moet:h=>h.hcp<=17?['4N']:slem, belooft:{'4N':h=>tus(h.hcp,16,17)&&h.len[M]<=3}});
    r(A1,'na Stayman – 2 '+NM[M]+': met fit en 17+ steunpunten 3 in de andere hoge kleur',{bij:bijS, na:v, als:h=>h.hcp>=15&&sl(h)>=17&&h.hcp<=20&&h.len[M]===4&&mx(h)<=5&&!excl(h), moet:[om], belooft:{[om]:h=>h.len[M]>=4&&sl(h)>=17}});
    r(A1,'Puppet – 2 '+NM[M]+': met driekaart steun en 17+ steunpunten 3 in de andere hoge kleur, zonder steun 4SA',{bij:puppet, na:v, als:h=>tus(h.hcp,16,17)&&vlak(h)&&h.len[1-M]===4&&(h.len[M]===3?sl(h)>=17:h.len[M]===2), moet:h=>[h.len[M]===3?om:'4N']});
    r(A1,'na 2 '+NM[M]+' – '+(M===H?'3 schoppen':'3 harten')+': met 15 de manche, met 16–17 een controle; nooit passen',{bij:()=>bijS()||(puppet()&&NT5), na:v+' '+om+' pas', als:h=>h.len[M]>=4&&h.len[M]<=5, moet:h=>h.hcp<=15?['4'+T]:['4C','4D','4H','4S'].slice(0,M===H?3:4)});
    r(A1,'na 2 '+NM[M]+' – '+(M===H?'3 schoppen':'3 harten')+' is 4SA azen vragen, geen uitnodiging',{bij:()=>(bijS()||(puppet()&&NT5))&&(on('rkcb')||on('blackwood')), na:v+' '+om+' pas 4'+T+' pas 4N pas', als:h=>h.len[M]>=4&&h.len[M]<=5, moet:['5C','5D','5H','5S']}); }
  r(A1,'Puppet: beide vierkaarten hoog, de openaar kiest zijn vierkaart en dat is het eindbod',{bij:puppet, na:['1N pas 2C pas 2D pas 3D pas 4H pas','1N pas 2C pas 2D pas 3D pas 4S pas'], als:h=>tus(h.hcp,10,14)&&h.len[S]===4&&h.len[H]===4, moet:['pas']});
  // ---------- 2SA ----------
  const A2='Na partners 2SA';
  r(A2,'Jacoby: 3 ruiten/harten met een vijfkaart hoog',{bij:()=>C2!=='sa', na:pp('2N pas'), als:h=>(h.len[S]>=5)!==(h.len[H]>=5)&&mx(h)<=6&&Math.min(h.len[S],h.len[H])<=2, moet:h=>[h.len[H]>=5?'3D':'3H'], belooft:{'3D':h=>h.len[H]>=5,'3H':h=>h.len[S]>=5}});
  r(A2,'Niemeijer: 3 klaveren met een vierkaart hoog',{bij:()=>on('puppet2')&&C2!=='sa', na:pp('2N pas'), als:h=>Math.max(h.len[S],h.len[H])===4&&tus(h.hcp,5,10)&&mx(h)<=5, moet:['3C'], belooft:{'3C':h=>h.hcp>=3&&Math.max(h.len[S],h.len[H])>=3}});
  r(A2,'Niemeijer: antwoorden van de openaar',{bij:()=>on('puppet2')&&C2!=='sa', na:'2N pas 3C pas', als:h=>true, moet:h=>[h.len[S]>=5?'3S':h.len[H]>=5?'3H':(h.len[S]===4||h.len[H]===4)?'3D':'3N']});
  r(A2,'openaar maakt de transfer af',{bij:()=>C2!=='sa', na:'2N pas 3D pas', als:h=>h.len[H]<=3, moet:['3H']}); r(A2,'openaar maakt de transfer naar schoppen af',{bij:()=>C2!=='sa', na:'2N pas 3H pas', als:h=>h.len[S]<=3, moet:['3S']});
  r(A2,'Niemeijer: 4SA kwantitatief na 3SA van de openaar',{bij:()=>on('puppet2')&&!on('na2sa')&&C2!=='sa'&&state.n4q!==false, na:'2N pas 3C pas 3N pas', als:h=>tus(h.hcp,33-N2HI,32-N2LO)&&vlak(h)&&h.len[S]<=4&&h.len[H]<=4, moet:['4N'], belooft:{'4N':h=>tus(h.hcp,33-N2HI,32-N2LO)}});
  r(A2,'4SA kwantitatief',{bij:()=>state.n4q!==false, na:'2N pas', als:h=>h.hcp===33-N2HI&&bal(h)&&h.len[S]<=3&&h.len[H]<=3&&h.len[S]+h.len[H]<=5, moet:['4N'], belooft:{'4N':h=>tus(h.hcp,33-N2HI,32-N2LO)&&mn(h)>=2}});
  r(A2,'4SA kwantitatief: minimum past, maximum 6SA',{bij:()=>SK.echt2()&&state.n4q!==false&&N2LO===20&&N2HI===22, na:'2N pas 4N pas', als:h=>true, moet:h=>h.hcp<=20?['pas']:h.hcp>=22?['6N','6C','6D','6H','6S']:['pas','6N']});
  // ---------- 2 klaveren ----------
  const A3='Na partners 2 klaveren';
  const pos=(h,i)=>h.len[i]>=5&&goed(h,i);
  r(A3,'positief: 8+, vijfkaart met 2 van A/H/V',{bij:()=>on('antw2')&&c2gewoon()&&state.c2p!=='any', na:pp('2C pas'), als:h=>h.hcp>=8&&[0,1,2,3].filter(i=>h.len[i]>=5).length===1&&pos(h,h.len.findIndex(n=>n>=5)), moet:h=>{const i=h.len.findIndex(n=>n>=5);return [(i<=H?'2':'3')+K[i]];}, belooft:{'2H':h=>h.hcp>=8&&pos(h,H),'2S':h=>h.hcp>=8&&pos(h,S),'3C':h=>h.hcp>=8&&pos(h,C),'3D':h=>h.hcp>=8&&pos(h,D)}});
  r(A3,'2 ruiten: afwachtend',{bij:()=>on('antw2')&&c2gewoon()&&state.c2p!=='any', na:pp('2C pas'), als:h=>h.hcp<8||(![0,1,2,3].some(i=>pos(h,i))&&!bal(h)), moet:['2D']});
  r(A3,'openaar past niet na 2 ruiten',{bij:c2gewoon, na:'2C pas 2D pas', als:h=>true, moet:['*niet pas']});
  // ---------- Zwakke twee, 3SA ----------
  const A4='Na partners zwakke twee';
  for(const i of [D,H,S]){ const na=pp('2'+K[i]+' pas');
    r(A4,'verhogen volgens de Wet: driekaart → 3 ('+NM[i]+')',{bij:()=>w2(i), na, als:h=>h.len[i]===3&&tus(h.hcp,6,11)&&mx(h)<=5, moet:['3'+K[i]], belooft:{['3'+K[i]]:h=>h.len[i]===3&&h.hcp<=12}});
    if(i!==D) r(A4,'verhogen volgens de Wet: vierkaart → 4 ('+NM[i]+')',{bij:()=>w2(i), na, als:h=>h.len[i]===4&&tus(h.hcp,6,11)&&mx(h)<=5, moet:['4'+K[i]], belooft:{['4'+K[i]]:h=>h.len[i]>=4||h.hcp>=15||h.len[i]===3&&h.hcp>=13}});
    if(i!==D) r(A4,'driekaart en 13–14 punten → 4 ('+NM[i]+')',{bij:()=>w2(i), na, als:h=>h.len[i]===3&&tus(h.hcp,13,14)&&mx(h)<=5, moet:['4'+K[i]]});      // v910
    r(A4,'2SA vraagt: antwoord volgens Ogust ('+NM[i]+')',{bij:()=>w2(i)&&W2==='ogust', na:'2'+K[i]+' pas 2N pas', als:h=>true, moet:h=>[hon(h,i,12)===3?'3N':h.hcp<=8?(goed(h,i)?'3D':'3C'):(goed(h,i)?'3S':'3H')]});
    r(A4,'2SA is een sterke vraag: 15+ ('+NM[i]+')',{bij:()=>w2(i), na:'2'+K[i]+' pas', als:h=>tus(h.hcp,15,17)&&h.len[i]===2&&bal(h), moet:['2N'], belooft:{'2N':h=>h.hcp>=14}}); }
  r('Na partners Gambling 3SA','4 klaveren: pas of corrigeer',{bij:()=>on('gambling'), na:'3N pas', als:h=>h.hcp<=10&&h.len[C]<=3&&h.len[D]<=3&&[0,1,2,3].filter(i=>!stop(h,i)).length>=3, moet:['4C']});
  r('Na partners Gambling 3SA','openaar: pas met klaveren, 4 ruiten met ruiten',{bij:()=>on('gambling'), na:'3N pas 4C pas', als:h=>true, moet:h=>[h.len[C]>=7?'pas':'4D']});
  // ---------- Na tussenbieden van de tegenpartij ----------
  const T='Na hun tussenbod';
  r(T,'negatief doublet: na 1 schoppen vierkaart harten, 6+',{bij:()=>on('negatief')&&vijf(), na:pp(['1C 1S','1D 1S']), als:h=>h.len[H]===4&&tus(h.hcp,7,12)&&mx(h)<=4&&!stop(h,S), moet:['X'], belooft:{X:h=>h.len[H]>=4&&h.hcp>=6}});
  r(T,'negatief doublet: na 1 harten precies vier schoppen, 6+',{bij:()=>on('negatief')&&vijf(), na:pp(['1C 1H','1D 1H']), als:h=>h.len[S]===4&&tus(h.hcp,7,12)&&mx(h)<=4&&!stop(h,H), moet:['X'], belooft:{X:h=>h.len[S]===4&&h.hcp>=6,'1S':h=>h.len[S]>=5}});
  r(T,'negatief doublet: na 1 ruiten beide hoge kleuren',{bij:()=>on('negatief')&&vijf(), na:pp('1C 1D'), als:h=>h.len[H]===4&&h.len[S]===4&&tus(h.hcp,6,12), moet:['X'], belooft:{X:h=>h.len[S]>=4&&h.len[H]>=4&&h.hcp>=6}});
  r(T,'negatief doublet na een volgbod op 2-niveau: de ongeboden hoge kleur',{bij:()=>on('negatief')&&vijf(), na:pp(['1H 2C','1H 2D']), als:h=>h.len[S]===4&&h.len[H]<=2&&tus(h.hcp,8,12)&&mx(h)<=5&&!stop(h,C)&&!stop(h,D), moet:['X'], belooft:{X:h=>h.len[S]>=4&&h.hcp>=6}});
  r(T,'negatief doublet na een volgbod op 2-niveau: vierkaart harten',{bij:()=>on('negatief')&&vijf(), na:pp(['1S 2C','1S 2D']), als:h=>h.len[H]===4&&h.len[S]<=2&&tus(h.hcp,8,12)&&mx(h)<=5&&!stop(h,C)&&!stop(h,D), moet:['X'], belooft:{X:h=>h.len[H]>=4&&h.hcp>=6}});
  r(T,'negatief doublet t/m 2 schoppen (zwakke sprong)',{bij:()=>on('negatief')&&vijf(), na:pp(['1C 2S','1D 2S']), als:h=>h.len[H]===4&&tus(h.hcp,10,12)&&mx(h)<=4&&!stop(h,S), moet:['X'], belooft:{X:h=>h.len[H]>=4&&h.hcp>=6}});
  // v795: de openaar rekent met de lengte die partners tweede bod belooft
  for(const o of ['1C','1D']) for(const M of [H,S]){ const y='1'+K[M], tw=()=>vijf()&&!(on('twalsh')&&o==='1C')&&!on('montreal');
    r('Herbod openaar','na 1SA is 2 in partners kleur zwak: passen ('+o+' '+y+')',{bij:tw, na:o+' pas '+y+' pas 1N pas 2'+K[M]+' pas', als:h=>true, moet:['pas']}); }
  for(const [o,y,z] of [['1C','1H','1S'],['1D','1S','2C'],['1H','1S','2C']]){ const M=K.indexOf(y[1]), na=o+' pas '+y+' pas '+z+' pas ';
    const tw=()=>vijf()&&!(on('twalsh')&&o==='1C')&&!on('montreal')&&!on('gazzilli');
    r('Herbod openaar','partner springt naar 3 in zijn zeskaart: met twee kaarten en 14+ de manche ('+na+'3)',{bij:tw, na:na+'3'+y[1]+' pas', als:h=>h.len[M]===2&&tus(h.hcp,14,16), moet:['4'+y[1]]});
    r('Herbod openaar','partner springt naar 4 in zijn zeskaart: met een korte kleur mee passen ('+na+'4)',{bij:tw, na:na+'4'+y[1]+' pas', als:h=>h.len[M]<=1&&h.hcp<=17, moet:['pas']}); }
  // v794: niet alleen het bod, ook wat partner ermee doet: 1 schoppen belooft hier een vijfkaart, dus drie troeven zijn steun
  for(const o of ['1C','1D']) for(const v of ['pas','2D','2C','2H'].filter(x=>x[1]!==o[1])){ const sx=()=>on('steundbl')&&v!=='pas', na=pp(o+' 1H 1S '+v);
    r(T,'openaar steunt de vijfkaart schoppen met drie of vier troeven: 2 met 12–14, 3 met 15–17, 4 vanaf 18 ('+o+' 1H 1S '+v+')',{bij:()=>on('negatief')&&vijf(), na, als:h=>h.len[S]>=(sx()?4:3)&&mx(h)<7, moet:h=>[(h.hcp>=18?'4':h.hcp>=15?'3':'2')+'S'], belooft:{'2S':h=>h.len[S]>=(sx()?4:3)&&h.hcp<=14}});
    if(v!=='pas') r(T,'steundoublet ook na hun volgbod: precies driekaart schoppen ('+o+' 1H 1S '+v+')',{bij:()=>on('steundbl')&&vijf(), na, als:h=>h.len[S]===3, moet:['X'], belooft:{X:h=>h.len[S]===3}}); }
  r(T,'nieuwe kleur op 2-niveau: vijfkaart, 11+',{na:pp(['1S 2C','1H 1S','1D 1S','1C 1S','1S 2D']), belooft:Object.fromEntries([1,2,3].map(i=>['2'+K[i],(h,na)=>{const w=na.replace(/^pas pas /,'').split(' ');return w[0][1]===K[i]||w[1][1]===K[i]||h.len[i]>=5&&h.hcp>=11-(/^pas/.test(na)?1:0);}]))});
  r(T,'nieuwe kleur op 2-niveau met vijfkaart en 11+',{na:'1S 2C', als:h=>h.len[H]>=5&&h.len[S]<=2&&tus(h.hcp,11,15)&&h.len[H]<=6, moet:['2H']});
  for(const M of [H,S]) for(const v of (M===H?['1S','2C']:['2C','2H'])){ const o='1'+K[M], na=pp(o+' '+v), cue=(+v[0]+1)+v[1], k=n=>n+K[M];
    r(T,'steun volgens de Wet na hun volgbod: driekaart 6–9 → 2, vierkaart zwak → 3, vijfkaart zwak → 4 ('+o+' '+v+')',{bij:()=>on('wet')&&on('steun')&&vijf(), na, als:h=>(h.len[M]===3&&h.hcp>=6&&sp(h)<=9)||(h.len[M]===4&&tus(h.hcp,3,5)&&sp(h)<=8&&mx(h)<=6)||(h.len[M]===5&&tus(h.hcp,2,5)), moet:h=>[k(h.len[M]-1)],
      belooft:{[k(3)]:h=>h.len[M]>=4&&h.hcp<=9,[k(4)]:h=>h.len[M]>=5||h.hcp>=12}});
    r(T,'hun kleur bieden = steun, 10+ ('+o+' '+v+')',{bij:()=>on('steun')&&vijf(), na, als:h=>h.len[M]>=3&&h.len[M]<=4&&tus(h.hcp,10,15)&&mx(h)<=4&&sp(h)>=11, moet:[(v[0]==='1'?'2':'3')+v[1]], belooft:{[(v[0]==='1'?'2':'3')+v[1]]:h=>h.len[M]>=3&&sp(h)>=10}}); }
  for(const M of [H,S]){ const o='1'+K[M], na=pp(o+' X'), k=n=>n+K[M];
    r(T,'na hun doublet: redoublet 10+ zonder fit ('+o+')',{bij:()=>on('nadbl')&&vijf(), na, als:h=>h.len[M]<=2&&h.hcp>=10&&h.hcp<=14&&mx(h)<=4, moet:['XX'], belooft:{XX:h=>h.hcp>=10&&h.len[M]<=2}});
    r(T,'na hun doublet: 2SA = steun, 10+ ('+o+')',{bij:()=>on('nadbl')&&vijf(), na, als:h=>h.len[M]===4&&tus(h.hcp,10,14)&&mx(h)<=4, moet:['2N'], belooft:{'2N':h=>h.len[M]>=3&&sp(h)>=10}});
    r(T,'na hun doublet: sprong zwak ('+o+')',{bij:()=>on('nadbl')&&vijf(), na, als:h=>h.len[M]===4&&tus(h.hcp,3,5)&&mn(h)>=2&&mx(h)<=5, moet:[k(3)], belooft:{[k(3)]:h=>h.len[M]>=4&&h.hcp<=9}}); }
  r(T,'na 1SA – doublet: DONT',{opp:'std', bij:()=>on('ntx')&&ntxV()==='dont', na:pp('1N X'), als:h=>h.hcp<=6&&((h.len[C]>=5&&h.len[D]===4)||(h.len[D]>=5&&h.len[H]===4)||(h.len[H]>=5&&h.len[S]===4)||(mx(h)===6&&top2(h)===9))&&top2(h)===9&&h.len.filter(n=>n>=4).length===2-(mx(h)===6?1:0), moet:h=>{const s=h.len.findIndex(n=>n===6);if(s>=0)return s===S?['2S','XX']:['XX'];return [h.len[C]>=5?'2C':h.len[D]>=5?'2D':'2H'];},
    belooft:{XX:h=>mx(h)>=5,'2C':h=>h.len[C]>=4&&h.len[D]>=4,'2D':h=>h.len[D]>=4&&h.len[H]>=4,'2H':h=>h.len[H]>=4&&h.len[S]>=4,'2S':h=>h.len[S]>=5}});
  for(const [v,st,nu] of [['2D','3C',D],['2H','3D',H],['2S','3H',S]]){ const M=[S,H].filter(i=>i!==nu);
    r(T,'Rubensohl na '+v+': kleur op 2-niveau is spelen, transfers vanaf 2SA, naar hun kleur = Stayman',{opp:'std', bij:()=>on('rubensohl'), na:pp('1N '+v), als:h=>h.hcp>=10&&h.hcp<=14&&M.some(i=>h.len[i]===4)&&M.every(i=>h.len[i]<=4)&&mx(h)<=4&&h.len[nu]<=3, moet:[st],
      belooft:Object.assign({'2H':h=>h.len[H]>=5&&h.hcp<=9,'2S':h=>h.len[S]>=5&&h.hcp<=9,'2N':h=>h.len[C]>=5},v==='2D'?{'3C':h=>h.hcp>=8&&(h.len[S]===4||h.len[H]===4),'3D':h=>h.len[H]>=5,'3H':h=>h.len[S]>=5}:v==='2H'?{'3C':h=>h.len[D]>=5,'3D':h=>h.hcp>=8&&h.len[S]===4,'3H':h=>h.len[S]>=5}:{'3C':h=>h.len[D]>=5,'3D':h=>h.len[H]>=5,'3H':h=>h.hcp>=8&&h.len[H]===4})}); }
  r(T,'Rubensohl: transfer met vijfkaart hoog en manchekracht',{opp:'std', bij:()=>on('rubensohl'), na:pp('1N 2S'), als:h=>h.len[H]===5&&tus(h.hcp,10,14)&&mx(h)===5&&h.len[S]<=3, moet:['3D']});
  r(T,'Rubensohl: zwak met een vijfkaart op 2-niveau spelen',{opp:'std', bij:()=>on('rubensohl')&&state.rubm!=='inv', na:pp('1N 2D'), als:h=>tus(h.hcp,3,8)&&(h.len[H]===5)!==(h.len[S]===5)&&Math.min(h.len[H],h.len[S])<=3&&mx(h)===5, moet:h=>[h.len[H]===5?'2H':'2S']});
  r(T,'Rubensohl: 8 punten met een zeskaart, net als zwak: transfer',{opp:'std', bij:()=>on('rubensohl')&&state.rubm!=='inv', na:pp('1N 2H'), als:h=>h.hcp===8&&h.len[D]===6&&mx(h)===6&&h.len[S]<=3&&h.len[C]<=3, moet:['3C']});      // v855
  for(const [v,b,si] of [['2D','3D',H],['2H','3H',S]]){      // v891: de transfer die met hun kleur samenvalt
    r(T,'Rubensohl na 1 klaveren en '+v+': '+b+' toont een vijfkaart in de kleur erboven',{opp:'std', bij:()=>on('rubensohl'), na:'1C '+v, belooft:{[b]:h=>h.len[si]>=5}});
    r(T,'Rubensohl na 1 klaveren en '+v+': de openaar voert '+b+' uit',{opp:'std', bij:()=>on('rubensohl'), na:'1C '+v+' '+b+' pas', als:h=>tus(h.hcp,12,13)&&mx(h)<=5&&h.len[C]>=3, moet:[si===H?'3H':'3S']}); }
  for(const v of ['2D','2H','2S']) r(T,'Rubensohl na 1 klaveren en '+v+': 2SA is de transfer naar klaveren, nooit natuurlijk',{opp:'std', bij:()=>on('rubensohl'), na:'1C '+v, belooft:{'2N':h=>h.len[C]>=5}});      // v928
  // ---------- Volgbiedingen ----------
  const V='Volgbod', dr='pas pas pas ';
  for(const o of ['1C','1D','1H','1S']){ const oi='SHDC'.indexOf(o[1]), na=[o,dr+o], een=[S,H,D].filter(i=>i<oi), U=[0,1,2,3].filter(i=>i!==oi), un=U.filter(i=>i>oi);
    r(V,'1-niveau 5k+, 8–15; 2-niveau 11–15 ('+o+')',{bij:()=>on('volgbod'), na, als:h=>{const l=U.filter(i=>h.len[i]>=5);return l.length===1&&h.len[l[0]]===5&&goed(h,l[0])&&mx(h)===5&&(l[0]<oi?tus(h.hcp,9,14):tus(h.hcp,12,14))&&h.len[oi]>=3&&!(bal(h)&&h.hcp>=15);}, moet:h=>{const i=U.find(i=>h.len[i]===5);return [(i<oi?'1':'2')+K[i]];},
      belooft:Object.fromEntries([...een.map(i=>['1'+K[i],h=>h.len[i]>=5&&tus(h.hcp,7,17)]),...un.map(i=>['2'+K[i],h=>h.len[i]>=5&&tus(h.hcp,10,17)])])});
    r(V,'sprongvolgbod zwak: zeskaart, 6–10 ('+o+')',{bij:()=>on('volgbod')&&jovV()==='zwak'&&o!=='1S', na, als:h=>{const l=een.find(i=>h.len[i]===6);return l!==undefined&&tus(h.hcp,6,9)&&goed(h,l)&&h.len.every((n,i)=>i===l||n<=3);}, moet:h=>['2'+K[een.find(i=>h.len[i]===6)]], belooft:Object.fromEntries(een.map(i=>['2'+K[i],h=>h.len[i]===6&&tus(h.hcp,5,10)]))});
    for(const kw of [false,true]) r(V,'storend 3-niveau: zevenkaart'+(kw?', kwetsbaar 2 van AHV of 3 van AHVB10':'')+' ('+o+')',{bij:()=>on('volgbod')&&stoV()!=='agr', kw, na, als:h=>{const i=h.len.findIndex(n=>n===7);return i>=0&&i!==oi&&goed(h,i)&&tus(h.hcp,5,8)&&h.len.every((n,j)=>j===i||n<=3);}, moet:h=>{const i=h.len.findIndex(n=>n===7);return [jovV()==='sterk'&&i>oi?(kw?'pas':'4'+K[i]):'3'+K[i]];}, belooft:Object.fromEntries(U.map(i=>['3'+K[i],h=>jovV()==='sterk'&&i>oi?h.len[i]===6&&tus(h.hcp,16,18):h.len[i]>=6&&(h.len[i]>=7||un.includes(i))&&(h.hcp<=11||jovV()!=='zwak'&&h.len[i]===6)&&(!kw||goed(h,i)||hon(h,i,10)>=3)]))});
    r(V,'1SA: 15–18 evenwichtig met stop, met de Berry-grenzen 15–17 ('+o+')',{bij:()=>on('volgbod'), na:o, als:h=>bal(h)&&tus(h.hcp,15,state.bgr==='berry'?17:18)&&stop(h,oi)&&!U.some(i=>h.len[i]>=5)&&h.len[oi]>=3, moet:['1N'], belooft:{'1N':h=>tus(h.hcp,15,state.bgr==='berry'?17:18)&&stop(h,oi)&&mn(h)>=1}});
    r(V,'informatiedoublet: 12+, kort in hun kleur ('+o+')',{bij:()=>on('doublet'), na:o, als:h=>(h.hcp===12?mn(h)<=1||[0,1].filter(i=>i!==oi).every(i=>h.len[i]===4):tus(h.hcp,13,17))&&h.len[oi]<=2&&U.every(i=>h.len[i]>=3&&h.len[i]<=4)&&!(tus(h.hcp,15,18)&&stop(h,oi)), moet:['X'], belooft:{X:h=>h.hcp>=16||h.hcp>=12&&h.len[oi]<=2||h.hcp>=14&&h.len[oi]===3&&U.every(i=>h.len[i]>=3)||h.hcp===11&&oi>=2&&h.len[oi]<=1&&U.every(i=>h.len[i]>=(i<=1?4:3))}});
    r(V,'Upper cuebid: 5-5 in de hoogste ongeboden kleuren ('+o+')',{bij:()=>on('uppercue')&&!on('michaels'), na, als:h=>h.len[U[0]]===5&&h.len[U[1]]===5&&goed(h,U[0])&&goed(h,U[1])&&h.hcp<=10, moet:['2'+o[1]], belooft:{['2'+o[1]]:h=>h.len[U[0]]>=5&&h.len[U[1]]>=5}});
    r(V,'Unusual 2SA: 5-5 laagste ongeboden kleuren ('+o+')',{bij:()=>on('unusual'), na, als:h=>h.len[U[1]]===5&&h.len[U[2]]===5&&goed(h,U[1])&&goed(h,U[2])&&h.hcp<=10, moet:['2N'], belooft:{'2N':h=>h.len[U[1]]>=5&&h.len[U[2]]>=5}}); }
  r(V,'Unusual 4SA over hun 4 harten/schoppen: beide lage kleuren',{bij:()=>on('unusual'), na:['1H pas 4H','1S pas 4S','4H','4S'], kw:false, als:h=>h.len[C]>=5&&h.len[D]>=5&&h.len[S]<=1&&h.len[H]<=1&&goed(h,C)&&goed(h,D)||h.len[C]>=5&&h.len[D]>=5&&top2(h)>=11&&goed(h,C)&&goed(h,D)&&h.hcp<=14&&h.len[S]<=1&&h.len[H]<=1, moet:['4N'], belooft:{'4N':h=>h.len[C]>=5&&h.len[D]>=5}});
  r(V,'Unusual 4SA niet na een pas',{bij:()=>on('unusual'), na:['pas pas pas 4H','pas 1H pas 4H','pas pas pas 4S'], belooft:{'4N':h=>false}});
  r(V,'informatiedoublet t/m 3 schoppen: 12+, kort',{bij:()=>on('doublet')&&tdlV()==='3S', na:['2H','2S','3C','3D','3H','3S'], als:(h,na)=>{const i='SHDC'.indexOf(na[1]);return tus(h.hcp,na[0]==='2'?13:15,na[0]==='2'?14:16)&&!stop(h,i)&&h.len[i]<=2&&h.len.every((n,j)=>j===i||(n>=3&&n<=4));}, moet:['X'], belooft:{X:(h,na)=>h.hcp>=16||h.hcp>=12&&h.len['SHDC'.indexOf(na[1])]<=3||na[0]==='2'&&h.hcp===11&&h.len['SHDC'.indexOf(na[1])]<=1}});
  for(const [o,y,a,b] of [['1C','1H',S,D],['1D','1S',H,C],['1H','1S',D,C],['1C','1S',H,D],['1D','1H',S,C],['1C','1D',S,H]]) r(V,'doublet na '+o+' – pas – '+y+': de twee ongeboden kleuren, 12+',{bij:()=>on('doublet'), na:o+' pas '+y, als:h=>h.len[a]>=4&&h.len[b]>=4&&tus(h.hcp,12,16)&&mx(h)<=5&&!(h.len[a]===5&&h.len[b]===5)&&Math.max(h.len[a],h.len[b])===4, moet:['X'], belooft:{X:h=>h.hcp>=17||h.hcp>=12&&h.len[a]>=4&&h.len[b]>=4}});
  r(V,'nieuwe kleur na partners volgbod: niet forcing, vijfkaart 10–12 of zeskaart 8–12',{bij:()=>on('volgbod')&&!/^f/.test(nkvV()), na:['1C 1S pas','1D 1S pas','1C 1H pas','pas 1C 1H pas'], als:(h,na)=>{const w=na.split(' ').filter(x=>x!=='pas'),v='SHDC'.indexOf(w[1][1]),o='SHDC'.indexOf(w[0][1]);const i=[0,1,2,3].find(i=>i!==v&&i!==o&&h.len[i]>=5);return i!==undefined&&h.len[v]<=2&&(h.len[i]===5?tus(h.hcp,10,12):h.len[i]===6&&tus(h.hcp,8,12))&&!stop(h,o)&&h.len[o]<=4&&h.len.filter(n=>n>=5).length===1;}, moet:(h,na)=>{const w=na.split(' ').filter(x=>x!=='pas'),v='SHDC'.indexOf(w[1][1]),o='SHDC'.indexOf(w[0][1]),i=[0,1,2,3].find(i=>i!==v&&i!==o&&h.len[i]>=5);return [(bidRank('1'+K[i])>bidRank(w[1])?'1':'2')+K[i]];},
    belooft:{'2D':(h,na)=>/1D/.test(na)||h.len[D]>=6&&h.hcp>=8||h.len[D]>=5&&h.hcp>=10,'2H':(h,na)=>/1H/.test(na)||h.len[H]>=6&&h.hcp>=8||h.len[H]>=5&&h.hcp>=10,'1S':h=>h.len[S]>=6&&h.hcp>=8||h.len[S]>=5&&h.hcp>=10}});
  r(V,'responsief doublet na een lage kleur: punten, beide hoge kleuren',{bij:()=>on('responsive'), na:['1C X 2C','1D X 2D','pas 1C X 2C'], als:h=>h.len[S]===4&&h.len[H]===4&&tus(h.hcp,8,11), moet:['X'], belooft:{X:h=>h.hcp>=8&&(h.len[S]===h.len[H]||h.hcp>=12)}});
  { const WF='Wolff sign-off', aan=()=>on('wolff')&&!on('twalsh'), zw=h=>tus(h.hcp,4,5)&&h.len[S]===5&&h.len[H]<=3&&h.len[D]<=4&&h.len[C]<=4, op=n=>h=>tus(h.hcp,18,19)&&bal(h)&&h.len[S]===n&&h.len[H]<=3&&h.len[D]<=4&&h.len[C]>=4;      // v940
    r(WF,'3 klaveren met een zwakke hand en een vijfkaart schoppen',{bij:aan, na:'1C pas 1S pas 2N pas', als:zw, moet:['3C']});
    r(WF,'de openaar steunt met een driekaart',{bij:aan, na:'1C pas 1S pas 2N pas 3C pas', als:op(3), moet:['3S']});
    r(WF,'de openaar biedt verplicht 3 ruiten zonder driekaart',{bij:aan, na:'1C pas 1S pas 2N pas 3C pas', als:op(2), moet:['3D']});
    r(WF,'de antwoorder biedt 3 schoppen om te spelen',{bij:aan, na:'1C pas 1S pas 2N pas 3C pas 3D pas', als:zw, moet:['3S']});
    r(WF,'de openaar past op het eindcontract',{bij:aan, na:'1C pas 1S pas 2N pas 3C pas 3D pas 3S pas', als:op(2), moet:['pas']});
    r(WF,'zonder Wolff past de zwakke hand op 2SA',{bij:()=>!on('wolff')&&!on('twalsh'), na:'1C pas 1S pas 2N pas', als:zw, moet:['pas']});
    r(WF,'de antwoorder past na de steun',{bij:aan, na:'1C pas 1S pas 2N pas 3C pas 3S pas', als:zw, moet:['pas']}); }
  { const KK='Kokish-relay', aan=()=>on('kokish')&&kokishAan(), vl=h=>['3334','2344','2335'].includes([...h.len].sort().join(''))&&h.len[S]<5&&h.len[H]<5;      // v938
    r(KK,'2 harten = relay met de sterke evenwichtige hand',{bij:aan, na:'2C pas 2D pas', als:h=>vl(h)&&tus(h.hcp,N2HI+3,N2HI+5), moet:['2H']});
    r(KK,'direct 2SA met de hand net boven de 2SA-opening',{bij:aan, na:'2C pas 2D pas', als:h=>vl(h)&&tus(h.hcp,N2HI+1,N2HI+2), moet:['2N']});
    r(KK,'partner biedt verplicht 2 schoppen',{bij:aan, na:'2C pas 2D pas 2H pas', als:h=>h.hcp<=7, moet:['2S']});
    r(KK,'na de relay: 2SA met de evenwichtige hand',{bij:aan, na:'2C pas 2D pas 2H pas 2S pas', als:h=>vl(h)&&tus(h.hcp,N2HI+3,N2HI+5), moet:['2N']});
    r(KK,'na de relay: 3 harten met een zeskaart',{bij:aan, na:'2C pas 2D pas 2H pas 2S pas', als:h=>h.len[H]===6&&h.len[S]<=3&&h.len[D]<=3&&h.len[C]<=3&&tus(h.hcp,22,25), moet:['3H']});
    r(KK,'na de relay: vijfkaart harten en een vierkaart ernaast',{bij:aan, na:'2C pas 2D pas 2H pas 2S pas', als:h=>h.len[H]===5&&h.len[D]===4&&h.len[C]<=3&&h.len[S]<=3&&mn(h)<=1&&tus(h.hcp,22,25), moet:['3D']});
    r(KK,'na 2SA via de relay: transfer met een vijfkaart schoppen',{bij:()=>aan()&&on('jacoby')&&on('na2sa'), na:'2C pas 2D pas 2H pas 2S pas 2N pas', als:h=>h.len[S]===5&&h.len[H]<=3&&h.len[D]<=4&&h.len[C]<=4&&tus(h.hcp,2,6), moet:['3H']});
    r(KK,'na 2SA via de relay past partner niet',{bij:aan, na:'2C pas 2D pas 2H pas 2S pas 2N pas', als:h=>h.hcp<=2&&mx(h)<=4, moet:['3N','3C']}); }
  { const dp=h=>h.len.reduce((a,n)=>a+Math.max(0,3-n),0), w=h=>h.hcp+dp(h);      // v936: maximumdoublet
    for(const [M,x] of [[S,H],[H,D]]){ const k=K[M], na='1'+k+' 2'+K[x]+' 2'+k+' 3'+K[x], op=h=>h.len[M]>=5&&h.len[M]<=6&&h.len[x]<=2&&h.len.every((n,i)=>i===M||n<=4)&&h.hcp>=13, st=h=>tus(h.hcp,6,9)&&h.len[M]>=3&&h.len[M]<=4&&h.len[x]<=3&&mx(h)<=5;
      r(V,'maximumdoublet: uitnodiging met 16–17, korte kleuren meegeteld ('+na+')',{bij:()=>on('maxdbl'), na:[na,'1'+k+' pas 2'+k+' 3'+K[x]], als:h=>op(h)&&tus(w(h),16,17), moet:['X'], belooft:{X:h=>h.len[M]>=4&&tus(w(h),16,17)}});
      r(V,'maximumdoublet: met 18 of meer zelf de manche ('+na+')',{bij:()=>on('maxdbl'), na, als:h=>op(h)&&tus(w(h),18,20)&&h.hcp<=18, moet:['4'+k]});
      r(V,'maximumdoublet: partner biedt de manche met 9 of meer ('+na+' X pas)',{bij:()=>on('maxdbl'), na:na+' X pas', als:h=>st(h)&&w(h)>=9, moet:['4'+k]});
      r(V,'maximumdoublet: partner wijst af met minder dan 9 ('+na+' X pas)',{bij:()=>on('maxdbl'), na:na+' X pas', als:h=>st(h)&&w(h)<=8, moet:['3'+k]});
      r(V,'maximumdoublet: de openaar past na de afwijzing ('+na+' X pas 3'+k+' pas)',{bij:()=>on('maxdbl'), na:na+' X pas 3'+k+' pas', als:h=>op(h)&&tus(w(h),16,17), moet:['pas']}); } }
  r(V,'responsief doublet na een hoge kleur: punten, geen duidelijke kleur',{bij:()=>on('responsive'), na:['1H X 2H','1S X 2S'], als:h=>h.len[C]===4&&h.len[D]===4&&h.len[S]<=3&&h.len[H]<=3&&tus(h.hcp,8,11), moet:['X'], belooft:{X:h=>h.hcp>=8}});
  for(const [na,a,b,st] of [['1D 1S 2D',H,C,S],['1C 1S 2C',H,D,S],['1S 2C 2S',H,D,C],['1D 1H 2D',S,C,H]]) r(V,'responsief doublet na partners volgbod en hun steun: '+na,{bij:()=>on('responsive'), na, als:h=>h.len[a]===4&&h.len[b]===4&&h.len[st]<=2&&!stop(h,'SHDC'.indexOf(na[1]))&&h.len.every((n,i)=>i===a||i===b||n<=3)&&tus(h.hcp,8,10), moet:['X']});
  r(V,'tegen hun 1SA: DONT',{bij:()=>on('dont'), na:['1N','pas pas pas 1N','1N pas pas'], als:h=>tus(h.hcp,9,13)&&top2(h)>=9&&(mx(h)===6&&top2(h)===9||h.len.filter(n=>n>=4).length===2&&mx(h)===5&&hon(h,h.len.indexOf(5),10)>=2), moet:h=>{const s=h.len.findIndex(n=>n===6);if(s>=0)return s===S?['X','2S']:['X'];return [h.len[C]>=4?'2C':h.len[D]>=4?'2D':'2H'];},
    belooft:{X:h=>mx(h)>=6,'2C':h=>h.len[C]>=4&&Math.max(h.len[S],h.len[H],h.len[D])>=4,'2D':h=>h.len[D]>=4&&Math.max(h.len[S],h.len[H])>=4,'2H':h=>h.len[H]>=4&&h.len[S]>=4,'2S':h=>h.len[S]>=5}});
  r(V,'DONT: partner noemt een eigen zevenkaart schoppen',{bij:()=>on('dont')&&!on('cappelletti'), na:['1N X pas','1N 2C pas'], als:(h,na)=>h.len[S]===7&&h.hcp<=12&&(/X/.test(na)||h.len[C]<=2), moet:['2S']});
  r(V,'DONT: partner antwoordt op het doublet met 2 klaveren',{bij:()=>on('dont'), na:'1N X pas', als:h=>mx(h)<=5&&h.hcp<=12, moet:['2C']});
  r(V,'tegen hun Multi 2 ruiten',{bij:()=>on('tegenmulti')&&state.tmv!=='bergen', multi:1, na:'2D', als:h=>(bal(h)&&mx(h)<=4&&tus(h.hcp,13,15))||h.hcp>=19||([S,H].some(i=>h.len[i]===5&&goed(h,i))&&tus(h.hcp,12,14)&&h.len[S]!==h.len[H]&&mx(h)===5)||(bal(h)&&mx(h)<=4&&tus(h.hcp,16,18)), moet:h=>{if(h.hcp>=19)return ['X'];const m=[S,H].find(i=>h.len[i]===5);if(m!==undefined)return ['2'+K[m]];return h.hcp>=16&&[S,H].every(i=>stop(h,i))?['2N']:['X'];},
    belooft:{X:h=>h.hcp>=19||tus(h.hcp,13,15)&&bal(h)||h.hcp>=16&&(!bal(h)||![S,H].every(i=>stop(h,i))),'2H':h=>h.len[H]>=5&&tus(h.hcp,12,15),'2S':h=>h.len[S]>=5&&tus(h.hcp,12,15),'2N':h=>tus(h.hcp,16,18)&&bal(h)}});
  // ---------- Slem ----------
  const SL='Slem', rk=(h,t)=>{const k=az(h,t),o=state.rkc!=='3014';return k===1||k===4?(o?'5C':'5D'):k===0||k===3?(o?'5D':'5C'):k===5?'5H':vr(h,t)?'5S':'5H';};
  for(const [t,na] of [[S,'1S pas 2N pas 4S pas 4N pas'],[H,'1H pas 2N pas 4H pas 4N pas'],[S,'1S pas 2S pas 4N pas'],[S,'pas pas 1S pas 2S pas 4N pas'],[H,'pas pas 1H pas 2H pas 4N pas'],[S,'1S 2C 2S pas 4N pas'],[S,'1C pas 1S pas 2S pas 4N pas'],[H,'1D pas 1H pas 2H pas 4N pas']]){
    r(SL,'RKC: antwoorden (1430 of 3014) ('+na+')',{bij:()=>!(on('bergen')&&BASE==='4h')&&on('rkcb')&&(!/2N/.test(na)||on('jac2n')&&!jacBerry())&&!(on('twalsh')&&/^1C/.test(na)), na, als:h=>true, moet:h=>[rk(h,t)]}); }
  for(const [t,k5,vraag] of [[S,'5C','5D'],[S,'5D','5H'],[H,'5C','5D']]) r(SL,'troefvrouw vragen: zonder vrouw 5 in troef, met vrouw klein slem ('+K[t]+' '+k5+' '+vraag+')',{bij:jac, na:'1'+K[t]+' pas 2N pas 4'+K[t]+' pas 4N pas '+k5+' pas '+vraag+' pas', als:h=>true, moet:h=>vr(h,t)?['6'+K[t],'6C','6D','6H','5N']:['5'+K[t]]});
  for(const [t,k5] of [[S,'5S'],[S,'5C'],[H,'5D']]) r(SL,'5SA: heren buiten troef ('+K[t]+' '+k5+')',{bij:()=>jac()&&state.rkh!=='spec', na:'1'+K[t]+' pas 2N pas 4'+K[t]+' pas 4N pas '+k5+' pas 5N pas', als:h=>true, moet:h=>['6'+'CDHS'[[0,1,2,3].filter(i=>i!==t&&h.suits[i].includes(13)).length]]});
  r(SL,'DOPI: hun bod na 4SA: doublet 0, pas 1',{bij:()=>jac()&&on('dopi')&&state.dopv!=='depo', na:['1S pas 2N pas 4S pas 4N 5C','1S pas 2S pas 4N 5D'], als:h=>az(h,S)<=1, moet:h=>[az(h,S)===0?'X':'pas']});
  r(SL,'ROPI: hun doublet op 4SA: redoublet 0, pas 1',{bij:()=>jac()&&on('dopi'), na:['1S pas 2N pas 4S pas 4N X','1S pas 2S pas 4N X'], als:h=>az(h,S)<=1, moet:h=>[az(h,S)===0?'XX':'pas']});
  r(SL,'Exclusion: de aas in de renonce telt niet, stappen 1/4 | 0/3 | 2 zonder V | 2 met V',{bij:()=>jac()&&on('exclusion')&&EXR()==='1430', na:['1S pas 2S pas 5D pas'], als:h=>true, moet:h=>{const k=az(h,S)-(h.suits[D].includes(14)?1:0);return [k===1||k===4?'5H':k===0||k===3?'5S':vr(h,S)?'6C':'5N'];}});
  r(SL,'controlebiedingen: een nieuwe kleur toont een aas, heer, singleton of renonce',{bij:()=>on('controle')&&on('jac2n')&&!jacBerry()&&state.ctrl!=='klassiek', na:['1S pas 2N pas 3S pas','1H pas 2N pas 3H pas'], belooft:{'4C':h=>ctl(h,C),'4D':h=>ctl(h,D)&&!ctl(h,C),'3S':h=>ctl(h,S)}});
  // ---------- Overig ----------
  const O='Overig';
  for(const [M,na] of [[H,'1C pas 1H pas 1N pas'],[S,'1C pas 1S pas 1N pas'],[S,'1D pas 1S pas 1N pas'],[H,'1D pas 1H pas 1N pas']]) r(O,'Checkback: vijfkaart en 11+ → 2 klaveren ('+na+')',{bij:chk, na:pp(na), als:h=>h.len[M]===5&&tus(h.hcp,11,15)&&h.len[1-M]<=3&&mx(h)===5, moet:['2C'], belooft:{'2C':h=>h.len[M]>=5&&h.hcp>=10}});
  r(O,'Checkback: openaar toont driekaart steun, vierkaart harten, anders 2 ruiten',{bij:chk, na:['1C pas 1S pas 1N pas 2C pas','1D pas 1S pas 1N pas 2C pas'], als:h=>true, moet:h=>[h.len[S]>=3?'2S':h.len[H]===4?'2H':'2D']});
  for(const [M,m,na] of [[S,C,'1C pas 1S pas 1N pas 2C pas 2D pas'],[S,D,'1D pas 1S pas 1N pas 2C pas 2D pas'],[H,C,'1C pas 1H pas 1N pas 2C pas 2D pas'],[H,D,'1D pas 1H pas 1N pas 2C pas 2D pas']]) r(O,'Checkback: daarna 3 in partners lage kleur = 4+k, 13+, mancheforcing ('+na+')',{bij:chk, na:pp(na), als:h=>h.len[M]===5&&h.len[m]>=4&&tus(h.hcp,13,16)&&[0,1,2,3].some(i=>i!==M&&i!==m&&h.len[i]<=1&&!h.suits[i].includes(14)), moet:[m===C?'3C':'3D'], belooft:{[m===C?'3C':'3D']:h=>h.len[m]>=4&&h.hcp>=13}});
  r(O,'Checkback: openaar past niet op 3 in een lage kleur',{bij:chk, na:['1C pas 1S pas 1N pas 2C pas 2D pas 3C pas','1D pas 1H pas 1N pas 2C pas 2D pas 3D pas'], als:h=>true, moet:['3D','3H','3S','3N','4C','4D']});
  r(O,'Checkback: openaar na 1 harten',{bij:chk, na:['1C pas 1H pas 1N pas 2C pas'], als:h=>true, moet:h=>[h.len[H]>=3?'2H':'2D']});
  r(O,'Vierde kleur: vanaf een uitnodiging (11+)',{bij:()=>on('vierde')&&!on('twalsh'), na:['1C pas 1H pas 1S pas','1D pas 1S pas 2C pas','1H pas 1S pas 2C pas'], belooft:{'2D':(h,na)=>/1D/.test(na)||h.hcp>=11,'2H':(h,na)=>/1H/.test(na)||h.hcp>=11}});
  r(O,'Vierde kleur: openaar toont driekaart steun, anders SA met dekking, en past niet',{bij:()=>on('vierde')&&!on('twalsh'), na:['1C pas 1H pas 1S pas 2D pas','1H pas 1S pas 2C pas 2D pas'], als:(h,na)=>{const y=/1C/.test(na)?H:S;return h.len[y]===3||stop(h,D)&&h.len[y]<=2&&mx(h)<=5;}, moet:(h,na)=>{const y=/1C/.test(na)?H:S;return h.len[y]===3?['2'+K[y],'3'+K[y]]:['2N','3N'];}});
  r(O,'Vierde kleur is forcing',{bij:()=>on('vierde')&&!on('twalsh'), na:['1C pas 1H pas 1S pas 2D pas','1H pas 1S pas 2C pas 2D pas','1D pas 1S pas 2C pas 2H pas'], als:h=>true, moet:['*niet pas']});
  r(O,'Reverse: 16+, vierkaart naast een langere eerste kleur',{bij:()=>on('reverse')&&!on('twalsh'), na:['1C pas 1S pas','1D pas 1S pas','1C pas 1H pas'], als:(h,na)=>{const o='SHDC'.indexOf(na[1]),y='SHDC'.indexOf(na[8]),i=[H,D].find(i=>i<o&&i!==y&&h.len[i]===4);return i!==undefined&&h.len[o]===5&&h.len[y]<=2&&tus(h.hcp,16,20)&&!bal(h)&&h.len.filter(n=>n>=4).length===2;}, moet:(h,na)=>{const o='SHDC'.indexOf(na[1]),y='SHDC'.indexOf(na[8]),i=[H,D].find(i=>i<o&&i!==y&&h.len[i]===4);return ['2'+K[i]];}, belooft:{'2D':(h,na)=>/1D/.test(na)||h.hcp>=16&&h.len[C]>=h.len[D],'2H':(h,na)=>/1H/.test(na)||h.hcp>=16&&h.len['SHDC'.indexOf(na[1])]>h.len[H]}});
  // v800: twee afspraken die partner niet nakwam
  r(A1,'1SA – transfer – 2SA – 3SA: partner heeft geen driekaart mee, vijfkaart past',{bij:()=>on('jacoby'), na:['1N pas 2D pas 2H pas 2N pas 3N pas','1N pas 2H pas 2S pas 2N pas 3N pas'], als:(h,na)=>h.len[/2D/.test(na)?H:S]===5&&h.len[/2D/.test(na)?S:H]<=3&&tus(h.hcp,8,9), moet:['pas']});
  r(O,'2SA – transfer – 3SA: openaar kiest de hoge kleur met driekaart of meer',{bij:()=>on('jacoby')&&C2!=='sa', na:['2N pas 3D pas 3H pas 3N pas','2N pas 3H pas 3S pas 3N pas'], als:h=>true, moet:(h,na)=>{const i=/3D/.test(na)?H:S;return [h.len[i]>=3?'4'+'SHDC'[i]:'pas'];}});
  r(O,'Na een sprong in een nieuwe kleur (19+) past de openaar niet onder de manche',{bij:()=>!on('twalsh'), na:['1D pas 1H pas 3C pas 3D pas','1D pas 1S pas 3C pas 3D pas','1C pas 1H pas 3D pas 3H pas'], als:h=>true, moet:['*niet pas']});
  r(O,'Reverse, dan zwak 2SA: openaar met 18+ biedt 3SA, met 16-17 past hij',{bij:()=>on('reverse')&&!on('twalsh'), na:['1C pas 1S pas 2H pas 2N pas','1D pas 1S pas 2H pas 2N pas','1C pas 1S pas 2D pas 2N pas','1C pas 1H pas 2D pas 2N pas'], als:(h,na)=>{const o='SHDC'.indexOf(na[1]),t='SHDC'.indexOf(na[15]),y='SHDC'.indexOf(na[8]);return h.len[o]===5&&h.len[t]===4&&h.len[y]<=2&&tus(h.hcp,16,19);}, moet:h=>[h.hcp>=18?'3N':'pas']});
  r(O,'Reverse is forcing: antwoorder past niet',{bij:()=>on('reverse')&&!on('twalsh'), na:['1C pas 1S pas 2H pas','1D pas 1S pas 2H pas','1C pas 1S pas 2D pas','1C pas 1H pas 2D pas'], als:h=>true, moet:['*niet pas']});
  // ---------- v947: biedgrenzen van Berry5 voor Clubspelers ----------
  { const BG='Biedgrenzen Berry5', aan=()=>state.bgr==='berry', g4=h=>h.len[S]<4&&h.len[H]<4, vl=h=>bal(h)&&g4(h)&&h.len[D]<5&&h.len[C]<5, l5=h=>bal(h)&&g4(h)&&(h.len[D]===5||h.len[C]===5);
    r(BG,'na 1SA: 2SA met 9 punten',{bij:aan, na:['1N pas'], als:h=>vl(h)&&h.hcp===9, moet:['2N']});
    r(BG,'na 1SA: pas met 8 punten zonder vijfkaart laag',{bij:aan, na:['1N pas'], als:h=>vl(h)&&h.hcp===8, moet:['pas']});
    r(BG,'na 1SA: vijfkaart laag telt een punt extra (8 → 2SA, 9 → 3SA)',{bij:aan, na:['1N pas'], als:h=>l5(h)&&tus(h.hcp,8,9), moet:h=>[h.hcp===8?'2N':'3N']});
    r(BG,'na een transfer: 3SA met 9 punten',{bij:()=>aan()&&on('jacoby'), na:['1N pas 2D pas 2H pas'], als:h=>bal(h)&&h.len[H]===5&&h.len[S]<4&&h.hcp===9, moet:['3N']});
    r(BG,'1SA-volgbod is 15–17: met 18 eerst doublet',{bij:()=>aan()&&on('volgbod')&&on('doublet'), na:['1H'], als:h=>bal(h)&&mx(h)===4&&h.len[H]===3&&stop(h,H)&&h.hcp===18, moet:['X']});
    r(BG,'1 schoppen – 2 harten: vijfkaart, vanaf 10',{bij:()=>aan()&&!t21(), na:['1S pas'], als:h=>h.len[H]===5&&h.len[S]<=2&&mx(h)===5&&h.hcp===10, moet:['2H']});
    r(BG,'zonder de Berry-grenzen: 2SA na 1SA ook met 8 punten',{bij:()=>!aan()&&!puppet(), na:['1N pas'], als:h=>vl(h)&&h.hcp===8, moet:['2N']});
  }
}
