// Historische set 1b: uitkomst, afspelen en tegenspel. Elke herstelde fout in het spelen krijgt hier een voorbeeld, net als bij het bieden (Bas, 27 dec 2026: ja op "historische set ook voor spelen en uitleg").
// c = bieding, dl = gever (0 = Noord), H = de vier handen Noord Oost Zuid West (schoppen.harten.ruiten.klaveren), L = de al gespeelde kaarten. Alleen de hand van de uitkomer: hand, de rest wordt aangevuld.
// wie: 'gewoon' (vuistregels, ook de uitkomst), 'sterk' (standaard tegenspel) of 'leider'. goed = kaarten die mogen (S H D C, T = 10), fout = kaarten die niet mogen, kleur = de kleur die het moet zijn.
// keer/max: sterk en de leider rekenen met willekeurige verdelingen; zo vaak proberen, en hooguit zo vaak mis. oud = de laatste commit waarin het nog fout ging (nagemeten); zonder oud: gemaakt bij de afspraak. echt = uit een gespeeld spel.
module.exports = [
  {v:'v676', wie:'gewoon', dl:2, c:'1N pas 3N pas pas pas', H:'A73.A53.KQ84.K72 J86.T84.J52.QJ95 K52.QJ9.A963.A84 QT94.K762.T7.T63', L:'S4 S3 SJ SK HJ', goed:['HK'], oud:'f0b8dbf^', t:'tweede hand dekt de boer van de leider met de heer (de dummy heeft de tien niet)'},
  {v:'v734', wie:'gewoon', dl:2, c:'pas pas pas 1C X XX pas pas 1S 3N pas pas pas', hand:'B32.T84.753.Q965', goed:['S2'], oud:'70544e1^', t:'uitkomst in de kleur die partner bood, niet in de eigen langste kleur (bieding van een echt spel)'},
  {v:'v736', wie:'gewoon', dl:0, c:'1S 1N pas pas pas', hand:'84.KQJ5.962.T843', goed:['HK', 'HQ'], oud:'5b33f19^', t:'sterke eigen serie gaat voor partners kleur'},
  {v:'v736', wie:'gewoon', dl:0, c:'1S 2H pas pas pas', hand:'Q84.763.5.KT9642', goed:['D5'], oud:'5b33f19^', t:'tegen troef gaat een singleton voor partners kleur'},
  {v:'v736', wie:'gewoon', dl:0, c:'1S 1N pas pas pas', hand:'4.KJ862.Q73.9852', kleur:'H', oud:'5b33f19^', t:'een kaart in partners kleur en een goede vijfkaart: eigen kleur'},
  {v:'v736', wie:'gewoon', dl:0, c:'1S 2H pas pas pas', hand:'A84.T63.9752.QJ4', goed:['SA'], oud:'5b33f19^', t:'tegen troef niet onder de aas van partners kleur vandaan'},
  {v:'v736', wie:'gewoon', dl:0, c:'1S 2H pas pas pas', hand:'842.T63.K752.QJ4', goed:['S8'], oud:'5b33f19^', t:'drie kleintjes in partners kleur: de hoogste'},
  {v:'v749', wie:'gewoon', dl:0, c:'1H pas 4H pas pas pas', hand:'K84.763.QJ53.T92', goed:['DQ'], oud:'fbbb80c^', t:'tegen troef van vrouw-boer de vrouw'},
  {v:'v767', wie:'gewoon', dl:0, c:'1D pas 1S pas 1N pas 3N pas pas pas', hand:'63.KJ84.QT742.J3', kleur:'H', oud:'3933977^', t:'tegen SA niet in de kleur die zij boden, maar in de eigen vierkaart'},
  {v:'v768', wie:'gewoon', dl:0, c:'1H pas 4H pas pas pas', hand:'KJ84.J763.5.QT94', fout:['D5'], oud:'2ad6d9c^', t:'met vier troeven niet uitkomen met een singleton'},
  {v:'v750', wie:'gewoon', dl:0, c:'pas pas 1C 1N pas pas pas', H:'JT2.QT73.93.QJ63 KQ8.9542.JT6.T98 A964.A86.542.A75 753.KJ.AKQ87.K42', L:'C3 C9 CA C2 C7 C4 CJ C8 H3 H5 HA HK', kleur:'H', oud:'17bfe5a^', t:'partner wisselde naar harten: harten terug (Gewoon)'},
  {v:'v854', wie:'sterk', keer:16, max:4, dl:1, vul:'Allen', c:'pas pas 1S pas 1N pas pas pas', H:'932.KT63.AK542.9 JT.AJ7.T93.QT763 Q75.952.J7.AK842 AK864.Q84.Q86.J5', L:'CA C5 C9 C3 CK CJ D2 C6 H2 H4 HT HJ CT C2 S4 S2 D9 D7 D6 DK', kleur:'H', t:'partner wisselde naar harten: harten terug (Sterk)'},
  {v:'v854', wie:'sterk', keer:16, max:4, dl:2, vul:'OW', c:'pas pas pas 1C pas 1N pas pas pas', H:'J953.K82.9842.A2 K84.AQ95.A7.8543 QT2.JT7.QJT3.KJ7 A76.643.K65.QT96', L:'S3 S4 SQ S6', kleur:'S', t:'partners uitkomst schoppen terug (Sterk)'},
  {v:'v782', wie:'leider', keer:8, max:0, dl:3, vul:'OW', c:'pas 1H 2C 2H 3H pas 4C pas pas pas', H:'KQ4.AKT942.J.854 T32.7.AK3.AQT972 9875.J86.98652.K AJ6.Q53.QT74.J63', L:'HJ H3 H9 H7 H6 H5 HK C2 DK D2 D4 DJ', fout:['DA'], echt:1, t:'plaatje onder de heer is een singleton: ruitenaas niet laten introeven (24 dec)'},
];
