# Bridge-oefenapp — werkafspraken

Dit bestand leest Claude aan het begin van elke sessie. Het zijn de vaste afspraken met Bas, de bouwer van de app.

## De app
- Eén HTML-bestand (`index.html`) als PWA, met `sw.js` (service worker) en `dds.js` (double dummy solver).
- Online via GitHub Pages: https://bb73.github.io/bridge-oefenen/
- Database: Firebase Realtime Database `bridge-oefenen-default-rtdb.europe-west1.firebasedatabase.app`.
  - `tipopen` is openbaar leesbaar: de tekst en de pagina van elke open tip.
  - `tipshot/<id>` is openbaar leesbaar: alleen de schermafbeelding van een open tip (sinds v535), zonder e-mailadres.
  - `tips/` (met schermafbeelding en e-mailadres) en `tipreply/` zijn alleen voor de ingelogde webmaster.
- Voor iedereen bedoeld, niet toegesneden op één systeemkaart. Conventies zoals ze op internet gangbaar zijn; pecona.nl is een goede bron, maar niet de enige.

## Communicatie
- Altijd in het Nederlands. Kort, de conclusie eerst.
- Is er een vraag, stel die als meerkeuzevraag. Anders gewoon doorbouwen.
- Bas werkt overdag niet op zijn laptop, alleen 's avonds; vaak stuurt hij berichten vanaf zijn telefoon.

