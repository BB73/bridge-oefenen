# De afvinklijst (Bas, 29 dec 2026)

"Kunnen we ook een afvinklijst maken van wat waar al verwerkt is? En wat nog verwerkt moet worden." Aanleiding: bij Romeins-Lavinthal bleek bij de uitkomst dat de robot het signaal niet gebruikte, terwijl de afspraak wel op de systeemkaart stond.

Afgesproken: **een vinkje komt alleen uit een toets.** Geen toets, dan "niet getoetst". De keuring vult de lijst bij elke versie opnieuw; een vinkje dat wegvalt houdt de versie tegen.

| bestand | wat het doet |
|---|---|
| `dekking.js` | meet elke keuze van de systeemkaart (`WZ_Q`) met de omdraaiproef: dezelfde handen, dezelfde bieding of kaarten, alleen die ene keuze anders. Verandert er in een onderdeel niets, dan doet dat onderdeel er niets mee. Duurt ongeveer zeven minuten; met een derde argument alleen de vragen die daarop passen. |
| `std.js` | meet elke standaardafspraak (`STD_AFSPR`) met de eigen situaties uit `standaard.js` |
| `lijst.js` | maakt van die metingen `lijst.json` |
| `pagina.js` | maakt van `lijst.json` de leesbare pagina voor Bas |
| `kaart.js`, `spel.js`, `uitkomst.js`, `std-meet.js` | de metingen zelf, in de pagina: bieden, signaleren, de uitkomstkaart los nagerekend, standaardafspraken |
| `situaties.js`, `standaard.js`, `theorie-woorden.js` | extra situaties, situaties per standaardafspraak, en de woorden waaraan de theorie te herkennen is |

In de keuring: `node tools/keuring/keuring.js dekking`.

## Wanneer staat er een vinkje?

| onderdeel | vinkje als |
|---|---|
| Robot doet het | keuze: de robot biedt of speelt anders door deze keuze én een toets rekent los na of dat klopt (een regel in `tools/systeemkaart/regels-*.js`, `uitkomst.js`, of `signalen.js` in de keuring). Standaardafspraak: minstens 90% goed in elke situatie |
| Partner leest het | partner biedt of speelt daarna anders door deze keuze; bij een standaardafspraak: hij rekent op de beloofde punten (hooguit 2 ernaast) en lengte |
| Tip | het lampje geeft een tip in die situatie (minstens 90%) |
| Uitleg en alert | de uitleg of alert bij het bod verandert mee; een alert die bij elke keuze hetzelfde zegt is "deels" |
| Theorie | de tekst staat er én de zin is nagespeeld |
| Oefening | vragen of antwoorden veranderen mee, of de afspraak heeft een eigen oefening |
| Analyse na afloop | de uitleg of het slagenoverzicht na het spel verandert mee |

Wat de lijst niet zegt: of een ontbrekend vinkje slagen of IMP's kost. Dat partner een bod niet precies leest kostte eerder gemeten bijna niets.

## Een nieuwe afspraak

- Op de systeemkaart (`WZ_Q`): staat vanzelf in de lijst. Heeft hij een andere situatie nodig dan het voorbeeld bij de vraag (`ex`), zet die in `situaties.js`. Zet de regel ook in `tools/systeemkaart/regels-*.js`, anders blijft de robot "niet getoetst".
- Als standaardafspraak (`STD_AFSPR`): schrijf de situatie in `standaard.js`, naar de tekst van de afspraak en niet naar wat de robot doet.
