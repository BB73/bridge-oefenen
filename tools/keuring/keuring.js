// De keuring: alle vaste toetsen achter elkaar, met aan het eind de checklist voor Bas. Verplicht vóór elke versie, op de samengevoegde versie met het definitieve nummer.
// node tools/keuring/keuring.js            draait wat voor deze versie nog niet gedraaid is en drukt de checklist af
// node tools/keuring/keuring.js <punt> …   alleen deze punten (namen: zie PUNTEN)     --opnieuw: ook wat al gedraaid is     --zaad=<n>: dezelfde willekeurige spellen als een eerdere keuring
// De uitslag hoort bij precies deze bestanden: verandert er iets in de app of de toetsen, dan begint de keuring opnieuw.
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), {spawn, execFileSync} = require('child_process'), L = require('./lib'), O = require('./overzicht');
const args = process.argv.slice(2), opnieuw = args.includes('--opnieuw'), kies = args.filter(a=>!a.startsWith('--')), zaadArg = (args.find(a=>a.startsWith('--zaad='))||'').slice(7), git = (...a) => execFileSync('git', a, {cwd:L.root, encoding:'utf8'}).trim();
const bestanden = [...new Set((git('ls-files')+'\n'+git('ls-files', '--others', '--exclude-standard')).split('\n'))].filter(f=>/^(index\.html|sw\.js|dds\.js|tools\/.*\.(js|json))$/.test(f) && !O.ZELF.includes(f) && fs.existsSync(path.join(L.root, f))).sort();      // maatstaf, kansen en schuld schrijft de keuring zelf; geaccepteerd komt er na het ja van Bas bij
const basis = git('rev-parse', 'origin/main'), vinger = crypto.createHash('sha1').update(basis+bestanden.map(f=>f+fs.readFileSync(path.join(L.root, f))).join('\0')).digest('hex').slice(0, 12), opslag = path.join(os.tmpdir(), 'keuring-uitslag-'+vinger+'.json');
const nr = s => +(/bridge-v(\d+)/.exec(s)||[])[1], versie = nr(fs.readFileSync(path.join(L.root, 'sw.js'), 'utf8')), liveNr = nr(git('show', 'origin/main:sw.js'));
let U = {}; try{ U = JSON.parse(fs.readFileSync(opslag, 'utf8')); }catch(e){} U.zaad = +(zaadArg || U.zaad || 1+Math.floor(Math.random()*90000)); U.r = U.r||{};      // elke versie nieuwe willekeurige spellen en kaarten
const bewaar = () => fs.writeFileSync(opslag, JSON.stringify(U)), draai = (dir, a) => new Promise(ok=>{ let t = ''; const c = spawn('node', a, {cwd:dir, env:process.env}); c.stdout.on('data', d=>{ t += d; }); c.stderr.on('data', d=>{ t += d; }); c.on('close', code=>ok({code, t})); });
const fouten = t => t.split('\n').filter(l=>/FOUT|WIJKT|afwijk|^ERR/.test(l) && !/NIET GOED|Alles goed/.test(l)).map(l=>l.replace(/\d+/g, '#').trim());
let PORT = 0, OUD = 0;
// een toets met uitslag goed of fout; bij fout: gaat het in de versie die live staat net zo mis, dan is het een oud punt
const jaNee = (bestand, extra) => async () => { const r = await draai(L.root, [bestand, String(PORT), ...extra()]); if(!r.code) return {goed:true, tekst:(r.t.trim().split('\n').pop()||'').replace(/^Alles goed:? ?/, '') || 'alles goed', log:r.t}; if(!fs.existsSync(path.join(L.live(), bestand)) || /historie/.test(bestand)) return {goed:false, tekst:r.t.trim().split('\n').pop(), log:r.t};
  const o = await draai(L.live(), [bestand, String(OUD), ...extra()]), a = fouten(r.t), b = fouten(o.t), nw = a.filter(x=>!b.includes(x)), oud = a.filter(x=>b.includes(x)); return a.length && !nw.length ? {goed:true, tekst:'niets nieuws; '+a.length+' oude meldingen staan nog open', oud:a, log:r.t} : {goed:false, tekst:(nw.length||'onbekend aantal')+' nieuwe fouten', oud, log:r.t}; };
