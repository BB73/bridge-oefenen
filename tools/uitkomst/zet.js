// schrijft de percentages uit tools/uitkomst/cijfers.json bij de regels in de theorie (Tegenspel: de volgorde bij het uitkomen) van index.html
// node tools/uitkomst/zet.js [--kijk]   (--kijk: alleen melden of index.html afwijkt van cijfers.json, exit 1 bij verschil)
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../..'), C = JSON.parse(fs.readFileSync(path.join(__dirname, 'cijfers.json'))), MIN = 40;
const mnd = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'], d = C.datum.split('-'), dat = (+d[2])+' '+mnd[+d[1]-1]+' '+d[0];
const tekst = (soort, r) => { const x = (C[soort] || {})[r]; if(!x || x.n<MIN) return 'Nog te weinig gemeten'+(x ? ' ('+x.n+' keer)' : '')+'.'; return 'Gemeten: '+x.geen+'% kost geen slag, '+x.best+'% beste bij uitspelen ('+x.n+' keer).'; };
let s = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), n = 0;
const nieuw = s.replace(/<small class="uitpc" data-r="(sa|troef)(\d)">[^<]*<\/small>/g, (m, soort, r)=>{ n++; return '<small class="uitpc" data-r="'+soort+r+'">'+tekst(soort, r)+'</small>'; })
  .replace(/<span id="uitpcn">[^<]*<\/span>/, ()=>{ n++; return '<span id="uitpcn">'+String(C.n).replace(/\B(?=(\d{3})+$)/g, '.')+' scenario\'s, gemeten op '+dat+'</span>'; });
if(n!==16){ console.error('verwacht 16 plekken in de theorie, gevonden '+n); process.exit(1); }
if(process.argv.includes('--kijk')){ if(nieuw!==s){ console.error('de percentages in index.html wijken af van tools/uitkomst/cijfers.json: draai node tools/uitkomst/zet.js'); process.exit(1); } console.log('percentages in de theorie kloppen met cijfers.json'); }
else { fs.writeFileSync(path.join(root, 'index.html'), nieuw); console.log(nieuw===s ? 'niets veranderd' : 'percentages bijgewerkt ('+C.n+' spellen, '+dat+')'); }
