# De keuring
Bas, 25 dec 2026: "vanaf nu krijg ik eerst een checklist van al die punten voordat iets live gaat". Eén commando draait alle vaste toetsen en drukt die checklist af:

`node tools/keuring/keuring.js` (start zelf een server; duurt een aantal minuten, dus op de achtergrond draaien)

- Eerst `git fetch origin main`, samenvoegen en het definitieve versienummer in `sw.js`. Verandert er daarna iets, dan telt de uitslag niet meer en begint de keuring opnieuw. Onderbroken? Nog een keer starten gaat verder waar hij was.
- `✓` goed, `✗` fout (niet live zetten), `○` niet gedraaid of nog niet gebouwd (telt nooit als goed). "Niets nieuws; N oude meldingen" = de versie die live staat had die ook.
- Sinds v874 staan toetsen die bij elkaar horen op één regel (lijst `SAMEN` in `keuring.js`): forcing met het label, uitleg met alerts, vastlopers met "elk bod heeft uitleg", en de drie groepen schermen. Ze draaien allemaal nog; één fout deel maakt de regel ✗.
- Losse punten: `node tools/keuring/keuring.js bieden beeld`. Zelfde willekeurige spellen als een eerdere keuring: `--zaad=<n>` (staat boven de checklist). De volledige uitvoer van een fout punt staat in het genoemde bestand.
- Bovenaan staat de maatstaf; zet die ook bovenaan in het bericht aan Bas. De keuring schrijft de cijfers van deze versie in `maatstaf.json`: leg dat bestand daarna vast en push het mee (het telt niet mee voor "verandert er iets, dan opnieuw keuren").
- Onder de maatstaf staan de **top 5 verbeterkansen**, en onderaan het **schuldregister** (zie onder). De keuring schrijft ook `kansen.json` en `schuld.json` zelf: leg ze samen met `maatstaf.json` vast en push ze mee.
- Zegt Bas ja ondanks een ✗, zet dat dan in `geaccepteerd.json`: `{"v", "datum", "punt", "wat", "akkoord"}`. Het geldt alleen voor die versie; de ✗ blijft een ✗ en het blijft in het register staan.
- Zet de checklist in gewone taal en met de kleuren uitgeschreven bij de vraag aan Bas.

