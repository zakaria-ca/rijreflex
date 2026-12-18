# Rijreflex

**[Oefen gratis voor je autotheorie](https://zakaria-ca.github.io/rijreflex/)**

Kies **Start gratis proefles**. Je hoeft niets te installeren. Er zijn 26 lessen in zes modules met samen 208 oefenvragen voor het Nederlandse autorijbewijs B. Na elke vraag krijg je uitleg. Je kunt ook een toets met tien vragen maken, je fouten opnieuw oefenen, een kijktraining met bewegende verkeerssituaties doen en een oefenexamen maken met dezelfde opzet als het CBR-examen: 50 vragen, 30 minuten en 44 goed om te slagen.

## Zo leer je

- **Voorspel eerst.** Elke les begint met één vraag, nog vóór de uitleg. Ook een foute gok helpt je de uitleg beter te onthouden.
- **Zeker of twijfel.** Na elk antwoord zeg je hoe zeker je bent. Een fout die je zeker wist, is een blinde vlek. Die oefen je extra.
- **Gespreid herhalen.** Vragen komen terug na 1, 3, 7 en 14 dagen. Na een fout begin je weer bij één dag.
- **Kijktraining.** Een verkeerssituatie bevriest op het spannendste moment en jij voorspelt wat er gebeurt.

Op de pagina **Zo leer je** in de site staat waarom dit werkt, met het onderzoek erachter.

## Verder leren

Ga terug naar de [oefensite](https://zakaria-ca.github.io/rijreflex/) en kies **Verder leren**. Je eerste herhaling staat de volgende dag klaar. Na een week kun je acht nieuwe situaties proberen in de weekcheck.

Op de oefensite bewaart je browser zelf de resultaten. Wil je van apparaat wisselen, kies dan **Mijn voortgang** en **Bewaar een kopie**. Open op je andere apparaat **Mijn voortgang**, kies **Kopie openen** en selecteer het bestand. Bevestig met **Voortgang overnemen**. Bestaande lesresultaten blijven behouden. Bewaar dit persoonlijke bestand buiten GitHub.

[Download de offline oefensite](https://github.com/zakaria-ca/rijreflex/archive/refs/heads/gh-pages.zip) om de oefeningen ook zonder internet te gebruiken. Pak de zip uit en open **index.html** in een browser die lokale HTML ondersteunt.

## De volledige app uitproberen

De online leeromgeving gebruikt ChatGPT voor de aanmelding en een afzonderlijke database voor de resultaten. De GitHub-oefensite heeft geen toegang tot die database.

Wil je de app op je eigen computer uitproberen? [Download het hele project](https://github.com/zakaria-ca/rijreflex/archive/refs/heads/main.zip). Pak het bestand uit en open **START-HIER.txt**. Met [Node.js 24 of hoger](https://nodejs.org/) kun je de lokale versie via **Start-Windows.cmd** of **Start-Mac.command** openen. Op Linux gebruik je `node start.mjs`. De lokale versie heeft eigen testaccounts met een wachtwoord en herstelcode. Gebruik een fictief testadres.

Ontwikkelaars kunnen ook [een GitHub Codespace voorbereiden](https://github.com/codespaces/new?hide_repo_select=true&ref=main&repo=1497297688). Controleer eerst je gratis gebruik en eventuele kosten. De werkruimte is tijdelijk. Houd de poort privé en stop de werkruimte na gebruik.

## Techniek

De drie versies gebruiken dezelfde lessen, toetslogica en vormgeving. In de map **app** kun je deze opdrachten gebruiken met Node.js 24 en npm.

| Opdracht | Doel |
| --- | --- |
| `npm ci` | Installeer de vastgelegde pakketversies. |
| `npm test` | Controleer lessen, gastopslag, accounts, synchronisatie en formulieren. |
| `npm run schermen` | Controleer de opbouw van de schermen in alle drie de versies. |
| `npm run build` | Bouw de lokale app in **dist**. |
| `npm start -- --local` | Start de lokale versie op [deze computer](http://127.0.0.1:3000/). |
| `npm run pages` | Bouw de zelfstandige oefensite in **dist-pages**. |
| `npm run sites` | Bouw de Worker voor de leeromgeving en neem de migraties uit **drizzle** mee. |

GitHub Pages gebruikt de hoofdmap van **gh-pages**. In **main** staat dezelfde pagina in **docs**. Werk bij een wijziging ook de vooraf gebouwde lokale versie in **app/dist** bij. De build voor Pages kan optioneel via `VITE_LEEROMGEVING` naar een toegankelijke ChatGPT Site verwijzen.

De Worker gebruikt de identiteit van de Sites-gateway en de D1-binding **DB**. Gebruik hem uitsluitend achter die vertrouwde gateway. In deze repository levert de build **dist-worker** op. De koppeling met de afzonderlijke Site blijft in de beheerde Sites-omgeving. De hostinggegevens, accounts, wachtlijst en berichten staan buiten de openbare broncode.

## Over de cursus

Rijreflex is onafhankelijk van het CBR. Deze startcursus vult je rijopleiding aan. De oefenscore voorspelt geen examenuitslag. Bespreek de actuele regels met je instructeur. Oefen alleen buiten het verkeer.

De foto van de rijles is van [Antoni Shkraba](https://www.pexels.com/photo/7144214/) via [Pexels](https://www.pexels.com/license/). Zie de [licenties voor de software en lettertypen](app/public/licenties).
