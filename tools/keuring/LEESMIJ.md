# De keuring
Bas, 25 dec 2026: "vanaf nu krijg ik eerst een checklist van al die punten voordat iets live gaat". Eén commando draait alle vaste toetsen en drukt die checklist af:

`node tools/keuring/keuring.js` (start zelf een server; duurt een aantal minuten, dus op de achtergrond draaien)

- Eerst `git fetch origin main`, samenvoegen en het definitieve versienummer in `sw.js`. Verandert er daarna iets, dan telt de uitslag niet meer en begint de keuring opnieuw. Onderbroken? Nog een keer starten gaat verder waar hij was.
- `✓` goed, `✗` fout (niet live zetten), `○` niet gedraaid of nog niet gebouwd (telt nooit als goed). "Niets nieuws; N oude meldingen" = de versie die live staat had die ook.
- Losse punten: `node tools/keuring/keuring.js bieden beeld`. Zelfde willekeurige spellen als een eerdere keuring: `--zaad=<n>` (staat boven de checklist). De volledige uitvoer van een fout punt staat in het genoemde bestand.
- Bovenaan staat de maatstaf; zet die ook bovenaan in het bericht aan Bas. De keuring schrijft de cijfers van deze versie in `maatstaf.json`: leg dat bestand daarna vast en push het mee (het telt niet mee voor "verandert er iets, dan opnieuw keuren").
- Zet de checklist in gewone taal en met de kleuren uitgeschreven bij de vraag aan Bas.

| Bestand | Toetst |
|---|---|
| `maatstaf.js` + `maatstaf.json` | cijfer 1 van de maatstaf, en het verloop van alle drie per versie (zie onder) |
| `bieden.js` + `pagina.js` | forcing, uitleg, alerts, gaten, vastlopers op alle standaardkaarten, kaarten van spelers en willekeurige kaarten; en of heel spel, samen spelen en de robots met dezelfde kaart hetzelfde bieden, alerteren en uitkomen. `ALLES=1` toont ook de oude meldingen |
| `labels.js` | het label NF, 1F of MF bij elk bod (`fSoort` in index.html): een vaste tabel met het juiste label per systeemkaart, en op alle kaarten dat niemand past op 1F of MF, dat de uitleg het label niet tegenspreekt en dat het woord forcing niet los in de uitleg staat |
| `geheim.js` | de uitleg bij een bod noemt wat het bod belooft (4+k), niet de echte lengte of de exacte punten, en de belofte klopt met de hand |
| `teksten.js` | de antwoordtekst van elke oefening: punten, lengtes en het genoemde bod kloppen met de hand en het antwoord |
| `spelen.js` | de reden bij elke gespeelde kaart, de vuistregeltips, de kernvraag, en de uitleg bij een eigen bod dat afwijkt van de systeemkaart |
| `theorie.js` | de zinnen uit `theorie-zinnen.js` staan nog letterlijk in de theorie en de robot biedt wat er staat; elke voorbeeldhand (dertien kaarten, punten, lengtes, bod); elke theoriepagina op elke standaardkaart; de genoemde kansen. Wijzigt de theorie, pas dan de zin in `theorie-zinnen.js` mee aan |
| `analyse.js` | robots bieden en spelen hele spellen (met foutjes), daarna worden alle analyseschermen nagerekend: slagen, score, "x gespeeld, y was beter" met open kaarten, punten, troeven, stops, optelsommen, beste contract, Per slag. `TEL=1` toont hoe vaak elke bewering voorkwam |
| `beeld.js` | tafel, biedkaartjes, kaarten en knoppen in oefeningen en samen spelen naast het hele spel. `PLAATJES=<map>` bewaart schermafbeeldingen |
| `scherm.js` | tien schermmaten: `menu`, `spel` (heel spel en samen spelen) of `oefeningen` |
| `vergelijk.js` | nieuw tegen live op dezelfde nieuwe spellen: gezond verstand (gemiste fit, manche, slem; met het totaal dat nu nog niet goed gaat, zet dat ook in de checklist aan Bas), IMP's per reden van een anders gekozen bod, en hoe vaak de robot biedt wat WBridge5 bood. `[spellen per kaart] [zaad] [ref]` |
| `bronnen.json` | gangbaar: per versie `{"v", "afspraak", "bron": ["https://…"], "staat": "wat de bron zegt"}`, of `"afspraak": "geen nieuwe biedafspraak: …"` |

Gezond verstand telt eerlijk (Bas, 27 dec 2026: "Een manche gemist, maar tegenstander down spelen en doubleren kan even interessant zijn"): of een versie slechter is, hangt alleen nog af van gemiste fits, manches en slems die met open kaarten meer dan 2 IMP hadden opgeleverd boven de eindstand, met de echte kwetsbaarheid, hun contract down (al dan niet gedoubleerd) en een eigen offer dat gedoubleerd down gaat. De telling staat in drie punten (Bas, 27 dec 2026: "Kun je de telling in drie delen opsplitsen voortaan?"): fit, manche en slem, elk met erbij, opgelost en de stand tegen live. De oude telling op punten en troeven staat er nog naast, zodat het verloop vergelijkbaar blijft; ook cijfer 2 van de maatstaf telt nog op de oude manier.

## De maatstaf
Drie cijfers bovenaan elke checklist, met het verloop per versie (ja van Bas, 25 dec 2026, op zijn vraag "Hoe kun je een maatstaf geven over hoe goed de app is?"). Het zijn cijfers, geen ✓ of ✗.

1. **Rapportcijfer:** hoe vaak de app hetzelfde biedt als de lessite, op verse voorbeelden. Die maakt de nachtrun (`nacht/JJJJ-MM-DD.json` in `/mnt/project-files/kruistoets/internet50/`, andere map: `REEKSEN=<map>`). De nieuwste reeksen tellen, tot ongeveer 150 voorbeelden.
   - Vers = geen enkele hand uit de reeks staat in de historische set. **Herstel je iets uit een reeks, zet het voorbeeld dan in de historische set**; de hele reeks telt daarna niet meer mee.
   - Weinig voorbeelden geeft veel toeval; de marge staat erbij. Vergelijk nieuw en live alleen op dezelfde regel (dezelfde voorbeelden).
2. **Echte missers:** het deel van de willekeurige spellen dat "gezond verstand" meldt, zonder de spellen waar alleen een hoge fit gemist is terwijl zij spelen. Het punt "gezond verstand" zelf telt die wel mee (keuze Bas).
3. **Tweede mening:** hoe vaak de robot biedt wat WBridge5 bood.

Cijfer 2 en 3 zijn het cijfer van live plus het verschil dat op dezelfde nieuwe spellen gemeten is; zo lijkt een versie niet beter of slechter door makkelijke of moeilijke spellen. Het rauwe cijfer van deze keuring staat bij de punten eronder.

De rijen v786 tot en met v830 zijn achteraf gemeten, alle op dezelfde 144.000 spellen en dezelfde 72 voorbeelden.

Grenzen: bij "uitleg" telt de toets honneurpunten, dus een uitleg met verdelingspunten kan een onterechte melding geven. "Beeld" meet twee bied- en twee speeloefeningen en geen eindschermen.

Uitleg, nog niet getoetst: theoriezinnen die niet in `theorie-zinnen.js` staan (vooral over spelen en tegenspel, en puntengrenzen op een andere kaart dan de standaardkaart), het scherm "Waarom kost deze kaart een slag", de kansberekening zelf en "pech, geen fout" in de analyse, en of een goede reden bij een speeltip ook de beste reden is.