| Bestand | Toetst |
|---|---|
| `maatstaf.js` + `maatstaf.json` | de vergelijking met de lessite, en het verloop van alle cijfers per versie (zie onder) |
| `bieden.js` + `pagina.js` | forcing, uitleg, alerts, gaten, vastlopers op alle standaardkaarten, kaarten van spelers en willekeurige kaarten; en of heel spel, samen spelen en de robots met dezelfde kaart hetzelfde bieden, alerteren en uitkomen. `ALLES=1` toont ook de oude meldingen |
| `labels.js` | het label NF, 1F of MF bij elk bod (`fSoort` in index.html): een vaste tabel met het juiste label per systeemkaart, en op alle kaarten dat niemand past op 1F of MF, dat de uitleg het label niet tegenspreekt en dat het woord forcing niet los in de uitleg staat |
| `passen.js` | na een tussenbod: past iemand terwijl een ander bod duidelijk beter is (meer dan 2 IMP, minstens 30 gevallen in dezelfde soort situatie)? Kijkt naar de robot zelf en niet naar het verschil met de live versie, zodat een oud gat ook opvalt. "Om naar te kijken" is een aanwijzing, geen fout; `node tools/keuring/passen.js 8765 1000000 <zaad>` zoekt dieper Bewuste keuzes van Bas staan bovenin in `BEWUST` en tellen mee in het schuldregister. |
| `punten.js` | de puntenrange bij een bod (`abPtsGen` in index.html): bijna elk bod heeft er een, hij klopt met de hand, een herhaalde kleur van de openaar heeft een bovengrens, en een vertraagd toestel komt op dezelfde range uit; ALLES=1 toont de uitzonderingen |
| `waarom.js` | tik op een label (NF, 1F, MF, SK, ST, IN): elk bod met een label heeft een reden die het label en de punten van de hand niet tegenspreekt (de reden staat in `fSoort` naast het label: wie daar een tak toevoegt, schrijft er met `R(label, reden)` een zin bij), bij SK staat de regel van de kaart van de bieder (`skRegel`), en het kaartje past in beeld op telefoon en laptop. ALLES=1 toont alle redenen met aantallen en de biedingen met SK zonder eigen regel |
| `geheim.js` | de uitleg bij een bod noemt wat het bod belooft (4+k), niet de echte lengte of de exacte punten, en de belofte klopt met de hand; een nieuwe kleur of eerste steun noemt altijd een aantal kaarten (`ZONDER` = conventies en vervolgbiedingen die dat bewust niet doen, `ALLES=1` toont ze) |
| `teksten.js` | de antwoordtekst van elke oefening: punten, lengtes en het genoemde bod kloppen met de hand en het antwoord |
| `spelen.js` | de reden bij elke gespeelde kaart, de vuistregeltips, de kernvraag, de momenten voor de score per vuistregel (v876), en de uitleg bij een eigen bod dat afwijkt van de systeemkaart |
| `signalen.js` | robots spelen hele spellen op willekeurige signaalafspraken: de tekst van elk signaal (lengte, aan of af, eerste afgooier, Smith) wordt met de hand vergeleken, de andere kant signaleert volgens zijn eigen kaart, en signaleren kost geen slagen (v875). Ook: de robot speelt de kleur waar partner om vroeg (v892) en laat een kleur liggen die partner met af of Smith afwees, tenzij hij daar zelf sterk genoeg is (v896). Honderd procent kan niet: 3 2 lijkt laag, en soms is er geen passende kaart |
| `theorie.js` | de zinnen uit `theorie-zinnen.js` staan nog letterlijk in de theorie en de robot biedt wat er staat; elke voorbeeldhand (dertien kaarten, punten, lengtes, bod); elke theoriepagina op elke standaardkaart; de genoemde kansen. Wijzigt de theorie, pas dan de zin in `theorie-zinnen.js` mee aan |
| `analyse.js` | robots bieden en spelen hele spellen (met foutjes); bij elk bod blijven de uitleg en de alert van tijdens het bieden bewaard en zijn ze na afloop te zien (v847), ook in de lijst met alle uitleg onder elkaar (v857); het slagenoverzicht klopt kaart voor kaart (v875); daarna worden alle analyseschermen nagerekend: slagen, score, "x gespeeld, y was beter" met open kaarten, punten, troeven, stops, optelsommen, beste contract, Per slag. `TEL=1` toont hoe vaak elke bewering voorkwam |
| `spel.js` | hoe goed de robot speelt: per spel de slagen en IMP's die de leider en het tegenspel verliezen tegenover perfect spel met open kaarten. Nieuw en live krijgen dezelfde kaarten, bieding en toeval, met een eigen klok, zodat een drukke computer niets uitmaakt. Leider en tegenspel zijn twee losse punten. Toont ook de duurste kaarten. `[spellen] [zaad] [ref]` |
| `bladen.js` | spellen uit bladen (v906, lijst `BLADEN` in index.html): 52 kaarten, vaste kaarten van het tegenspel, het keuzemoment in de uitleg nagerekend met open kaarten, en elk spel met en zonder bieden uitgespeeld tot de vergelijking met aan tafel. Alleen spellen uit toernooiverslagen, eigen uitleg, bron erbij, hooguit een paar per nummer; binnen een uitgave per soort oefening (`s`, lijst `BLSOORT`); geen namen, oordelen, verhalen of columns (Bas, 30 dec 2026). Sinds v907 ook met de speler als tegenspeler (`me`): dan toetst hij ook de stoel en de vaste kaarten van de drie anderen |
| `overzicht.js` | de top 5 verbeterkansen en het schuldregister in de checklist |
| `beeld.js` | tafel, biedkaartjes, kaarten en knoppen in oefeningen en samen spelen naast het hele spel. De tafel in de speeloefeningen is bewust anders dan in heel spel (keuze Bas, 27 dec 2026), met vaste maten in `BEWUST`. `PLAATJES=<map>` bewaart schermafbeeldingen |
| `scherm.js` | tien schermmaten: `menu`, `spel` (heel spel en samen spelen) of `oefeningen` |
| `rust.js` | het biedscherm wordt na het rekenen niet meer hertekend, en een echte klik op de knop werkt: elk probleem van de dag, en hele spellen met een eigen bod buiten de systeemkaart (v895, tip van een gebruiker) |
| `vergelijk.js` | nieuw tegen live op dezelfde nieuwe spellen: wat er misgaat (tabel fit, manche, slem en te hoog, zie hieronder), IMP's per reden van een anders gekozen bod, en hoe vaak de robot biedt wat WBridge5 bood. `[spellen per kaart] [zaad] [ref]` |
| `../tips/toets.js` | elke tip van een gebruiker sinds 28 dec heeft een dossier: gemeten op dezelfde en op soortgelijke handen, twee bronnen, een oordeel dat daarbij past, en een antwoord met de bron erin. Zie `../tips/LEESMIJ.md` |
| `../tips/scherm.js` | het antwoord aan de tipgever past op tien maten, "Anders, namelijk…" komt als nieuwe tip binnen, en de webmaster ziet vóór het versturen wat er meegaat (met een nagemaakte database) |
| `dekking.js` | de afvinklijst: elke afspraak in elk onderdeel van de app, opnieuw gemeten; een vinkje kwijt of een nieuwe afspraak die niet overal in zit is fout (zie `tools/dekking/LEESMIJ.md`) |
| `bronnen.json` | gangbaar: per versie `{"v", "afspraak", "bron": ["https://…"], "staat": "wat de bron zegt"}`, of `"afspraak": "geen nieuwe biedafspraak: …"`. Vanaf v880 ook, voor elke verbetering bij het bieden én het spelen (staande regels van Bas, 28 dec 2026): `"soort"` (bieding, uitkomst, tegenspel of afspelen), `"plek"` (keuze op de systeemkaart, of algemene regel), `"alert"` bij een bieding ("ja: …" of "nee: …") en `"bewijs"` (waarop getoetst, met de winst en de marge: alleen voorstellen wat structureel beter is). Ontbreekt er iets, dan geeft de keuring een ✗. De keuring drukt het bovenaan af als tabel "Wat is er nieuw" |

