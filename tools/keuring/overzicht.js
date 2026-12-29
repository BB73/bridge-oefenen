// Wat onder de maatstaf in de checklist staat (Bas, 27 dec 2026: "Ja. Eens." op vier toevoegingen): de vijf grootste verbeterkansen, en het schuldregister. Cijfers, geen ✓ of ✗.
// De keuring schrijft kansen.json en schuld.json zelf, net als maatstaf.json; leg ze na de keuring vast. geaccepteerd.json vul je met de hand in, na een ja van Bas op een kruisje.
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process'), root = path.join(__dirname, '../..');
const KANSEN = path.join(__dirname, 'kansen.json'), SCHULD = path.join(__dirname, 'schuld.json'), ACC = path.join(__dirname, 'geaccepteerd.json'), ZELF = ['maatstaf', 'kansen', 'schuld', 'geaccepteerd'].map(x=>'tools/keuring/'+x+'.json').concat('tools/dekking/lijst.json');
const lees = (f, leeg) => { try{ return JSON.parse(fs.readFileSync(f, 'utf8')); }catch(e){ return leeg; } }, k1 = x => x.toFixed(1).replace('.', ','), pm = x => (x>=.05 ? '+' : '')+k1(Math.abs(x)<.05 ? 0 : x), nr = v => +v.slice(1);
const SOORT = {fit:'fit gemist', manche:'manche gemist', slem:'slem gemist', hoog:'te hoog geboden'};

// Eén keuring geeft per situatie nog veel toeval. Daarom tellen de laatste vijf versies samen; elke versie heeft eigen spellen
function kansen(k, versie, liveNr){ let R = lees(KANSEN, []);
  if(k && k.n){ const kort = T => Object.fromEntries(Object.entries(T).map(([z, o])=>[z, [o.n, o.eigen, o.terecht, +o.som.toFixed(1), +o.kw.toFixed(1)]]).sort((a, b)=>b[1][3]-a[1][3]).slice(0, 40)); R = R.filter(x=>nr(x.v)<versie); R.push({v:'v'+versie, n:k.n, T:kort(k.nieuw)}); R = R.sort((a, b)=>nr(a.v)-nr(b.v)).slice(-5); fs.writeFileSync(KANSEN, '[\n'+R.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n]\n'); }
  if(!R.length){ console.log('TOP 5 VERBETERKANSEN: nog niet gemeten\n'); return; }
  const S = {}, n = R.reduce((a, x)=>a+x.n, 0); R.forEach(x=>Object.entries(x.T).forEach(([z, o])=>{ const s = S[z] = S[z]||[0, 0, 0, 0, 0]; o.forEach((q, i)=>{ s[i] += q; }); }));
  console.log('TOP 5 VERBETERKANSEN: waar laat de robot de meeste IMP\'s liggen? (per 1.000 spellen, met open kaarten; '+n.toLocaleString('nl-NL')+' spellen uit '+R.map(x=>x.v).join(', ')+')');
  Object.entries(S).sort((a, b)=>b[1][3]-a[1][3]).slice(0, 5).forEach(([z, s], i)=>{ const p = z.lastIndexOf(': '), per = x => 1000*x/n, o = k && k.n ? ['nieuw', 'live'].map(q=>1000*((k[q][z]||{}).som||0)/k.n) : null;
    console.log((i+1)+'. '+z.slice(0, p)+': '+SOORT[z.slice(p+2)]+'. '+k1(per(s[3]))+' IMP (toeval ± '+k1(2*per(Math.sqrt(s[4])))+')'+(o ? ', deze versie tegenover live '+pm(o[0]-o[1]) : '')+'. In '+k1(per(s[0]))+' spellen: '+k1(per(s[1]))+' keer eigen contract gemist, '+k1(per(s[2]))+' keer speelt de tegenpartij terecht, de rest maakte weinig uit'); });
  console.log('IMP\'s: wat het had opgeleverd om het gemiste contract in al die spellen wel te bieden, winst min verlies.\n'); }

// Bewuste uitzonderingen in de toetsen, geteld in de bestanden zelf: elke soort die een toets overslaat is er één
const UITZ = [['geheim.js', 'uitleg noemt bewust geen aantal kaarten', t=>{ const m = /const ZONDER = \/(.*)\/i?;/.exec(t); return m && m[1].replace(/\\\|/g, '').replace(/\([^)]*\)/g, '').split('|').length; }],
  ['pagina.js', 'passen in een puntengat, gemeten beter', t=>{ const m = /else if\(diep && .*?!\/(.*?)\/\.test\(r\.why\)/.exec(t); return m && m[1].split('|').length; }],
  ['beeld.js', 'tafel in de speeloefeningen anders', t=>{ const m = /const BEWUST = (\{.*?\}\});?/.exec(t); return m && (m[1].match(/'\d+x\d+':/g)||[]).length; }],
  ['passen.js', 'passen na een tussenbod, keuze Bas', t=>{ const m = /const BEWUST = (\[\[.*\]\]);/.exec(t); return m && m[1].split('], [').length; }],
  ['../historie/gewijzigd.json', 'afgesproken voorbeeld later gewijzigd', t=>JSON.parse(t).length]];
