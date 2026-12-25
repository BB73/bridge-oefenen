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
| `beeld.js` | tafel, biedkaartjes, kaarten en knoppen in oefeningen en samen spelen naast het hele spel. `PLAATJES=<map>` bewaart schermafbeeldingen |
| `scherm.js` | tien schermmaten: `menu`, `spel` (heel spel en samen spelen) of `oefeningen` |
| `vergelijk.js` | nieuw tegen live op dezelfde nieuwe spellen: gezond verstand (gemiste fit, manche, slem; met het totaal dat nu nog niet goed gaat, zet dat ook in de checklist aan Bas; sinds v830 per kant: alleen de kant die anders biedt telt, en een gemiste fit of manche die IMP's oplevert is geen achteruitgang, beide staan er apart bij), IMP's per reden van een anders gekozen bod, en hoe vaak de robot biedt wat WBridge5 bood. `[spellen per kaart] [zaad] [ref]` |
| `bronnen.json` | gangbaar: per versie `{"v", "afspraak", "bron": ["https://…"], "staat": "wat de bron zegt"}`, of `"afspraak": "geen nieuwe biedafspraak: …"` |

Grenzen: bij "uitleg" telt de toets honneurpunten, dus een uitleg met verdelingspunten kan een onterechte melding geven. "Beeld" meet twee bied- en twee speeloefeningen en geen eindschermen. Theorieteksten worden niet met de robot vergeleken.

Uitleg, nog niet getoetst: de analyse na het spelen, de theorie, en of een goede reden bij een speeltip ook de beste reden is (alleen de feiten in de reden worden nagerekend).