## Werkwijze
1. Eerst `git fetch` en terug naar `origin/main`: er werken soms meerdere sessies tegelijk.
2. Een nieuwe functie of oefening: eerst een mock-up (plaatje) laten zien, dan pas bouwen.
3. Een fout of een tip oplossen mag direct.
4. Versienummer ophogen in `sw.js` (`'bridge-vNNN'`) bij elke nieuwe versie.
5. Draai de keuring op de samengevoegde versie (zie Testen) en zet de hele checklist met de uitslag per punt bij je vraag aan Bas (Bas, 25 dec 2026: "vanaf nu krijg ik eerst een checklist van al die punten voordat iets live gaat"). Een ✗ gaat nooit live.
   Bovenaan het bericht staat de maatstaf (Bas, 25 dec 2026): sinds v879 één tabel voor het bieden (IMP's per 100 spellen, kolommen lage kleur, hoge kleur, SA en samen, tussen haakjes de verandering tegenover de vorige versie; rijen deelscore, manche, slem, overboden, eigen contract gemist, offerbod, en daaronder wat er werkelijk gebeurde) en één voor het spelen (uitkomst, tegenspel, afspelen met troef en in SA, met totalen, en haalbaar contract gehaald), de vorige versie er altijd naast; de oude drie (lessite, echte missers, WBridge5) staan eronder. De keuring drukt hem af, met daaronder de top 5 verbeterkansen en onderaan het schuldregister, en schrijft `maatstaf.json`, `kansen.json` en `schuld.json` in `tools/keuring`; leg die na de keuring vast en push ze mee. De keuring maakt ook een grafiek van het verloop per versie (`tools/keuring/grafiek.js`, Bas, 30 dec 2026: "graag toevoegen"); stuur dat plaatje mee met de checklist. Sinds 2 jan 2027 heeft elke grafiek drie lijnen per niveau (Bas, kaart "Drie niveaus": Berry beginners, Berry clubspelers, VS 2/1) en de targets bieden 85, uitkomst 55, tegenspel 95, leider 135, echte missers 6,5%. Zegt Bas ja ondanks een ✗: zet het in `tools/keuring/geaccepteerd.json`.
   Pushen naar `main` alleen na een expliciet "ja" van Bas, per versie. Is er na zijn ja iets anders live gegaan: opnieuw samenvoegen, nummeren en de nakeuring (zie hieronder); zijn ja blijft gelden als die goed is.
   **Sneller live (Bas, 1 jan 2027, kaart "Alle drie"):**
   - *Tegelijk keuren.* Wacht niet op een andere versie: keur meteen, op de stand van `origin/main` van dat moment, met een voorlopig nummer. Het definitieve nummer komt pas bij het live zetten. Is er intussen iets anders live gegaan: samenvoegen, nummeren en `node tools/keuring/keuring.js --soort=nakeuring` (ongeveer 7 minuten: beeld, schermmaten, de historische set, de systeemkaart, tips, bron en versie). De eigen soort keuring draai je alleen opnieuw als zowel jouw versie als wat intussen live ging het bieden of spelen van de robot verandert. Zet beide checklists bij de vraag aan Bas.
   - *Een bekend punt is geen kruisje.* Een fout die de live versie net zo heeft, meldt de keuring als oude melding (✓ met "niets nieuws", in het schuldregister); dat geldt ook voor het antwoordscherm van de tips. Een open tip van het laatste etmaal zonder dossier is een melding voor de tipronde; ouder dan een etmaal is het wel een ✗. Een ✗ door de versie zelf blijft een ✗.
   - *Alleen beeld gaat vanzelf live.* Een versie die alleen het beeld verandert mag zonder ja naar `main` als alle drie kloppen: (1) Bas keurde de mock-up al goed, of het herstelt een fout of een tip in het beeld; (2) `--soort=beeld` (en zo nodig de nakeuring) is helemaal ✓, zonder geaccepteerd kruisje; (3) de historische set laat zien dat geen bod, kaart of uitleg verandert. Meld het direct daarna aan Bas met de checklist en een plaatje van voor en na; vraagt hij erom, dan draai je het meteen terug. Twijfel of het alleen beeld is: vraag zijn ja.
   Commit met `-c user.name="Claude" -c user.email="noreply@anthropic.com"`; push met `git -c push.negotiate=true push origin HEAD:main`.
6. Na een push: controleer dat de nieuwe versie online staat (`sw.js` op GitHub Pages), en zeg dat hij een minuut moet wachten en de app twee keer moet herladen.
7. De app is open voor iedereen (`APP_DICHT` = `false`, keuze Bas, 25 dec 2026). Op `true` ziet iedereen behalve de webmaster "Under construction"; dat alleen als Bas erom vraagt.
Het hele draaiboek in gewone taal: https://claude.ai/artifact/VbF9DsEpEUBUjwibxfiPZb

## Vaste regels voor de app
- **Niet scrollen** op deze schermmaten: 360×640, 390×844, 428×879, 1229×632, 1280×694, 1320×610, 1536×805, 2560×1341, 1912×1010 en 1280×551.
  Bekende uitzondering: 14 px op 1280×551 bij Bieden › Mijn systeemkaart › Eigen team opent.
- **Menu's:** elke rubriek heeft 2 tot 5 opties. Op elke pagina kun je één stap terug en direct naar Home.
- **Telefoon is niet de laptop:** wordt iets te lang op de telefoon, maak dan iets anders (een extra knop, een uitklapper).
- **Systeemkaart:** afspraken waar een oefening op leunt, moeten op de systeemkaart of in de theorie staan. Varianten kies je expliciet.
- **Consistent beeld:** groene vierkante tafel, kaarten en biedkaartjes overal even groot, troef links. Uitzondering (Bas, 27 dec 2026): in de speeloefeningen houdt de tafel zijn eigen maat en vorm.
- **Afwisseling:** vragen binnen een onderdeel afwisselen; een foute soort vraag komt één keer terug, niet vaker.
- **Kaartkleuren:** rood/zwart is standaard; vier kleuren is een keuze in het profiel.

## Tips van gebruikers
- Ophalen: `curl -s https://bridge-oefenen-default-rtdb.europe-west1.firebasedatabase.app/tipopen.json`
- Schermafbeelding bij een open tip: `curl -s .../tipshot/<id>.json` geeft een data-URL (JPEG, base64); opslaan als bestand en bekijken. Geen plaatje: de tip is zonder beeld verstuurd, of van vóór v535 en Bas heeft de tips nog niet geopend via de M.
- Al opgeloste tips staan in `tips-verwerkt.md`: sla die over, en zet een nieuw opgeloste tip daar bij (met de versie).
- Het e-mailadres en het afsluiten van een tip kan alleen ingelogd als webmaster (browser op de laptop van Bas, of de M in de app).
- Een tip afsluiten: `tips/<id>` → `{status:'verwerkt', note}`, `tipreply/<id>` → `{status, note, t}`, `tipopen/<id>` → weg.
- Het antwoord aan de tipgever: eerst bedanken, dan uitleggen hoe het is opgelost. Zet de antwoordteksten in het overzicht aan Bas.
- Versturen (keuze Bas, 22 dec 2026): zegt Bas ja op een versie, dan geldt dat ook voor de antwoorden bij die versie. Zet ze dan in `tip-antwoorden.json` (`{"<tip-id>": {"status":"verwerkt"|"niet", "note":"…"}}`) en push mee. Bas tikt daarna bij de M op "Versturen en afsluiten".
- In een mail aan een gebruiker niet noemen dat hij een oude versie van de app heeft.

- **Tips doorstaan dezelfde toetsen als een nieuwe versie (Bas, 28 dec 2026: "Eigenlijk zijn die het allerbelangrijkste").** Elke tip krijgt een dossier in `tools/tips/dossiers.json`: gemeten op dezelfde en op soortgelijke handen, twee bronnen, een oordeel, wat er structureel verbetert, en een antwoord waar de app de meting en de bronnen onder zet (sinds v890). Elk antwoord sluit af met een meerkeuzevraag (Bas, 28 dec 2026) met 3 tot 5 keuzes (Bas, 30 dec 2026); daar staat altijd "Anders, namelijk…" bij, want de tipgever mag het oneens zijn en zelf iets invullen. Klaarzetten na zijn ja: `node tools/tips/klaar.js <tip-id> --zet`. Zie `tools/tips/LEESMIJ.md`; de keuring controleert het.

## Dagelijkse evaluatie (keuze Bas, 23 dec 2026)
- Elke avond, in dezelfde taak als de tips: de gespeelde spellen van de afgelopen dag nakijken. Ze staan anoniem in `spelcheck/` (openbaar leesbaar, sinds v756); de scripts staan in `tools/nacontrole` (lees eerst de LEESMIJ daar).
- Draai elke nacht ook `tools/systeemkaart/toets.js 8765 20 spelers:<spelcheck.json>`: dat toetst de systeemkaart van iedereen die die dag speelde.
- Zoek waar een regel van de app (robot, advies, tips, kernvragen, uitkomst) de meeste IMP's of slagen kost. Maak de vraag zo algemeen mogelijk, zoek op internet wat gangbaar is (pecona.nl en andere bronnen), en toets een variant op ±1000 spellen (`duel.js`, `cmp.js`, `toets.js`).
- Inschattingen (Bas, 24 dec 2026): elk robotbod heeft een herkomst (systeemkaart, standaardafspraak of inschatting), opgeslagen in `bk`; elke robotkaart in `pk`. Draai 's nachts `inschat.js` (zie de LEESMIJ), ruim de tijd, in delen naast elkaar. Doel: van veelvoorkomende inschattingen een afspraak maken. Leg per situatie een voorstel aan Bas voor: een vaste afspraak, of "hier schatten we in" met uitleg waarop. Pas na zijn ja overal in de app.
- Levert het aantoonbaar iets op: pas robot, tips, theorie, systeemkaart en oefeningen aan in dezelfde versie als de tips. Zet in het overzicht aan Bas wat je vond, de bron en de cijfers (oud tegen nieuw). Een nieuwe functie of ontwerpwijziging: eerst een mock-up.

## Veiligheid
- Geen wachtwoorden typen en geen accounts aanmaken.
- Firebase-regels: alleen de tekst voorleggen, nooit zelf publiceren.
- Niets in de database schrijven en geen berichten versturen namens Bas zonder zijn akkoord op de tekst.
- Geen auteursrechtelijk beschermde kaartontwerpen of afbeeldingen namaken.

## Testen
- Lokale server: `python3 -m http.server 8765` in de repo.
- Syntax: het grootste `<script>` uit `index.html` apart zetten en `node --check` draaien; controleer ook op dubbele functienamen.
- **Overdag kort, 's nachts volledig (Bas, 31 dec 2026: "Dit duurt te lang"; kaart "Ja, drie soorten overdag").** Overdag kies je de keuring naar de soort wijziging. Er zijn twee sets (Bas, 31 dec: "elke nacht wordt een nieuwe willekeurige set gegenereerd, naast een vaste set, die dan voor die dag constant wordt gehouden"): de vaste sets die nooit veranderen (historische set, vaste speelspellen) en een willekeurige set die elke nacht om 03:00 nieuw is en de hele dag gelijk blijft (het zaad volgt uit de datum; `--zaad=<n>` alleen als je bewust een andere wilt); zet de soort bij de checklist:
  - Alleen het beeld veranderd: `node tools/keuring/keuring.js --soort=beeld` (ongeveer 5 minuten: schermmaten, beeld, historische set bieden en uitleg, tips, bron, versie).
  - Een gangbare standaard met een bron op internet, of een herstelde fout: `--soort=standaard` (ongeveer 20 minuten: alle vaste toetsen, zonder de lange simulaties en zonder de maatstaf).
  - Iets uitzoeken of een eigen keuze, waarvan de winst gemeten moet worden: `--soort=uitzoeken` (de volledige keuring, ongeveer een uur).
  - Na samenvoegen met iets dat intussen live ging: `--soort=nakeuring` (zie Werkwijze, punt 5).
  - Twijfel over de soort: neem de zwaardere. Een ✗ gaat ook overdag nooit live.
  - Elke nacht draait de run van 03:38 de volledige keuring zonder `--soort` op de nieuwe set van die nacht, op wat de vorige dag live ging, legt `maatstaf.json`, `kansen.json` en `schuld.json` vast en meldt elke ✗ in het dagverslag; die wordt de volgende ochtend hersteld. De maatstaf bovenaan de checklist overdag is die van de laatste nachtkeuring.
- **De keuring, verplicht vóór elke versie:** `git fetch`, samenvoegen met `origin/main`, nummeren, vastleggen, en dan `node tools/keuring/keuring.js`. Dat draait alle toetsen hieronder plus: forcing blijft forcing, uitleg en alerts kloppen met de hand, geen gaten tussen de punten, geen vastlopers, overal hetzelfde bod en hetzelfde beeld (oefenen, spelen, competitie, samen spelen, robots), tien schermmaten. Elke keer met nieuwe willekeurige spellen en kaarten, vergeleken met de versie die live staat. Aan het eind staat de checklist voor Bas. Zie `tools/keuring/LEESMIJ.md`.
  - Gangbaar (Bas, 25 dec 2026: "Alles moet gangbaar zijn"): elke nieuwe of gewijzigde biedafspraak krijgt een regel in `tools/keuring/bronnen.json` met de bron op internet en wat daar staat. Geen bron gevonden: niet bouwen, maar aan Bas voorleggen. Alleen voorstellen wat structureel beter is, niet toevallig (Bas, 28 dec 2026): beschreven op internet en getoetst op meerdere voorbeelden of in een simulatie samen met andere conventies. Bij elke verbetering, ook bij het spelen, melden: een keuze op de systeemkaart of een algemene regel voor alle kaarten; een bieding (en moet die gealerteerd worden?), uitkomst, tegenspel of afspelen. Dat zijn de velden `soort`, `plek`, `alert` en `bewijs`; de keuring zet ze bovenaan de checklist.
  - Uitleg (Bas, 25 dec 2026: "naast de bieding moet ook standaard overal de uitleg gecheckt worden"): bij elke versie hoort niet alleen het bod, maar ook de uitleg erbij getoetst te zijn. In de keuring: elk bod heeft uitleg, de uitleg klopt met de hand (`bieden.js`), de uitleg verraadt de hand niet (`geheim.js`), de antwoordteksten van de oefeningen kloppen (`teksten.js`), de uitleg tijdens het spelen klopt (`spelen.js`), de theorie klopt met de robot (`theorie.js`), en de analyse na het spelen klopt (`analyse.js`). Verander je een theoriezin of een puntengrens, pas dan `tools/keuring/theorie-zinnen.js` mee aan. Een uitleg noemt wat het bod belooft ("4+k harten"), nooit de echte lengte of de exacte punten van de bieder. Wat nog niet getoetst wordt, staat in `tools/keuring/LEESMIJ.md`.
  - Te vroeg passen (Bas, 27 dec 2026: "Soort gelijke situaties hebben we eerder gehad"): `passen.js` zoekt situaties met een tussenbod waarin een ander bod duidelijk beter is dan passen. Hij vergelijkt niet met de live versie, zodat ook een oud gat opvalt.
  - Afvinklijst (Bas, 29 dec 2026: "Hoe kan ik er vanuit gaan dat het daadwerkelijk is verwerkt als iets is afgevinkt?"): `tools/dekking/lijst.json` zegt per afspraak of robot, partner, tip, uitleg, theorie, oefening en analyse hem verwerken. Een vinkje komt alleen uit een toets, nooit met de hand. Een nieuwe afspraak zit pas in de app als alle zeven kloppen. Zie `tools/dekking/LEESMIJ.md`.
  - De toetsen groeien mee: elke herstelde fout komt in de historische set, en een soort fout waar nog geen toets voor was, krijgt een eigen toets.
- **De losse toetsen in de keuring (Bas, 25 dec 2026: "De link met de systeemkaart is heilig", "Het gaat om iedere systeemkaart, niet alleen die van mij"):**
  - `node tools/historie/toets.js 8765 [bieden|spelen|uitleg]` (Bas, 25 dec 2026; spelen en uitleg sinds v871): de historische set. Elke bieding waarover met Bas is afgesproken hoe het moet en die in een versie is hersteld, moet goed blijven. Draai hem op de samengevoegde versie, vlak voor de push naar main. De toets meldt ook elk voorbeeld dat verdwenen of veranderd is. Is een nieuwe manier volgens de metingen beter dan een afgesproken voorbeeld: eerst met Bas bespreken (hand, bieding, oud en nieuw bod, IMP's), nooit zelf aanpassen. Zie `tools/historie/LEESMIJ.md`.
  - `node tools/systeemkaart/toets.js 8765 30 alle`: speelt elke regel van de systeemkaart na, op alle standaardkaarten en de kaarten van echte spelers. Moet "Alles goed" geven.
  - `node tools/systeemkaart/toets.js 8765 16 los:16@<nieuw nummer>`: hetzelfde op zestien willekeurig samengestelde kaarten; neem elke keer een ander nummer.
  - `node tools/systeemkaart/oefeningen.js 8765`: vraagt geen oefening iets anders dan de kaart van de speler? Hooguit een half procent verschil.
  - `node tools/systeemkaart/lezing.js 8765 1000`: leest partner een bod zoals de robot het biedt (sinds v794)? Geeft nog verdenkingen; een nieuwe regel mag er geen bij maken.
  - Een nieuwe keuze of regel op de systeemkaart: zet er meteen een regel bij in `tools/systeemkaart/regels-*.js`.
- Playwright staat klaar (Chromium). Test oefeningen op 390×844, 360×640, 1280×694 en 1280×551, en de menu's op alle tien maten.
- Samen spelen test je met `?samentest` in de adresbalk: meerdere tabbladen in één browser delen dan een lokale tafel.
