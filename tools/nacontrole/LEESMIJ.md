# Nacontrole van gespeelde spellen (v756)
- `toets.js [poort]`: vaste toets met spellen waarin de robot een fout maakte; moet goed zijn vóór elke versie.
- `scan.js <poort> <uit.json> <sec>`: bieden. Eigen hand vast, andere handen opnieuw verdeeld met dezelfde bieding, elk ander bod vergeleken (IMP).
- `play.js <poort> <uit.json> <sec> <gewoon|sterk>`: uitkomst, tegenspel en afspelen op dezelfde manier (slagen).
- `echt.js <spelcheck.json> <uit.json> [vanaf-datum] [deel] [delen]`: echte spellen uit de database nakijken; alleen de robots, niet de mensen.
- `cmp.js` / `cmpsum.js`: twee versies op dezelfde spellen vergelijken.
- Echte spellen staan anoniem in de database onder `spelcheck/` (openbaar leesbaar).
`open.js` laat alleen verkeer naar localhost toe. Een melding bij bieden is een verdenking: eerst naast de systeemkaart leggen.