**Bieden: wat gaat er mis** (ja van Bas op dit overzicht, 27 dec 2026; vervangt "gezond verstand"). Eén tabel per 1.000 spellen: fit gemist (of in een verkeerde kleur), manche gemist, slem gemist en te hoog geboden. Neem de tabel zo over in de checklist aan Bas.
- Alleen echte missers: een ander contract was met open kaarten meer dan 2 IMP beter dan de eindstand, met de echte kwetsbaarheid. Hen (gedoubleerd) down spelen telt mee, een eigen offer dat twee of meer down gaat ook, gedoubleerd ("Een manche gemist, maar tegenstander down spelen en doubleren kan even interessant zijn").
- Live is een steekproef van 1.000 spellen per kaart; nieuw is live plus het verschil over alle spellen. IMP is nieuw tegen live, gemiddeld over de spellen die in die rij veranderden.
- Signaal: "kijk hier" (en ✗) als een rij duidelijk vaker voorkomt en dat geen IMP's wint, met waar het in zit en een voorbeeld; "meer, maar winst" als het wel wint; anders geen. "Het gaat erom dat je een signaal krijgt om verder ergens in te duiken als het er toe doet."
- "Echte missers" onder de maatstaf telt nog op de oude manier, op punten en troeven, zodat het verloop vergelijkbaar blijft.

## Top 5 verbeterkansen
Ja van Bas, 27 dec 2026. Uit `vergelijk.js`: per biedsituatie (wie opende, wat deed de ander) de IMP's per 1.000 spellen die blijven liggen, opgeteld over de laatste vijf versies (`kansen.json`), want één keuring geeft nog veel toeval.
- Per spel telt het contract dat op punten en troeven voor de hand lag, in **al** die spellen, ook als het met open kaarten slechter was. Winst min verlies dus; alleen de gelukte gevallen tellen zou elke situatie mooier maken dan hij is.
- "Eigen contract gemist": een eigen contract was meer dan 2 IMP beter. "Tegenpartij speelt terecht": zij spelen, en ons bod was hooguit een offer of leverde niets op ("Splits daarom ... ook meteen").
- Het is een lijst om in te duiken, geen opdracht: een nieuwe afspraak heeft nog steeds een bron, een meting en een ja nodig.

## Schuldregister
- **Oude meldingen:** fouten die live ook heeft en die een versie dus niet tegenhouden, met de versie waarin ze voor het eerst gezien zijn. Door de nieuwe willekeurige spellen kan een zeldzame melding een versie wegblijven; na tien versies niet gezien verdwijnt hij uit `schuld.json`.
- **Verdenkingen** bij `lezing.js`, tegenover live.
- **Bewuste uitzonderingen** in de toetsen, geteld in de code zelf (lijst `UITZ` in `overzicht.js`). Maak je ergens een nieuwe uitzonderingslijst, zet hem daar dan bij.
- **Geaccepteerde kruisjes** uit `geaccepteerd.json`.

## De maatstaf
Tien cijfers bovenaan elke checklist, met het verloop per versie (Bas, 27 dec 2026: van de oude cijfers "zegt me de 4 en 5 wel wat, maar de eerste 3 niet"; "Ja, reken het zo uit" op dit voorstel). Het zijn cijfers, geen ✓ of ✗. Alles is IMP's per 100 spellen, lager is beter; alleen 10 is een percentage.

