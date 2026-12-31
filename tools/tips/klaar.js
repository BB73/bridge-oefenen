// Het antwoord aan een tipgever klaarzetten: van dossier naar tip-antwoorden.json. Pas na het ja van Bas op de tekst.
// node tools/tips/klaar.js <tip-id> …          laat zien wat de tipgever te lezen krijgt
// node tools/tips/klaar.js <tip-id> … --zet    zet het klaar; Bas tikt daarna bij de M op versturen
const fs = require('fs'), path = require('path'), DOEL = path.join(__dirname, '../../tip-antwoorden.json');
const bod = b => b==='pas' ? 'pas' : b==='X' ? 'doublet' : b==='XX' ? 'redoublet' : String(b).replace(/N$/, 'SA').replace(/[SHDC]$/, k=>({S:'♠', H:'♥', D:'♦', C:'♣'})[k]);
// de meting in één zin, uit de cijfers van meet.js, zodat er nooit een ander getal staat dan er gemeten is
function meetzin(x){ const m = x.meting && x.meting.soortgelijk; if(!m || !x.bied) return x.toetszin || null; const n = m.n.toLocaleString('nl-NL'), open = Math.abs(m.imp)<=2*m.fout, w = m.imp>0 ? x.bied.speler : x.bied.app;
  return 'Op '+n+' soortgelijke handen: '+(open ? bod(x.bied.speler)+' en '+bod(x.bied.app)+' maken gemiddeld niets uit.' : bod(w)+' gemiddeld '+Math.abs(m.imp).toFixed(1).replace('.', ',')+' IMP beter.'); }
// v916 (Bas, 30 dec 2026: "Je gebruiker weet niet meer wat het spel was en de eerdere discussie over dit onderwerp. Die historie moet je hem wel meegeven"):
// is de tip een antwoord op een eerdere tip (veld re), dan gaat de eerdere uitwisseling mee: wat de tipgever schreef en wat de app antwoordde, oudste eerst
function eerder(x, D){ const K = []; let e = x, n = 0; while(e && e.re && D && n++<6){ e = D.find(d=>d.id===e.re); if(e) K.unshift(e); }
  return K.flatMap(e=>[{w:'jij', s:String(e.tekst||e.wat||'').slice(0, 200)}].concat(e.antwoord ? [Object.assign({w:'app', s:e.antwoord.slice(0, 300)}, e.kop ? {k:e.kop} : {}, e.vervolg && (e.vervolg.vraag||e.vervolg.open) ? {q:e.vervolg.vraag||e.vervolg.open} : {})] : [])); }
function pakket(x, D){ const E = eerder(x, D), v = x.vervolg||{}, o = {status:x.oordeel==='onbekend' ? 'vraag' : ['gelijk', 'deels'].includes(x.oordeel) || x.structureel ? 'verwerkt' : 'niet', note:x.antwoord}, t = x.oordeel==='onbekend' ? null : meetzin(x), B = (x.bron||[]).filter(b=>b.naam && /^https:/.test(b.url)).slice(0, 3).map(b=>({url:b.url, naam:b.naam}));
  if(x.kop) o.kop = x.kop; if(t) o.toets = t; if(B.length) o.bronnen = B; if(v.vraag) o.vraag = v.vraag; if(v.opties) o.opties = v.opties; if(v.open) o.open = v.open; if(E.length) o.eerder = E; return o; }
module.exports = {pakket, meetzin, eerder};
if(require.main===module){ const D = JSON.parse(fs.readFileSync(path.join(__dirname, 'dossiers.json'), 'utf8')), A = JSON.parse(fs.readFileSync(DOEL, 'utf8')), zet = process.argv.includes('--zet'), ids = process.argv.slice(2).filter(a=>a!=='--zet');
  for(const id of ids){ const x = D.find(d=>d.id===id); if(!x || !x.antwoord){ console.log(id+': '+(x ? 'nog geen antwoord in het dossier' : 'geen dossier')); process.exitCode = 1; continue; } A[id] = pakket(x, D); console.log(id+' '+JSON.stringify(A[id], null, 1)); }
  if(zet && !process.exitCode){ fs.writeFileSync(DOEL, JSON.stringify(A, null, 1)+'\n'); console.log('Klaargezet: '+ids.length); } }
