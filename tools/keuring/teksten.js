// Klopt de antwoordtekst van elke oefening met de hand en met het goede antwoord? node tools/keuring/teksten.js [poort] [vragen per onderdeel] [zaad]
// (Bas, 25 dec 2026: "naast de bieding moet ook standaard overal de uitleg gecheckt worden".) Nagekeken: de punten en lengtes die de tekst aan jouw hand toeschrijft, het bod waar "Bied …" op uitkomt, en kapotte tekst (undefined, NaN).
const L = require('./lib');
(async()=>{ const [port, N, zaad] = [+(process.argv[2]||8765), +(process.argv[3]||60), +(process.argv[4]||1)], b = await L.browser(), p = await L.pagina(await L.context(b), port);
  const r = await p.evaluate(([N, zaad])=>{ zaai(zaad); const F = {}, uit = {n:0, claims:0}, NW = {geen:0, 'één':1, twee:2, drie:3, vier:4, vijf:5, zes:6, zeven:7, acht:8}, KL = ['schoppen', 'harten', 'ruiten', 'klaveren'], nr = b => b.replace('SA', 'N').replace('♠', 'S').replace('♥', 'H').replace('♦', 'D').replace('♣', 'C');
    const fout = (k, s, w, q) => { const o = F[k+': '+s] = F[k+': '+s]||{n:0, w:w.slice(0, 260), h:q.me && q.me.len ? q.me.len.join('-')+' '+q.me.hcp+'p' : '', a:q.answer}; o.n++; };
    for(const k of Object.keys(CONVS)) for(let t=0;t<N;t++){ let q = null, w = ''; try{ q = newQuestion(k, 1+t%5, 'alles'); }catch(e){ continue; } if(!q) continue; try{ w = String(explain(q)||''); }catch(e){ fout(k, 'explain loopt vast: '+e.message, '', q); continue; }
      w = w.replace(/<[^>]+>/g, '').replace(/\uFE0E/g, ''); uit.n++; if(/undefined|NaN|\bnull\b|\[object/.test(w)) fout(k, 'kapotte tekst', w, q); if(!q.me || !q.me.len || q.me.len.reduce((a, b)=>a+b, 0)!==13) continue;
      for(const m of w.matchAll(/\b[Jj](?:e|ij) hebt (?:maar |zelf |ook |wel )?(\d+) (?:honneur)?punt(?:en)?\b(?! of)/g)){ uit.claims++; if(+m[1]!==q.me.hcp) fout(k, 'punten', w, q); }
      for(const m of w.matchAll(/\bJ(?:e|ij) hebt (?:maar |zelf |precies |ook )?een (?:goede |mooie |dichte |lange )?(vier|vijf|zes|zeven|acht)kaart (schoppen|harten|ruiten|klaveren)/g)){ uit.claims++; if(NW[m[1]]!==q.me.len[KL.indexOf(m[2])]) fout(k, 'lengte', w, q); }
      for(const m of w.matchAll(/\bJ(?:e|ij) hebt (?:maar |zelf |precies )?(één|twee|drie|vier|vijf|zes|zeven|acht) (schoppen|harten|ruiten|klaveren)/g)){ uit.claims++; if(NW[m[1]]!==q.me.len[KL.indexOf(m[2])]) fout(k, 'lengte', w, q); }
      const bod = [...w.matchAll(/\bBied (?:meteen |dus |nu |gewoon |eerst )?([1-7](?:SA|[♠♥♦♣]))/g)]; if(bod.length===1 && /^[1-7][CDHSN]$/.test(q.answer)){ uit.claims++; if(nr(bod[0][1])!==q.answer && !(q.accept||[]).includes(nr(bod[0][1]))) fout(k, 'ander bod dan het antwoord', w, q); } }
    return Object.assign(uit, {F:Object.entries(F)}); }, [N, zaad]);
  await b.close(); for(const [k, o] of r.F) console.log('FOUT '+o.n+'x '+k+' (antwoord '+o.a+', hand '+o.h+'): '+o.w);
  console.log(r.F.length ? '\nNIET GOED: '+r.F.length+' keer' : '\nAlles goed: '+r.n+' antwoordteksten, '+r.claims+' beweringen nagerekend'); process.exit(r.F.length ? 1 : 0); })();