const uitzonderingen = lees1 => UITZ.map(([f, naam, tel])=>{ let n = null; try{ n = tel(lees1(path.posix.join('tools/keuring', f))); }catch(e){} return [naam, n]; });

// r = de uitslagen van de keuring. Een oude melding = een fout die live ook heeft en die dus niet tegenhoudt; hij blijft in de lijst met de versie waarin hij voor het eerst gezien is
function schuld(r, versie, liveNr, PUNTEN){ const S = lees(SCHULD, {rijen:[], oud:[]}), oud = [], gedaan = new Set();
  for(const [k, naam] of PUNTEN) if(r[k]) for(const d of r[k].delen||[Object.assign({punt:naam}, r[k])]){ const p = naam||d.punt; gedaan.add(p); for(const m of new Set(d.oud||[])) oud.push([p, m]); }
  const lz = /^(\d+) verdenkingen, live (\d+)/.exec((r.lezing||{}).tekst||''), hier = uitzonderingen(f=>fs.readFileSync(path.join(root, f), 'utf8')), daar = uitzonderingen(f=>execFileSync('git', ['show', 'origin/main:'+f], {cwd:root, encoding:'utf8', stdio:['ignore', 'pipe', 'ignore']})), som = l => l.reduce((a, x)=>a+(x[1]||0), 0), kapot = hier.filter(x=>x[1]==null).map(x=>x[0]);
  const zelfde = (a, b) => a.punt===b[0] && a.melding===b[1]; for(const o of oud){ const w = S.oud.find(x=>zelfde(x, o)); if(w){ w.laatst = 'v'+versie; delete w.weg; } else S.oud.push({punt:o[0], melding:o[1], sinds:'v'+liveNr+' of eerder', laatst:'v'+versie}); }
  S.oud = S.oud.filter(x=>versie-nr(x.laatst)<=10);      // tien versies niet meer gezien: weg
  const compleet = PUNTEN.every(p=>r[p[0]]), vorig = S.rijen.filter(x=>nr(x.v)<versie).pop(), rij = {v:'v'+versie, oud:oud.length, verdenkingen:lz ? +lz[1] : null, uitzonderingen:som(hier)}; if(compleet){ S.rijen = S.rijen.filter(x=>x.v!==rij.v).concat(rij).sort((a, b)=>nr(a.v)-nr(b.v)); fs.writeFileSync(SCHULD, '{"rijen":[\n'+S.rijen.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n],\n"oud":[\n'+S.oud.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n]}\n'); }
  const verschil = (a, b) => b==null || a==null ? '' : a===b ? ' (gelijk)' : ' ('+(a>b ? '+' : '−')+Math.abs(a-b)+')', A = lees(ACC, []);
  console.log('SCHULDREGISTER: wat staat er nog open?'+(compleet ? '' : ' (nog niet compleet: niet alle punten zijn gedraaid)'));
  console.log('Oude meldingen: '+oud.length+(vorig ? verschil(oud.length, vorig.oud)+' tegenover '+vorig.v : '')); for(const [p, m] of oud){ const w = S.oud.find(x=>zelfde(x, [p, m])); console.log('  '+p+': '+m.slice(0, 160)+' (sinds '+w.sinds+')'); }
  console.log('Verdenkingen bij "partner leest een bod goed": '+(lz ? lz[1]+verschil(+lz[1], +lz[2])+' tegenover live' : 'nog niet gemeten'));
  console.log('Bewuste uitzonderingen in de toetsen: '+som(hier)+(som(daar) ? verschil(som(hier), som(daar))+' tegenover live' : '')+': '+hier.filter(x=>x[1]).map(x=>x[1]+' keer '+x[0]).join(', ')+(kapot.length ? '; NIET GETELD: '+kapot.join(', ') : ''));
  console.log('Kruisjes die Bas accepteerde: '+A.length+(A.length ? '\n'+A.map(x=>'  '+x.v+' ('+x.datum+'): '+x.punt+', '+x.wat).join('\n') : ''));
  if(S.rijen.length>1) console.log('Verloop (oude meldingen / verdenkingen / uitzonderingen): '+S.rijen.slice(-6).map(x=>x.v+': '+[x.oud, x.verdenkingen, x.uitzonderingen].map(q=>q==null ? '–' : q).join(' / ')).join('; ')); console.log(''); }
const geaccepteerd = (versie, punt) => lees(ACC, []).find(x=>x.v==='v'+versie && punt.startsWith(x.punt));
module.exports = {kansen, schuld, geaccepteerd, ZELF};
