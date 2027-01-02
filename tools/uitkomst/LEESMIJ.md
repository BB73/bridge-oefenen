# Volgorde bij het uitkomen: percentages per regel

Bas, 2 jan 2027: "Kun je de volgorde ook toetsen in de nachtrun met scenario's en op internet? De uitkomsten (%) van de scenario's moeten in de app vastgelegd worden. In x% koste die uitkomst geen slag en in % procent leverde dat het beste tegenspel in het verdere uitspelen." Kaart: "Ja, verversen na mijn ja".

- `node tools/uitkomst/meet.js <van> <n> [preset] [poort] [uit.json]` (lokale server op de poort, standaard 8765): willekeurige spellen, de robots bieden, en per spel de regel die de uitkomst bepaalt (1 = Lightner, 2 = partners kleur, 2u = de uitzondering daarop, verder het nummer uit de tiptekst). `geen` = met open kaarten was geen andere uitkomst beter; `best` = uitgespeeld door de robots leverde de regelkaart minstens zoveel slagen als een uitkomst in elke andere kleur. Ongeveer 75 spellen per 20 minuten per proces; vier processen naast elkaar gaat goed. Neem elke nacht een ander beginnummer.
- `node tools/uitkomst/som.js [--schrijf] uit-*.json`: telling per regel; `--schrijf` legt hem vast in `cijfers.json`.
- `node tools/uitkomst/zet.js`: schrijft de percentages uit `cijfers.json` bij de regels in de theorie van `index.html` (een regel met minder dan 40 keer krijgt "nog te weinig gemeten"). `--kijk` meldt alleen of de theorie afwijkt.
- De nachtrun meet en meldt. De cijfers in de app veranderen alleen met een versie waar Bas ja op zegt: leg nieuwe metingen dan samen met de oude vast (alle uit-bestanden aan som.js geven), draai zet.js en leg de versie voor.