// een toets die zelf meerdere punten meldt (regel UITSLAG)
const eigen = (bestand, extra) => async () => { const r = await draai(L.root, [bestand, ...extra()]), m = /UITSLAG (\[.*\])/.exec(r.t); return m ? {delen:JSON.parse(m[1]), goed:!r.code, log:r.t} : {goed:false, tekst:'toets is niet afgemaakt', log:r.t}; };
const tel = (bestand, extra, re) => async () => { const [a, b] = await Promise.all([draai(L.root, [bestand, String(PORT), ...extra]), draai(L.root, [bestand, String(OUD), ...extra])]), x = re.exec(a.t), y = re.exec(b.t); if(!x || !y) return {goed:false, tekst:'toets is niet afgemaakt', log:a.t+b.t}; return {goed:+x[1]<=+y[1], tekst:x[1]+' verdenkingen, live '+y[1], log:a.t}; };      // v825: de live versie op dezelfde lijst situaties, anders telt elke nieuwe toetsregel als een fout
// de maatstaf (Bas, 25 dec 2026): drie cijfers bovenaan elke checklist, met het verloop per versie. Geeft geen ✓ of ✗: het zijn cijfers, de punten eronder keuren
const VERLOOP = path.join(__dirname, 'maatstaf.json'), pc = (x, d) => x==null ? '–' : x.toFixed(d).replace('.', ',')+'%', marge = (g, n) => Math.round(196*Math.sqrt(g/n*(1-g/n)/n));
function maatstaf(){ let R = []; try{ R = JSON.parse(fs.readFileSync(VERLOOP, 'utf8')); }catch(e){} const i = (U.r.maatstaf||{}).cijfers, d = Object.assign({}, ...((U.r.vergelijk||{}).delen||[]).map(x=>x.cijfers||{})), r2 = x => +x.toFixed(2), wasLive = R.find(x=>x.v==='v'+liveNr);
  // elke keuring heeft nieuwe spellen, en die zijn soms wat makkelijker of moeilijker. Live speelt dezelfde spellen, dus het verloop is: cijfer van live plus het gemeten verschil
  for(const q of ['echt', 'wb']) if(d[q] && wasLive && wasLive[q]!=null && liveNr<versie) d[q] = [r2(wasLive[q]+d[q][0]-d[q][1]), wasLive[q]];
  // afspelen en tegenspel: twee losse cijfers (Bas, 27 dec 2026), elk [slagen, IMP's] verlies per spel
  const sp = Object.assign({}, ...((U.r.kaartspel||{}).delen||[]).map(x=>x.cijfers||{})), SPEL = [['afspelen', 'Afspelen door de leider'], ['tegenspel', 'Tegenspel']]; for(const [q] of SPEL) if(sp[q]){ d[q] = sp[q].map(x=>x.map(r2)); if(wasLive && wasLive[q] && liveNr<versie) d[q] = [wasLive[q].map((x, i)=>r2(x+sp[q][0][i]-sp[q][1][i])), wasLive[q]]; }
  // de rij van live wordt aangevuld als die nog mist, of als hij nu op meer verse voorbeelden gemeten is
  const rij = (v, k) => { const o = R.find(x=>x.v==='v'+v), n = {v:'v'+v, internet:i && i.n ? [k ? i.live : i.nieuw, i.n] : null, echt:d.echt ? r2(d.echt[k]) : null, wb:d.wb ? r2(d.wb[k]) : null}; for(const [q] of SPEL) if(d[q]) n[q] = d[q][k]; if(!o){ R.push(n); return; } if(!k){ for(const q of ['internet', 'echt', 'wb', 'afspelen', 'tegenspel']) if(n[q]!=null) o[q] = n[q]; return; } if(n.internet && (!o.internet || o.internet[1]<n.internet[1])) o.internet = n.internet; for(const q of ['echt', 'wb', 'afspelen', 'tegenspel']) if(o[q]==null && n[q]!=null) o[q] = n[q]; };
  if(i || d.echt || d.wb || d.afspelen){ if(liveNr<versie) rij(liveNr, 1); rij(versie, 0); R.sort((a, b)=>a.v.slice(1)-b.v.slice(1)); fs.writeFileSync(VERLOOP, '[\n'+R.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n]\n'); }
  const les = x => x ? pc(100*x[0]/x[1], 0)+' ('+x[0]+' van '+x[1]+')' : '–', spel = x => x ? x[1].toFixed(2).replace('.', ',')+' IMP ('+x[0].toFixed(2).replace('.', ',')+' slag)' : '–', vorig = R.filter(x=>x.internet && +x.v.slice(1)<versie).pop();
  console.log('MAATSTAF: hoe goed is de app?\n1. Rapportcijfer, zelfde bod als de lessite op verse voorbeelden van internet: '+(i && i.n ? les([i.nieuw, i.n])+', toeval ± '+marge(i.nieuw, i.n)+' punten; live '+les([i.live, i.n]) : 'niet gemeten, '+(i ? i.reden : 'nog niet gedraaid')+(vorig ? '; laatst gemeten '+les(vorig.internet)+' in '+vorig.v : ''))
    +'\n2. Echte missers op willekeurige spellen (lager is beter): '+(d.echt ? pc(d.echt[0], 1)+'; live '+pc(d.echt[1], 1) : 'nog niet gemeten')+'\n3. Tweede mening, zelfde bod als WBridge5: '+(d.wb ? pc(d.wb[0], 1)+'; live '+pc(d.wb[1], 1) : 'nog niet gemeten')
    +SPEL.map(([q, naam], j)=>'\n'+(4+j)+'. '+naam+', verlies per spel tegenover perfect spel (lager is beter): '+(d[q] ? spel(d[q][0])+'; live '+spel(d[q][1]) : 'nog niet gemeten')).join(''));
  console.log('Verloop (lessite / echte missers / WBridge5 / afspelen / tegenspel):\n'+R.slice(-8).map(x=>'  '+x.v+': '+les(x.internet)+' / '+pc(x.echt, 1)+' / '+pc(x.wb, 1)+' / '+spel(x.afspelen)+' / '+spel(x.tegenspel)).join('\n')+'\n'); }
const PUNTEN = [
  ['maatstaf', 'Maatstaf: verse voorbeelden van internet', async()=>{ const r = await draai(L.root, ['tools/keuring/maatstaf.js']), m = /^CIJFERS (\{.*\})$/m.exec(r.t); return m ? {goed:true, delen:[], cijfers:JSON.parse(m[1]), log:r.t} : {goed:false, tekst:'toets is niet afgemaakt', log:r.t}; }],
  ['historie', 'Historische set, bieden: afgesproken voorbeelden', jaNee('tools/historie/toets.js', ()=>['bieden'])],
  ['historiespelen', 'Historische set, afspelen en tegenspel', jaNee('tools/historie/toets.js', ()=>['spelen'])],
  ['historieuitleg', 'Historische set, uitleg en analyse', jaNee('tools/historie/toets.js', ()=>['uitleg'])],
  ['systeemkaart', 'Systeemkaart per regel, alle kaarten', jaNee('tools/systeemkaart/toets.js', ()=>['30', 'alle'])],
  ['los', 'Systeemkaart op 16 nieuwe willekeurige kaarten', jaNee('tools/systeemkaart/toets.js', ()=>['16', 'los:16@'+U.zaad])],
  ['oefeningen', 'Oefeningen vragen wat de robot biedt', async()=>{ const r = await draai(L.root, ['tools/systeemkaart/oefeningen.js', String(PORT)]), m = /TOTAAL (\d+) van (\d+)/.exec(r.t); return m ? {goed:+m[1]/+m[2]>=.995, tekst:m[1]+' van '+m[2]+' gelijk', log:r.t} : {goed:false, tekst:'toets is niet afgemaakt', log:r.t}; }],
  ['lezing', 'Partner leest een bod goed', tel('tools/systeemkaart/lezing.js', ['1000'], /situaties, (\d+) keer/)],
  ['bieden', '', eigen('tools/keuring/bieden.js', ()=>['4000', String(U.zaad)])],
  ['labels', 'NF, 1F en MF: label klopt en niemand past te vroeg', jaNee('tools/keuring/labels.js', ()=>['4000', String(U.zaad)])],
  ['punten', 'Punten bij elk bod, ook op een trage telefoon', jaNee('tools/keuring/punten.js', ()=>['60', String(U.zaad)])],
  ['waarom', 'Tik op een label: de reden klopt en past in beeld', jaNee('tools/keuring/waarom.js', ()=>['400', String(U.zaad)])],
  ['geheim', 'Uitleg verraadt de hand niet', jaNee('tools/keuring/geheim.js', ()=>['60000', String(U.zaad)])],
  ['teksten', 'Antwoordteksten van de oefeningen kloppen', jaNee('tools/keuring/teksten.js', ()=>['60', String(U.zaad)])],
  ['spelen', 'Uitleg tijdens het spelen en bij je eigen bod klopt', jaNee('tools/keuring/spelen.js', ()=>['600', String(U.zaad)])],
  ['theorie', 'Theorie klopt met de robot', jaNee('tools/keuring/theorie.js', ()=>['60', String(U.zaad)])],
  ['analyse', 'Analyse na het spelen klopt', jaNee('tools/keuring/analyse.js', ()=>['100', String(U.zaad)])],
  ['kaartspel', '', eigen('tools/keuring/spel.js', ()=>['240', String(U.zaad)])],
  ['beeld', '', eigen('tools/keuring/beeld.js', ()=>[])],
  ['menu', 'Tien schermmaten: menu\'s', eigen('tools/keuring/scherm.js', ()=>['origin/main', 'menu'])],
  ['spel', 'Tien schermmaten: bieden en spelen', eigen('tools/keuring/scherm.js', ()=>['origin/main', 'spel'])],
  ['schermoefeningen', 'Tien schermmaten: oefeningen', eigen('tools/keuring/scherm.js', ()=>['origin/main', 'oefeningen'])],
  ['vergelijk', '', eigen('tools/keuring/vergelijk.js', ()=>['12000', String(U.zaad)])],
  ['bron', 'Gangbaar: bron op internet per afspraak', async()=>{ const B = JSON.parse(fs.readFileSync(path.join(__dirname, 'bronnen.json'), 'utf8')).filter(x=>+x.v.slice(1)>liveNr && +x.v.slice(1)<=versie); if(!B.some(x=>+x.v.slice(1)===versie)) return {goed:false, tekst:'v'+versie+' staat nog niet in bronnen.json'};
      const zonder = B.filter(x=>!/^geen nieuwe biedafspraak/.test(x.afspraak) && !(x.bron && x.bron.length && x.bron.every(u=>/^https?:\/\//.test(u)) && x.staat)); return zonder.length ? {goed:false, tekst:'geen bron bij: '+zonder.map(x=>x.afspraak).join('; ')} : {goed:true, tekst:B.map(x=>x.afspraak+(x.bron ? ' ('+x.bron.join(', ')+')' : '')).join('; ')}; }],
  ['versie', 'Bouwt voort op live, nieuw nummer, geldige code', async()=>{ const f = []; try{ execFileSync('git', ['merge-base', '--is-ancestor', 'origin/main', 'HEAD'], {cwd:L.root}); }catch(e){ f.push('main is nog niet samengevoegd'); } if(!(versie>liveNr)) f.push('versienummer v'+versie+' is niet hoger dan v'+liveNr);
      const h = fs.readFileSync(path.join(L.root, 'index.html'), 'utf8'), js = (h.match(/<script>[\s\S]*?<\/script>/g)||[]).map(x=>x.slice(8, -9)).sort((a, b)=>b.length-a.length)[0], t = path.join(os.tmpdir(), 'keuring-'+vinger+'.js'); fs.writeFileSync(t, js); try{ execFileSync('node', ['--check', t], {stdio:'pipe'}); }catch(e){ f.push('fout in de code'); }
      const n = {}; for(const m of js.matchAll(/^(?:async )?function (\w+)\(/gm)) n[m[1]] = (n[m[1]]||0)+1; const d = Object.keys(n).filter(k=>n[k]>1); if(d.length) f.push('dubbele functienamen: '+d.join(', ')); return {goed:!f.length, tekst:f.join('; ')||'v'+versie+' na v'+liveNr}; }],
];
// één regel in de checklist voor toetsen die bij elkaar horen (keuze Bas, 27 dec 2026: "Samenvoegen, WBridge5 geen kruisje meer"). Alle toetsen blijven draaien; één fout deel maakt de hele regel fout, met dat deel erbij
const SAMEN = [
  ['Forcing: niemand past te vroeg en het label klopt', [['Forcing blijft forcing', 'passen'], ['NF, 1F en MF: label klopt en niemand past te vroeg', 'label']]],
  ['Uitleg en alerts kloppen met de hand', [['Uitleg klopt met de hand', 'uitleg'], ['Alerts kloppen met de hand', 'alerts']]],
  ['Geen vastlopers, en elk bod heeft uitleg', [['Hele biedingen zonder vastlopers', 'vastlopers'], ['Elk bod heeft uitleg', 'uitleg']]],
  ['Tien schermmaten zonder scrollen', [['Tien schermmaten: menu\'s', 'menu\'s'], ['Tien schermmaten: bieden en spelen', 'bieden en spelen'], ['Tien schermmaten: oefeningen', 'oefeningen']]],
];
(async()=>{ const nu = PUNTEN.filter(p=>(!kies.length || kies.includes(p[0])) && (opnieuw || !U.r[p[0]] || !U.r[p[0]].goed)); if(kies.some(k=>!PUNTEN.some(p=>p[0]===k))){ console.log('Onbekend punt. Kies uit: '+PUNTEN.map(p=>p[0]).join(', ')); process.exit(2); }
  PORT = await L.serveer(L.root); OUD = await L.serveer(L.live()); bewaar();
  await L.parallel(nu, 2, async ([k, naam, f])=>{ const t = Date.now(); let r; try{ r = await f(); }catch(e){ r = {goed:false, tekst:'toets liep vast: '+e.message.slice(0, 120)}; } const log = path.join(os.tmpdir(), 'keuring-'+vinger+'-'+k+'.txt'); fs.writeFileSync(log, r.log||''); if(!r.goed) fs.writeFileSync(log.replace('.txt', '-fout-'+Date.now()+'.txt'), r.log||''); delete r.log; r.bestand = log; try{ U.r = Object.assign(JSON.parse(fs.readFileSync(opslag, 'utf8')).r, U.r); }catch(e){} U.r[k] = r; bewaar(); console.log((r.goed ? 'klaar  ' : 'FOUT   ')+k+' ('+Math.round((Date.now()-t)/1000)+' s)'+(r.goed ? '' : ', zie '+log)); });
  let fout = 0, open = 0; const regel = (g, n, t) => console.log((g===null ? '○ ' : g ? '✓ ' : '✗ ')+n+(t ? ': '+t : ''));
  console.log('\nCHECKLIST v'+versie+' (live staat v'+liveNr+', zaad '+U.zaad+')\n'); maatstaf(); O.kansen(Object.assign({}, ...((U.r.vergelijk||{}).delen||[]).map(x=>x.cijfers||{})).kans, versie, liveNr);
  const R = []; for(const [k, naam] of PUNTEN){ const r = U.r[k]; if(!r) R.push({punt:naam||k, goed:null, tekst:'nog niet gedraaid'}); else for(const d of r.delen||[{punt:naam, goed:r.goed, tekst:r.tekst}]) if(!d.cijfer) R.push({punt:naam||d.punt, goed:d.goed, tekst:d.tekst}); }
  const klaar = new Set(); let regels = 0; for(const x of R){ const s = SAMEN.find(g=>g[1].some(y=>y[0]===x.punt)); if(s && klaar.has(s)) continue; let l = [x]; if(s){ klaar.add(s); l = s[1].map(([p, kort])=>Object.assign({goed:null, tekst:'nog niet gedraaid'}, R.find(y=>y.punt===p), {punt:p, kort})); }
    const g = l.some(y=>y.goed===false) ? false : l.some(y=>y.goed===null) ? null : true, ja = l.map(y=>y.goed===false && O.geaccepteerd(versie, y.punt)).filter(Boolean); regels++; if(g===false) fout++; else if(g===null) open++;
    regel(g, s ? s[0] : x.punt, (!s ? x.tekst : l.every(y=>y.tekst===l[0].tekst) ? l[0].tekst : l.map(y=>(y.goed===false ? '✗ ' : '')+y.kort+': '+y.tekst).join('; '))+ja.map(a=>'\n  Door Bas geaccepteerd voor deze versie ('+a.datum+'): '+a.wat).join('')); }
  console.log(''); O.schuld(U.r, versie, liveNr, PUNTEN);
  console.log((fout ? fout+' punten niet goed: niet live zetten' : open ? 'Nog niet compleet: '+open+' punten niet gedraaid' : 'Alle '+regels+' punten goed; live zetten mag na een ja van Bas op deze versie')); process.exit(fout || open ? 1 : 0); })();
