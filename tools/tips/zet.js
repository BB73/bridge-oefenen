// Gedeeld door meet.js en toets.js: de systeemkaart van de tipgever klaarzetten in de app. k = naam van een standaardkaart, of de inhoud van een kaart uit ../systeemkaart/kaarten; x.o, x.plus en x.min = andere keuzes, conventies erbij en eraf (zoals in ../historie/voorbeelden.js).
const fs = require('fs'), path = require('path');
exports.kaart = k => /\.json$/.test(k||'') ? JSON.parse(fs.readFileSync(path.join(__dirname, '../systeemkaart/kaarten', k), 'utf8')) : k||'app';
exports.inApp = () => { window.TIPZET = (x, k) => { for(const q of WZ_OKEYS) delete state[q]; CT.apply(typeof k==='string' ? k : 'app'); if(typeof k!=='string'){ WZ_OKEYS.forEach(q=>{ delete state[q]; }); Object.assign(state, k); state.oppSys = 'eigen'; }
  if(x.o) Object.assign(state, x.o); if(x.min) state.card = state.card.filter(q=>!x.min.includes(q)); if(x.plus) state.card = [...new Set(state.card.concat(x.plus))]; sysGlobals(); }; };
exports.schrijf = (f, D) => fs.writeFileSync(f, '[\n'+D.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n]\n');
