# Nacontrole van gespeelde spellen (v756)
- `toets.js [poort]`: vaste toets met biedingen waarin de robot een fout maakte (afspelen en tegenspel staan sinds v871 in `../historie/spelen.js`); moet goed zijn vóór elke versie. Net als `../systeemkaart/toets.js` en `../systeemkaart/oefeningen.js` (zie CLAUDE.md, Testen).
- `../systeemkaart/toets.js <poort> 20 spelers:<spelcheck.json>`: elke nacht, de systeemkaart van iedereen die speelde.
- `scan.js <poort> <uit.json> <sec>`: bieden. Eigen hand vast, andere handen opnieuw verdeeld met dezelfde bieding, elk ander bod vergeleken (IMP).
- `play.js <poort> <uit.json> <sec> <gewoon|sterk>`: uitkomst, tegenspel en afspelen op dezelfde manier (slagen).
- `echt.js <spelcheck.json> <uit.json> [vanaf-datum] [deel] [delen]`: echte spellen uit de database nakijken; alleen de robots, niet de mensen.
- `cmp.js` / `cmpsum.js`: twee versies op dezelfde spellen vergelijken.
- Echte spellen staan anoniem in de database onder `spelcheck/` (openbaar leesbaar).
`open.js` laat alleen verkeer naar localhost toe. Een melding bij bieden is een verdenking: eerst naast de systeemkaart leggen.

## Tussenbiedingen
- `scan.js <poort> <uit> <sec> tussen`: alleen biedingen waarin beide kanten meedoen.
- `logic.js <nr>` + `lsum.js`: honderdduizenden biedingen met tussenbod; telt waar de partner een bod verkeerd leest en rare eindcontracten (uitvoer in de huidige map).
- `cue.js [poort]`: passen op partners cuebid. `why.js '<regex>' [n]`: voorbeelden met de reden per bod.
- `duel.js <vanaf> <aantal> <max> [kaart.json]` + `dsum.js`: oude versie (poort 8766) tegen nieuwe (8765) op dezelfde spellen, IMP per reden.

## Hulpjes (v771)
- `esum.js <uit.json> ...`: de meldingen van echt.js per spel.
- `hk.js`: hoe vaak een robot een kleur biedt die de tegenpartij al bood, per reden.

## Herkomst van robotbiedingen (v784)
- Elk record in `spelcheck/` heeft sinds v784 `bk` (per bod: k = systeemkaart, s = standaardafspraak, i = inschatting, - = mens, ? = niet na te rekenen) en, als er gespeeld is, `pk` (per kaart in `L`: v = vuistregel, w = tegenspeler wijkt af van de vuistregel, b = berekening van de leider, - = mens of geen keuze). Oudere records rekent `inschat.js` zelf na.
- `inschat.js <spelcheck.json> <uit.json> [sec] [vanaf-id] [deel]`: groepeert de inschattingen en zoekt per soort bieding of een ander bod gemiddeld beter is. Een uitkomst is een aanwijzing: leg hem naast de theorie, toets hem met `duel.js` en leg hem voor aan Bas (vaste afspraak, of "hier schatten we in"). Nooit zelf een afspraak invoeren.
- `insum.js <in1.json> ...`: de uitkomsten van meerdere delen van `inschat.js` samen; het gemiddelde is IMP ten opzichte van het bod van de robot.

## Offers, doublet en kwetsbaarheid (Bas, 27 dec 2026)
"Neem ook kwetsbaarheid, offerbiedingen, doublet etc. mee in de alternatieven. Een manche gemist, maar tegenstander down spelen en doubleren kan even interessant zijn."
- `CK.alts` neemt naast elk bod op dit en het volgende niveau ook pas (laten spelen), doublet, redoublet, de manches en, zodra de tegenpartij heeft geboden, elk offer tot en met 5 hoog.
- `CK.score(..., streng)`: gaat de kant van de bieder na een biedstrijd op 4-niveau of hoger twee of meer down, dan telt dat gedoubleerd. Zo lijkt een offer niet te goedkoop omdat de robots het laten lopen.
- `echt.js` zet bij elke melding de kwetsbaarheid (`kw`) en het soort alternatief (`soort`: doublet, redoublet, offer of manche, laten spelen, bod).
- Let op: een redoublet of een kunstmatig bod (2SA) kan te goed lijken doordat de robots het verkeerd lezen. Bekijk altijd hoe de bieding verder ging.