**Bieden** (uit `vergelijk.js`, functie `maat`): tegenover het contract dat de twee handen samen aanwijzen op punten, troeven en verdeling, in alle spellen waar dat zo is, winst min verlies. Niet tegenover open kaarten: dan "mist" de robot in ongeveer 15% van de spellen een slem die bijna niemand biedt (gemeten).
- Verdeling (aanscherping van Bas, 27 dec 2026): met een fit tellen korte kleuren in beide handen mee, 3-2-1 zoals de steunpunten in de app. Gemeten op 14.535 fits verklaart dat 63% van het verschil in slagen, kale punten 52%. Een extra aftrek voor 4-3-3-3 maakte het niet beter: die mist de korte kleuren al.
- Grenzen: manche in een hoge kleur vanaf 26 (57% lukt), SA 26 punten, lage kleur 28, slem 33. De maat ziet beide handen; de robot niet, dus nul is niet haalbaar.
1. Deelscore: wij spelen in een verkeerde kleur, of vier keer pas met een fit. 2. Manche gemist. 3. Slem gemist. 4. Overboden: manche of slem met te weinig. 5a. Eigen contract gemist: zij spelen, terwijl ons bod erboven naar verwachting te maken was. 5b. Offerbod: gemist (gedoubleerd down was naar verwachting meer dan 2 IMP goedkoper dan hun contract) of verkeerd (wij boden door terwijl passen naar verwachting meer dan 2 IMP goedkoper was). Alles staat in één tabel (Bas, 28 dec 2026): kolommen lage kleur, hoge kleur, SA en samen (het contract dat het had moeten zijn), in elke cel de IMP's met tussen haakjes de verandering tegenover live. Onderin hetzelfde verlies nog eens, naar wat er werkelijk gebeurde: wij speelden een andere kleur, wij speelden SA, de tegenpartij speelde, goede soort maar te laag of te hoog, iedereen paste. Beide helften tellen op tot 'Bieden samen'. In `maatstaf.json` heten de cellen `manche.hoog`, `wSA.laag` enzovoort. De tabel schat wat een contract had moeten opleveren en kan daardoor de verkeerde kant op wijzen; eronder staat daarom wat de anders geboden spellen in echte scores opleverden, en dat gaat voor.

**Spelen** (uit `spel.js`): tegenover perfect spel met open kaarten.
6. Uitkomstkaart. 7. Tegenspel na de uitkomst, en het totaal van die twee: een scherpe uitkomst kan bij 6 iets kosten en bij 7 terugwinnen. 8. Afspelen met troef en 9. in SA, elk per 100 contracten van die soort, en het totaal van de leider per 100 spellen (dus geen optelsom). 10. Haalbaar contract gehaald: hoeveel van de contracten die met open kaarten vóór de uitkomst te maken waren, de leider ook maakt; 100% kan niet, want een goede snit zit soms fout. De beginstand (v873) is op 900 spellen gemeten; een keuring van 240 spellen heeft veel toeval, dus let op nieuw tegenover live.

Leider en tegenspel blijven daaronder twee losse punten met ✓ of ✗, want "een verbetering in de ene rol kan een verslechtering in de andere anders makkelijk maskeren" (Bas). Is `index.html` gelijk aan live, dan speelt `spel.js` alleen live.

**Ter controle, vergelijking met buiten de app** (tot v873 de cijfers 1 tot en met 3):
- **Lessite:** hoe vaak de app hetzelfde biedt, op verse voorbeelden. Die maakt de nachtrun (`nacht/JJJJ-MM-DD.json` in `/mnt/project-files/kruistoets/internet50/`, andere map: `REEKSEN=<map>`). De nieuwste reeksen tellen, tot ongeveer 150 voorbeelden. Vers = geen enkele hand uit de reeks staat in de historische set. **Herstel je iets uit een reeks, zet het voorbeeld dan in de historische set**; de hele reeks telt daarna niet meer mee. Weinig voorbeelden geeft veel toeval; vergelijk nieuw en live alleen op dezelfde regel.
- **Echte missers:** het deel van de willekeurige spellen dat op punten en troeven een gemiste of te hoge eindstand heeft, zonder de spellen waar alleen een hoge fit gemist is terwijl zij spelen.
- **WBridge5:** hoe vaak de robot hetzelfde biedt. Alleen een cijfer, geen kruisje meer (keuze Bas). Daalt het duidelijk, zoek dan wel uit waarom.

Behalve de lessite is elk cijfer dat van live plus het verschil dat op dezelfde nieuwe spellen gemeten is; zo lijkt een versie niet beter of slechter door makkelijke of moeilijke spellen. Het rauwe cijfer van deze keuring staat bij de punten eronder.

De rijen v786 tot en met v830 zijn achteraf gemeten, alle op dezelfde 144.000 spellen en dezelfde 72 voorbeelden.

Grenzen: bij "uitleg" telt de toets honneurpunten, dus een uitleg met verdelingspunten kan een onterechte melding geven. "Beeld" meet twee bied- en twee speeloefeningen en geen eindschermen.

Uitleg, nog niet getoetst: theoriezinnen die niet in `theorie-zinnen.js` staan (vooral over spelen en tegenspel, en puntengrenzen op een andere kaart dan de standaardkaart), het scherm "Waarom kost deze kaart een slag", de kansberekening zelf en "pech, geen fout" in de analyse, en of een goede reden bij een speeltip ook de beste reden is.
