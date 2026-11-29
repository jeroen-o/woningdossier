# PandWise-extensie voor Funda

Voegt op een woningpagina van Funda de knop **Check met PandWise** toe en een rechtermuisknop-optie **Check "…" met PandWise** voor een geselecteerd adres op elke andere pagina. De knop opent de gratis woningcheck op https://pandwise.nl met het adres (en, als de extensie die op de pagina vindt, vraagprijs, woon- en perceeloppervlak) alvast ingevuld. In stap 2 van PandWise kunt u die gegevens controleren en aanpassen.

## Installeren (Chrome, Edge, Brave)
1. Download en pak de map `extension` uit (of de zip).
2. Ga naar `chrome://extensions` (Edge: `edge://extensions`) en zet **Ontwikkelaarsmodus** aan.
3. Klik **Uitgepakte extensie laden** en kies de map `extension`.

## Installeren (Firefox)
1. Ga naar `about:debugging#/runtime/this-firefox`.
2. Klik **Tijdelijke add-on laden** en kies `extension/manifest.json`. (Blijft tot Firefox wordt afgesloten; voor blijvend gebruik is ondertekening via addons.mozilla.org nodig.)

## Privacy
- De extensie vraagt alleen toegang tot `www.funda.nl` (woningpagina's) en de rechtermuisknop-optie. Geen tracking, geen analytics, geen externe code.
- De gegevens staan in het deel na `#` van de link. De browser stuurt dat deel niet naar een server; PandWise leest het lokaal in uw browser.
- PandWise vraagt zelf open registers (PDOK, CBS, RIVM, Leefbaarometer, RVO, 3D BAG) met het adres op; zie https://pandwise.nl.

## Beperkingen
- De extensie leest vraagprijs en oppervlakten uit de zichtbare tekst van de Funda-pagina. Past Funda de opmaak aan, dan ontbreken die gegevens; het adres komt altijd uit de Funda-link. Controleer in stap 2 van PandWise altijd of de gegevens kloppen.
- Niet gepubliceerd in een extensiewinkel; installatie als uitgepakte extensie.
- Indicatie, geen taxatie of waardebepaling.

## Voor de beheerder
De downloadzip op de site (`pandwise-extensie.zip`, pagina `extensie.html`) wordt herbouwd na elke wijziging in `extension/`: `rm -f pandwise-extensie.zip && zip -qr pandwise-extensie.zip extension`.
