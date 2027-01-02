// telt de metingen van meet.js per regel: node tools/uitkomst/som.js [--schrijf] uit-*.json
// --schrijf legt de telling vast in tools/uitkomst/cijfers.json (daarna: node tools/uitkomst/zet.js)
const fs = require('fs'), path = require('path'), arg = process.argv.slice(2), schrijf = arg.includes('--schrijf');
let u = []; for(const f of arg.filter(a=>!a.startsWith('--'))) try{ u = u.concat(JSON.parse(fs.readFileSync(f))); }catch(e){ console.error('niet gelezen: '+f); }
{ const gezien = new Set(); u = u.filter(x=>!gezien.has(x.g) && gezien.add(x.g)); }      // elk spel telt één keer
const pc = (a, n) => n ? Math.round(100*a/n) : null, uit = {n:u.length, sa:{}, troef:{}};
for(const sa of [true, false]){ const l = u.filter(x=>x.sa===sa); console.log(sa ? 'TEGEN SA' : 'TEGEN TROEF', l.length, 'spellen');
  for(const r of [...new Set(l.map(x=>x.regel))].sort()){ const x = l.filter(y=>y.regel===r), n = x.length, g = pc(x.filter(y=>y.geen).length, n), b = pc(x.filter(y=>y.best).length, n);
    uit[sa ? 'sa' : 'troef'][r] = {n, geen:g, best:b}; console.log('  regel', r, 'keer', n, '| kost geen slag', g+'%', '| beste bij uitspelen', b+'%', '| kost gemiddeld', (x.reduce((a, y)=>a+y.kost, 0)/n).toFixed(2), 'slag'); } }
if(schrijf){ const p = path.join(__dirname, 'cijfers.json'), oud = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p)) : {}; uit.datum = new Date().toISOString().slice(0, 10); uit.versie = (/bridge-v(\d+)/.exec(fs.readFileSync(path.join(__dirname, '../../sw.js'), 'utf8')) || [])[1] || oud.versie; fs.writeFileSync(p, JSON.stringify(uit, null, 1)+'\n'); console.log('vastgelegd in', p); }
