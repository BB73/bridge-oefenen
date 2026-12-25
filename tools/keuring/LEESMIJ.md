# De keuring
Bas, 25 dec 2026: "vanaf nu krijg ik eerst een checklist van al die punten voordat iets live gaat". Eén commando draait alle vaste toetsen en drukt die checklist af:

`node tools/keuring/keuring.js` (start zelf een server; duurt een aantal minuten, dus op de achtergrond draaien)

- Eerst `git fetch origin main`, samenvoegen en het definitieve versienummer in `sw.js`. Verandert er daarna iets, dan telt de uitslag niet meer en begint de keuring opnieuw. Onderbroken? Nog een keer starten gaat verder waar hij was.
- `✓` goed, `✗` fout (niet live zetten), `○` niet gedraaid of nog niet gebouwd (telt nooit als goed). "Niets nieuws; N oude meldingen" = de versie die live staat had die ook.
- Losse punten: `node tools/keuring/keuring.js bieden beeld`. Zelfde willekeurige spellen als een eerdere keuring: `--zaad=<n>` (staat boven de checklist). De volledige uitvoer van een fout punt staat in het genoemde bestand.
- Zet de checklist in gewone taal en met de kleuren uitgeschreven bij de vraag aan Bas.

| Bestand | Toetst |
|---|---|
| `bieden.js` + `pagina.js` | forcing, uitleg, alerts, gaten, vastlopers op alle standaardkaarten, kaarten van spelers en willekeurige kaarten; en of heel spel, samen spelen en de robots met dezelfde kaart hetzelfde bieden, alerteren en uitkomen. `ALLES=1` toont ook de oude meldingen |
| `geheim.js` | de uitleg bij een bod noemt wat het bod belooft (4+k), niet de echte lengte of de exacte punten, en de belofte klopt met de hand |
| `teksten.js` | de antwoordtekst van elke oefening: punten, lengtes en het genoemde bod kloppen met de hand en het antwoord |
| `spelen.js` | de reden bij elke gespeelde kaart, de vuistregeltips, de kernvraag, en de uitleg bij een eigen bod dat afwijkt van de systeemkaart |
| `theorie.js` | de zinnen uit `theorie-zinnen.js` staan nog letterlijk in de theorie en de robot biedt wat er staat; elke voorbeeldhand (dertien kaarten, punten, lengtes, bod); elke theoriepagina op elke standaardkaart; de genoemde kansen. Wijzigt de theorie, pas dan de zin in `theorie-zinnen.js` mee aan |
| `analyse.js` | robots bieden en spelen hele spellen (met foutjes), daarna worden alle analyseschermen nagerekend: slagen, score, "x gespeeld, y was beter" met open kaarten, punten, troeven, stops, optelsommen, beste contract, Per slag. `TEL=1` toont hoe vaak elke bewering voorkwam |
| `beeld.js` | tafel, biedkaartjes, kaarten en knoppen in oefeningen en samen spelen naast het hele spel. `PLAATJES=<map>` bewaart schermafbeeldingen |
| `scherm.js` | tien schermmaten: `menu`, `spel` (heel spel en samen spelen) of `oefeningen` |
| `vergelijk.js` | nieuw tegen live op dezelfde nieuwe spellen: gezond verstand (gemiste fit, manche, slem; met het totaal dat nu nog niet goed gaat, zet dat ook in de checklist aan Bas), IMP's per reden van een anders gekozen bod, en hoe vaak de robot biedt wat WBridge5 bood. `[spellen per kaart] [zaad] [ref]` |
| `bronnen.json` | gangbaar: per versie `{"v", "afspraak", "bron": ["https://…"], "staat": "wat de bron zegt"}`, of `"afspraak": "geen nieuwe biedafspraak: …"` |

Grenzen: bij "uitleg" telt de toets honneurpunten, dus een uitleg met verdelingspunten kan een onterechte melding geven. "Beeld" meet twee bied- en twee speeloefeningen en geen eindschermen.

Bekend en nog open: met twee vijfkaarten zonder passend tweekleurenbod en 8–11 punten past de robot, terwijl de theorie een gewoon volgbod in de hoogste kleur noemt. Proef 25 dec 2026: +1,7 IMP per anders spel, maar vaker een contract met hooguit zes troeven; wacht op keuze van Bas.

Uitleg, nog niet getoetst: theoriezinnen die niet in `theorie-zinnen.js` staan (vooral over spelen en tegenspel, en puntengrenzen op een andere kaart dan de standaardkaart), het scherm "Waarom kost deze kaart een slag", de kansberekening zelf en "pech, geen fout" in de analyse, en of een goede reden bij een speeltip ook de beste reden is.
