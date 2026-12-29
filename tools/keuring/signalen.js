// Signaleren de robots eerlijk, volgens de systeemkaart van hun kant? node tools/keuring/signalen.js [poort] [spellen] [zaad]
// (Bas, 27 dec 2026: "Ja, allebei"; het lengtesignaal van de robot klopte maar in de helft van de gevallen met zijn hand.)
// Robots spelen hele spellen op willekeurige signaalafspraken. Van elk signaal wordt de tekst uit het slagenoverzicht gelezen en hier, los van de app, met de hand vergeleken.
const L = require('./lib'), fs = require('fs'), path = require('path');
(async()=>{ const [port, N, zaad] = [+(process.argv[2]||8765), +(process.argv[3]||240), +(process.argv[4]||1)], b = await L.browser(), W = 3;
  const deel = async w => { const p = await L.pagina(await L.context(b), port); await p.addScriptTag({content:fs.readFileSync(path.join(L.root, 'tools/controle/lib.js'), 'utf8')});
    return p.evaluate(async ([N, zaad])=>{ zaai(zaad); await ddsLoad();
      { let klok = Date.now(), t = 0; Date.now = ()=>Math.floor(klok += 0.5); performance.now = ()=>(t += 0.5); }      // eigen klok, dus met hetzelfde zaad dezelfde spellen
      const uit = {spellen:0, n:{}, kost:0, F:[]}, fout = (s, ex) => { if(uit.F.length<12) uit.F.push(s+' ['+ex+']'); }, KN = '23456789TBVHA', NM = ['schoppen', 'harten', 'ruiten', 'klaveren'], kies = a => a[Math.floor(Math.random()*a.length)];
      const kn = c => 'SHDC'[gSuit(c)]+KN[gRank(c)-2], tel = (k, ok) => { const a = uit.n[k] = uit.n[k]||[0, 0]; a[0] += ok; a[1]++; }, stand = () => [ATT, CNT, DIS, FIRST, SMITH, LEAD_AK, state.att, state.cnt, state.dis, state.first, state.smith].join();
      const ks = Object.keys(PRESETS), eigen = () => { const o = {att:kies(['hoog', 'laag', 'oneven']), cnt:kies(['std', 'rev']), dis:kies(['aanaf', 'lav', 'ital', 'rev']), first:kies(['att', 'att', 'cnt', 'ak']), smith:Math.random()<.25, leadLen:kies(['4', 'rom', 'rl']), leadSuit:kies(['4', 'rom', 'rl', 'rl'])}; Object.assign(state, o); sigSync(); LEAD_SA = o.leadLen; LEAD_SUIT = o.leadSuit; return o; };
      for(let t=0;t<N;t++){ CT.apply(ks[t%ks.length]);
        // de andere kant speelt zijn eigen signalen, en daarna is alles weer zoals het was
        eigen(); const voor = stand(), ander = {att:kies(['hoog', 'laag']), cnt:CNT==='std' ? 'rev' : 'std', dis:DIS==='lav' ? 'ital' : 'lav', first:FIRST==='att' ? 'cnt' : 'att', smith:!SMITH}, in1 = withSysObj(Object.assign({}, oppSysOf()||STDSYS, ander), ()=>[ATT, CNT, DIS, FIRST, SMITH].join(), true);
        if(in1!==[ander.att, ander.cnt, ander.dis, ander.first, ander.smith].join()) fout('de andere kant signaleert niet volgens zijn eigen kaart', in1); if(stand()!==voor) fout('signaalafspraken niet teruggezet', voor+' werd '+stand());
        const HB = CT.deal(), dl = t%4, x = CT.sim(HB, dl, ''), ct = brContract(x.calls, dl); if(!ct) continue; uit.spellen++;
        const k = (2-ct.decl+4)%4, H = []; for(let s=0;s<4;s++) H[(s+k)%4] = HB[s];
        const st = {hands:H.map(h=>h.slice()), trump:ct.trump, turn:3, trick:[], played:[], voids:[{}, {}, {}, {}], defSuit:null, ns:0, ew:0, over:false, level:ct.level, contract:ct.level+(ct.trump===4 ? 'N' : 'SHDC'[ct.trump]), need:6+ct.level, dbl:ct.dbl, auc:{calls:x.calls, dealer:dl, k, vul:'', sys:(d, f)=>f()}}, log = [], zag = [];
        // v896: welke kleur wees partner het laatst af (aan/af op je aas of heer, of Smith), en heb je daar zelf niets sterks? Los van de app gelezen uit de tekst van het signaal
        const nietMeer = (log, zag, s, st) => { let u = null; log.forEach((e, i)=>{ if(e.seat!==(s+2)%4) return; const q = sgOne({trump:st.trump}, log, i); if(!q || q.ask || !q.m) return; const t = q.txt.replace(/<[^>]*>|\uFE0E/g, '');
            if(/^Smith/.test(t)) u = /niet terug/.test(t) ? gSuit(log[0].card) : null; else if(/^op partners/.test(t)) u = /af: wil|even = af|geen [♠♥♦♣]/.test(t) ? gSuit(e.card) : /aan: wil/.test(t) ? null : u; else if(q.m.wil!=null && q.m.wil===u) u = null; });
          if(u==null || u===st.trump || gVraag(st, s).s!=null) return null; const h = st.hands[s], top = [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map(k=>u*13+k).filter(k=>!st.played.includes(k)).slice(0, 3), n = top.filter(k=>h.includes(k)).length;
          return !h.some(k=>gSuit(k)===u) || h.every(k=>gSuit(k)===u || gSuit(k)===st.trump) || (st.trump===4 ? h.includes(top[0]) || n>1 : h.includes(top[0]) && n>1) ? null : u; };
        // v896: de uitleg bij ophouden mag alleen bij de goede kaart staan: 'Neem nu' bij de aas, 'Houd' bij een kleintje
        const w0 = (st, s, c) => { const t = gWhy(st, s, c); if(/Neem nu je aas/.test(t) && gRank(c)!==14 || /Houd je aas op/.test(t) && gRank(c)===14) fout('uitleg bij ophouden past niet bij de kaart', kn(c)+': '+t.replace(/<[^>]*>/g, '')); return /je aas/.test(t); };
        while(!st.over){ const s = st.turn, lg = gLegal(st, s), c = lg.length===1 ? lg[0] : s%2===0 ? gDeclAI(st, s) : gAI(st, s), regel = lg.length>1 && s%2===1 && st.trick.length ? gAIRegel(st, s) : c;
          if(!lg.includes(c)) fout('kaart mag niet', kn(c));
          if(regel!==c){ const r = DDS.solveAll(st.hands.map(h=>h.slice()), st.trump, st.trick[0].seat, st.trick.map(q=>q.card), lg.slice()); uit.kost += r[regel]-r[c]; if(gRank(c)>10) fout('plaatje weggegooid als signaal', kn(c)+' in plaats van '+kn(regel)); }
          // had hij met een ander kleintje uit dezelfde kleur wel de waarheid verteld?
          const q0 = sgOne({trump:st.trump}, log.concat({seat:s, card:c}), log.length), kon = q0 && q0.m && q0.m.k==='cnt' && lg.filter(y=>gSuit(y)===gSuit(c) && y!==c && gRank(y)<9 && gSigEcht(st, s, y)).length>0 && !gSigEcht(st, s, c);
          zag.push({h:st.hands[s].slice(), vr:s%2 && !st.trick.length && st.played.length ? gVraag(st, s).s : null, weg:s%2 && !st.trick.length && st.played.length ? nietMeer(log, zag, s, st) : null, oph:s%2 && st.trick.length && w0(st, s, c), k:c, ds:st.defSuit, kon, w:lg.length>1 ? String(gWhy(st, s, c)) : ''}); log.push({seat:s, card:c}); gPlay(st, s, c); }
        // v892: vraagt partner met een kaart om een kleur, dan speelt de robot die terug zodra hij aan slag komt (hij mag eerst een vaste slag in de eigen kleur halen)
        log.forEach((e, i)=>{ if(i%4 || !i || e.seat%2===0) return; const {h, vr, k} = zag[i]; if(vr==null || !h.some(c=>gSuit(c)===vr) || h.every(c=>gSuit(c)===vr)) return; tel('robot speelt gevraagde kleur', gSuit(k)===vr); });
        log.forEach((e, i)=>{ if(i%4 || !i || zag[i].weg==null) return; tel('robot laat afgewezen kleur liggen', gSuit(zag[i].k)!==zag[i].weg); });
        log.forEach((e, i)=>{ const q = sgOne({trump:ct.trump}, log, i); if(!q || q.ask) return;
          // v892: welke kleur vraagt deze kaart in deze situatie? Hier los van de app nagerekend: niet troef, niet de gespeelde kleur en niet de kleur van de kaart zelf
          { const su = gSuit(e.card), r = gRank(e.card), led = gSuit(log[i-i%4].card), t = q.txt.replace(/<[^>]*>|\uFE0E/g, ''), m = /(Romeins-Lavinthal|Lavinthal|Romeins): (geen )?([♠♥♦♣]) (?:terug|door)?spelen!$/.exec(t); if(/Lavinthal|Romeins:/.test(t) && !m) fout('Lavinthal niet kort uitgelegd', t);
            if(m){ const rest = [0, 1, 2, 3].filter(s=>s!==su && s!==led && s!==ct.trump), lav = m[1]==='Lavinthal', hoog = lav ? r>=7 : r>=6, zegt = '♠♥♦♣'.indexOf(m[3]), moet = !lav && r%2 ? su : m[1]==='Romeins' || rest.length===3 || !rest.length ? -1 : rest[hoog ? 0 : rest.length-1];
              if(m[2] ? moet!==-1 || zegt!==su : zegt!==moet) fout('vraagt de verkeerde kleur', kn(e.card)+' in slag '+((i>>2)+1)+' (gespeeld '+NM[led]+', troef '+(NM[ct.trump]||'SA')+'): '+t); } }
          if(!log.slice(i-i%4, i).length) return; const {h, ds, kon, w} = zag[i], led = gSuit(log[i-i%4].card), su = gSuit(e.card), n = h.filter(c=>gSuit(c)===su).length, plaat = s => h.some(c=>gSuit(c)===s && gRank(c)>=12);
          const ex = [ATT, CNT, DIS, FIRST, SMITH].join(' ')+', '+kn(e.card)+' uit '+h.map(kn).join(' ')+': '+q.txt; let m;
          if(/undefined|NaN|null/.test(q.txt+w)) fout('kapotte tekst', ex+' / '+w); if(e.seat%2===0) fout('de leider signaleert niet', ex); if(su===ct.trump) fout('in troef is geen afspraak', ex);
          if(m = /= (even|oneven) aantal/.exec(q.txt)){ if(n<2 || h.filter(c=>gSuit(c)===su && gRank(c)<10).length<2) return; const ok = (m[1]==='even')===(n%2===0); tel('lengte', ok); if(kon && !ok) fout('verkeerd lengtesignaal terwijl het goed kon', ex); }
          else if(m = /^Smith.*(graag|niet) terug/.exec(q.txt)){ if(h.filter(c=>gSuit(c)===su && gRank(c)<10).length>1 && ds!=null) tel('Smith', (m[1]==='graag')===plaat(ds)); }
          else { const kort = /Lavinthal: (geen )?([♠♥♦♣]) /.exec(q.txt.replace(/<[^>]*>|\uFE0E/g, '')), wil = kort ? (kort[1] ? -1 : '♠♥♦♣'.indexOf(kort[2])) : NM.findIndex((z, s)=>new RegExp('(?:wil(?: de)?|vraagt om|wijst) '+z+'(?: graag| aan)?(?:;|$)').test(q.txt) || (new RegExp('erboven, '+z+'|eronder, '+z).test(q.txt))), af = kort ? !!kort[1] || wil!==su : /af: wil|wil geen|even = af/.test(q.txt), aan = /aan: wil|= wil/.test(q.txt), kl = aan ? su : wil;
            // een kleur aanwijzen waar niets in zit telt als fout, en een kleur met een plaatje afwijzen ook; wie nergens een plaatje heeft, kan geen kleur aanwijzen
            const ok = !(af && plaat(su)) && (kl<0 || plaat(kl) || (af && ![0, 1, 2, 3].some(s=>s!==ct.trump && s!==led && s!==su && plaat(s)))); tel(led===su ? 'aan of af' : 'afgooier', ok); } }); }
      // v893: Romeins-Lavinthal bij de uitkomst. Alleen kleintjes (drie of meer, tegen troef) en elders een sterke kleur: dan een even kaart die daarheen wijst, als die er is. Hier los van de app nagerekend.
      // Dat komt weinig voor, dus hier extra spellen waarin alleen de uitkomst telt.
      for(let t=0;t<N*12;t++){ CT.apply(ks[t%ks.length]); eigen(); LEAD_SUIT = state.leadSuit = 'rl'; const HB = CT.deal(), dl = t%4, x = CT.sim(HB, dl, ''), ct = brContract(x.calls, dl); if(!ct || ct.trump===4) continue;
        const k = (2-ct.decl+4)%4, H = []; for(let s=0;s<4;s++) H[(s+k)%4] = HB[s];
        const st = {hands:H, trump:ct.trump, turn:3, trick:[], played:[], voids:[{}, {}, {}, {}], defSuit:null, ns:0, ew:0, over:false, level:ct.level, contract:ct.level+'SHDC'[ct.trump], need:6+ct.level, dbl:ct.dbl, auc:{calls:x.calls, dealer:dl, k, vul:'', sys:(d, f)=>f()}}, c = gAI(st, 3), h = H[3], su = gSuit(c), cs = h.filter(y=>gSuit(y)===su);
        if(su===ct.trump || cs.length<3 || !cs.every(y=>gRank(y)<10) || su===gPartnerSuit(st, 3)) continue;      // partners geboden kleur heeft zijn eigen afspraak
        const kr = [0, 1, 2, 3].filter(s=>s!==su && s!==ct.trump), wd = s=>h.filter(y=>gSuit(y)===s).reduce((a, y)=>a+Math.max(0, gRank(y)-10)+.01, 0), best = wd(kr[1])>wd(kr[0]) ? 1 : 0; if(wd(kr[best])<=2.9 || Math.abs(wd(kr[1])-wd(kr[0]))<.001) continue;      // twee kleuren even sterk en even lang: beide zijn goed, dus niets te toetsen (v898; hiervoor besliste een afrondingsverschil)
       
        const goed = cs.filter(y=>gRank(y)%2===0 && (gRank(y)>=6)===(best===0)); if(!goed.length) continue; const ok = goed.includes(c), w = String(gWhy(st, 3, c)).replace(/<[^>]*>|\uFE0E/g, ''); tel('uitkomst wijst sterke kleur aan', ok);
        if(!ok) fout('uitkomst wijst de sterke kleur niet aan', kn(c)+' uit '+h.map(kn).join(' ')+', troef '+NM[ct.trump]); else if(!w.includes('je wilt '+'♠♥♦♣'[kr[best]]+' terug')) fout('uitleg bij de uitkomst noemt de sterke kleur niet', kn(c)+': '+w); }
      return uit; }, [Math.ceil(N/W), zaad*10+w]).catch(e=>({F:['loopt vast: '+e.message.slice(0, 200)], n:{}, spellen:0, kost:0})); };
  const D = await Promise.all([0, 1, 2].map(deel)); await b.close(); const n = {}, F = D.flatMap(d=>d.F), sp = D.reduce((a, d)=>a+d.spellen, 0), kost = D.reduce((a, d)=>a+d.kost, 0);
  for(const d of D) for(const k in d.n){ const a = n[k] = n[k]||[0, 0]; a[0] += d.n[k][0]; a[1] += d.n[k][1]; }
  // helemaal eerlijk kan niet (twee kleintjes 3 2 lijken laag, en soms is er geen passende kaart): ruim boven toeval moet wel
  const MIN = {lengte:.78, 'aan of af':.5, afgooier:.5, Smith:.6, 'robot speelt gevraagde kleur':.75, 'robot laat afgewezen kleur liggen':.85, 'uitkomst wijst sterke kleur aan':.95}; for(const k in MIN){ const a = n[k]; if(!a){ if(N>=200 && k!=='Smith') F.push('wordt niet meer getoetst: '+k); continue; } if(a[1]>=20 && a[0]/a[1]<MIN[k]) F.push(k+' klopt te weinig: '+a[0]+' van '+a[1]); }
  if(kost>Math.max(5, sp*.03)) F.push('signaleren kost slagen: '+kost+' in '+sp+' spellen');
  F.forEach(f=>console.log('FOUT '+f)); const T = Object.keys(n).map(k=>k+' '+Math.round(100*n[k][0]/n[k][1])+'% van '+n[k][1]).join(', ');
  console.log(F.length ? '\nNIET GOED: '+F.length+' keer; '+T : '\nAlles goed: '+sp+' spellen, signaal klopt met de hand: '+T+'; kosten '+kost+' slagen'); process.exit(F.length ? 1 : 0); })();
