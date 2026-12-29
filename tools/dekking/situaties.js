// Extra situaties voor de omdraaiproef, naast het voorbeeld dat bij de vraag op de systeemkaart staat. na = biedingen tot nu toe (de speler is aan de beurt), oef = oefeningen die erbij horen, th = woorden waaraan de theorie per keuze te herkennen is (null = die keuze staat er niet).
exports.CTX = {
  // lees = bij deze bieding is partner aan de beurt en moet hij de afspraak lezen
  'Blackwood: heren': {na:['1S pas 3S pas 4N pas 5C pas', '1S pas 3S pas 4N pas 5D pas', '1H pas 3H pas 4N pas 5D pas']}, 'Informatiedoublet: hoe hoog': {lees:['3S X pas', '3H X pas']}, 'Muiderberg: lage kleur': {lees:['2H pas 2N pas 3C pas', '2S pas 2N pas 3D pas']}, 'Multi: welke handen': {na:['', '2D pas 2H pas']}, 'DOPI of DEPO': {lees:['1S pas 3S pas 4N 5H X pas', '1S pas 3S pas 4N 5H pas pas']}, 'Multi gedoubleerd': {na:['2D X']},
  'Benjamin': {na:['', '2C pas', '2D pas']}, 'Exclusion': {na:['1S pas 3S pas', '1H pas 3H pas', '1H pas', '1S pas']}, 'Wet van de troeven': {na:['1S 2H', '1H 1S 2H 2S', '1H X 2H', '1S X 2S 3H', '1D 1H 2D 2H']},
  'Rubensohl: transfer': {na:['1N 2H', '1N 2S', '1N 2D']}, 'Doublet op hun slem': {uitkomst:['1H 2S 3N 6S X pas pas pas', '1H pas 2C pas 3H pas 6H X pas pas pas']},
  'Na 1SA – doublet': {tg:{opp:'std', drop:['rubensohl']}}, 'Na hun doublet op 1SA': {tg:{opp:'std', drop:['ntx']}}, 'Tegen Multi': {tg:{multi:1}}, 'Na 1SA – (2♣ conventie)': {tg:{opp:'p:berryC'}}, '2 over 1: sprong naar 3': {tg:{drop:['bergen']}}, 'Na 1SA – (2♣)': {tg:{opp:'std'}}, };
// keuzes die alleen in de uitgebreide uitkomsttabel staan, niet in de vragen op de systeemkaart
exports.EXTRA = [['Uitkomen tegen SA', 'rl', 'Romeins-Lavinthal'], ['Uitkomen tegen SA', 'kbp', 'Kleintje belooft plaatje'], ['Uitkomen tegen troef', 'rl', 'Romeins-Lavinthal'], ['Uitkomen tegen troef', 'kbp', 'Kleintje belooft plaatje']];
// onderdelen die voor een vraag niet bestaan, met de reden
exports.NVT = {'1SA afwijkend':{partner:'1SA blijft 15–17 punten en (bijna) evenwichtig: partner antwoordt met elke keuze hetzelfde'}, '1SA met vijfkaart hoog':{partner:'1SA blijft 15–17 punten en evenwichtig: partner antwoordt met beide keuzes hetzelfde (naar een vijfkaart vragen is een eigen keuze: Puppet)'}, 'Wet van de troeven':{partner:'de wet zegt hoe hoog je zelf gaat; de steun die je belooft blijft gelijk'},
  '4-4 lage kleuren':{partner:'1♣ en 1♦ beloven met beide keuzes hetzelfde', uitleg:'1♣ en 1♦ beloven met beide keuzes hetzelfde'}, 'Preëmptief op 5-niveau':{partner:'eindbod: partner past'}, 'Preëmptief':{partner:'eindbod: partner past of volgt de wet'}, };
// eigen oefening per keuze, waar die anders heet dan de vraag
exports.OEF = {'Na 1♣':['bijbod', 'walsh', 'twalsh', 'montreal'], 'Tegen 1SA':['landy', 'dont', 'cappelletti', 'mlandy'], 'Cuebid':['michaels', 'uppercue'], 'Als zij tussenbieden':['lebensohl', 'rubensohl', 'ntnat'], 'Checkback':['checkback', null, 'nmf'], 'Na 1♠ – 1SA – 2♣':['bart', 'gazzilli'], 'Stayman':['stayman', 'stayman', 'puppet1'], 'Na 2SA':['na2sa', 'puppet2'], '4SA':['rkcb', 'rkcb', 'blackwood']};
exports.NAAM = {};
// Vragen waarbij de keuze verandert wat het bod zelf belooft: dan moet de alert ook veranderen. Bij de andere vragen gaat de keuze over het vervolg (Ogust of Feature na dezelfde 2SA-vraag) en mag de alert gelijk blijven.
exports.ALERT = ['Multi: welke handen', 'Muiderberg: lage kleur', 'Cuebid', 'Vierde kleur: hoe lang'];
