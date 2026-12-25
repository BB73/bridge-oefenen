# Historische set
Bas, 25 dec 2026: "Ik wil dat biedvoorbeelden waarbij we overeen zijn gekomen hoe het had gemoeten en hersteld zijn in een versie, niet door een nieuwe versie teniet wordt gedaan. Dus je moet altijd een historische set testen." En: "Het kan zijn dat de nieuwe versie toch beter is, maar dan moeten we het eerst bespreken."

- `toets.js [poort] [vergelijk met]`: draait `voorbeelden.js` (afspraken van v514 tot v773) en `../nacontrole/toets.js` (foute spellen vanaf v754), en vergelijkt beide lijsten met `origin/main` (eerst `git fetch`). Fout = een voorbeeld gaat mis, is verdwenen of laat meer biedingen toe.
- Nieuw hersteld voorbeeld: zet het in de versie die het herstelt in `../nacontrole/toets.js` of `voorbeelden.js`, met de echte hand en de kaart van de speler (`kaart`).
- Een nieuwe versie wil een voorbeeld anders bieden: laat het voorbeeld staan en leg het aan Bas voor met bieding, hand, oud en nieuw bod, de reden en de meting (IMP's). Pas na zijn ja: voorbeeld aanpassen en in `gewijzigd.json` zetten: `{"sleutel": "<uit de melding>", "oud": "...", "nieuw": "...", "imp": "...", "akkoord": "Bas, datum: zijn woorden"}`.
- `sleutel` staat in de melding van de toets.
