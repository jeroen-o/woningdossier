# PandWise — gratis woningcheck op open data

> **Model 2.30.0 · november 2026** · https://pandwise.nl  
> Eén standalone HTML-bestand. Geen backend, geen account, geen API-sleutel, geen opslag.

PandWise combineert openbare registers tot een feitencheck voor een woning: BAG, BRK, CBS, RIVM, PDOK, RVO en de Leefbaarometer, met een indicatieve woningwaarde (bandbreedte, geen taxatie), funderingscijfer, klimaatcijfer, geluid, bied- en verkoopstrategie en een adviseursrapport. De pagina draait volledig in de browser.

Wat er per versie is veranderd staat in [CHANGELOG.md](CHANGELOG.md). Deze README beschrijft de huidige werking.

## Inhoud

- [Werking](#werking)
- [Wat je krijgt](#wat-je-krijgt)
- [Waardemodel](#waardemodel)
- [Databronnen](#databronnen)
- [Scoremodellen](#scoremodellen)
- [Beperkingen en compliance](#beperkingen-en-compliance)
- [Installatie en gebruik](#installatie-en-gebruik)
- [Browserextensie](#browserextensie)
- [SEO en GEO](#seo-en-geo)
- [Ontwikkeling en onderhoud](#ontwikkeling-en-onderhoud)
- [Licentie](#licentie)

## Werking

1. Voer een adres of Funda-link in (`?embed=1` voor insluiten; deellinks `#q=…&vp=…&w=…&pc=…`).
2. PandWise vraagt live de open registers op, rechtstreeks vanuit de browser. Er is geen tussenserver en er wordt niets opgeslagen of verzonden.
3. **Stap 2, "Controleer de gegevens":** woonoppervlak, overige inpandige ruimte, perceel, bouwjaar, woningtype, energielabel, funderingscijfer en staat binnen en buiten zijn ingevuld uit de registers en aan te passen. Daarna volgt de indicatieve woningwaarde.
4. Het dossier toont signalen, vergelijkingen, scores en de strategieën. Via "Pas gegevens aan" kom je terug bij de invoer.

## Wat je krijgt

| Onderdeel | Inhoud |
|---|---|
| **Dossier** | Signalen (rood/geel/groen), vergelijking met de aangepaste gegevens, indicatieve waarde met vijf scenario's naar staat, WOZ en markt, object en kadaster, buurt (CBS, scholen en opvang, geregistreerde criminaliteit per gemeente, Leefbaarometer met vijf dimensies), geluid, gebouw en verdieping, kaart, bronnen |
| **Funderingscijfer** (2–8) | Bouwjaar, bodem (BRO), maaiveld (AHN4), RVO-aandachtsgebied en grondwater; aanpasbaar |
| **Klimaatcijfer** (1–10) | Fundering, overstroming, hitte, wateroverlast, droogte; energielabel en bergingspotentieel apart |
| **Biedstrategie** | Uitgangspositie, waarde-indicatie naast vraagprijs en bod, onderhandelingspunten uit het dossier, scenario-doorrekening met uitsplitsbare kosten koper, voorbehouden, vragen en stappen, biedbrief (sjabloon, NL/EN) |
| **Verkoopstrategie** | Positionering, waarde-indicatie, mededelingsplicht met dossiersignalen, documenten, verkoopmethode, netto-opbrengst, stappen, verkoopbrief (sjabloon, NL/EN) |
| **Adviseursrapport** | PDF via `window.open()` met voorblad (adviseur, kantoor, klant, samenvatting), dossier, fundering en klimaat; ook een korte versie en losse strategie-PDF's |
| **Adviseurs-tab** | Bedrijfsnaam, adres, e-mail, telefoon en logo in het rapport; insluiten op de eigen site |
| **Vergelijken** | Tot drie adressen naast elkaar (alleen in het geheugen) |
| **Advertentietekst-check** | Geplakte Funda-tekst op trefwoorden controleren (erfpacht, asbest, VvE, funderingsherstel, …); geen beoordeling van de woning |

De brieven bevatten bewust **geen bedrag** ("€ [bedrag invullen]"); PandWise noemt geen bod of vraagprijs om te hanteren.

## Waardemodel

Indicatieve waarde = **buurt-WOZ per m²** (CBS, gedeeld door het gemiddelde BAG-oppervlak van de buurt) × oppervlak van het object × correcties × **CBS-prijsindex** (marktfactor), met een bandbreedte uit de staat binnen en buiten en een modelonzekerheid. Alle constanten staan in `INDIC` in `index.html`; de berekeningstabel in het dossier toont elke stap.

| Stap | Regel | Status |
|---|---|---|
| Maat | waarde ∝ m² ^ 0,85, begrensd op ±15% | aanname |
| Overige inpandige ruimte | telt voor 25% mee in het aangepaste woonoppervlak | aanname |
| Perceel | kleiner dan typisch: exponent 0,08, max −10%; groter: exponent 0,20, max +20% | aanname uit vergelijking met vraagprijzen |
| Energielabel | t.o.v. label D (A +3,5 … G −6%); geschat label telt half | aanname |
| Fundering | cijfer 8 = +1%, 7 = 0, … 2 = −15% | aanname |
| Bouwjaar | 0,4% per decennium t.o.v. de omgeving, max ±4%; half bij een label | aanname |
| Woningtype | appartement 10% duurder per m² dan eengezins, t.o.v. de buurtmix, max ±8% | aanname |
| Vrijstaand | +12% t.o.v. het buurtgemiddelde (vooral tussenwoningen) | aanname uit vergelijking met vraagprijzen |
| WOZ-terugval | heeft de buurt geen WOZ, dan wijk, anders gemeente; +3% onzekerheid | rekenregel |
| Controlegetal | CBS-gemiddelde prijs per type en gemeente; telt niet mee | controle |
| Betrouwbaarheid (1–5) | consistentie van de invoer (niet gekalibreerd), geen nauwkeurigheidsclaim | |

Alles behalve de rekenregels is een **aanname en niet gekalibreerd aan transactieprijzen**. De afstelling is getoetst op ruim 380 Funda-vraagprijzen (gemiddelde afwijking ongeveer 15%); vraagprijzen zijn geen transactieprijzen. Claim dus geen nauwkeurigheid.

## Databronnen

Alle bronnen zijn publiek en vrij toegankelijk (geen API-sleutel).

| Bron | Wat |
|---|---|
| PDOK Locatieserver | Adres, coördinaten (WGS84 en RD), BAG-ID |
| BAG (Kadaster) | Bouwjaar, oppervlakte, gebruiksdoel, panden en woningen in de omgeving |
| BRK Kadastrale Kaart | Perceeloppervlak, kadastrale aanduiding |
| CBS Wijken en Buurten (via PDOK WFS) | Buurt-, wijk- en gemeentecijfers: WOZ, bevolking, woningtype, onderwijs en opvang, energie |
| CBS prijsindex (86247/86059NED) | Kwartaalindex bestaande koopwoningen per COROP/provincie |
| CBS 85791NED en 83625NED | Gemiddelde verkoopprijs per woningtype en per gemeente (controlegetal; het CBS publiceert alleen gemiddelden, geen medianen) |
| CBS 83648NED | Geregistreerde misdrijven per 1.000 inwoners, gemeenteniveau (per buurt niet meer na 2018) |
| Leefbaarometer (BZK) | Leefbaarheidsscore (9 klassen) en vijf dimensies, meting 2024, via WFS `geo.leefbaarometer.nl/lbm3/ows` (100 m raster, buurt als terugval) |
| AHN4, BRO bodemkaart en grondwater (WDM), RVO Funderingsviewer | Maaiveld, bodem, grondwater, aandachtsgebieden fundering |
| RIVM geluidskaart | Lden alle bronnen, modelwaarde op het adrespunt |
| Klimaateffectatlas (RIVM/PBL), overstroomik.nl, KNMI'23 | Hitte, wateroverlast, droogte, overstroming, scenario's |
| 3D BAG (TU Delft) | Bouwlagen en gebouwhoogte |
| EP-online (RVO) | Geregistreerd energielabel (vraagt een sleutel; zonder sleutel wordt het label uit het bouwjaar geschat) |
| WOZ-waardeloket | Geen open API vanuit de browser: invoer of plakken |

**Terugval:** geeft een live bron niets terug, dan gebruikt PandWise een regionale schatting of laat het veld weg, zichtbaar gemarkeerd (`regioprofiel`, `schatting`, "terugval").

## Scoremodellen

- **Funderingscijfer (2–8):** startwaarde uit het bouwjaar; correcties voor bodemtype, maaiveldhoogte (NAP), RVO-aandachtsgebied en grondwaterstand; herleidbaar in een rekentabel; handmatig aan te passen.
- **Klimaatcijfer (1–10):** gewogen gemiddelde van fundering 30%, overstroming 25%, hitte 20%, wateroverlast 15% en droogte 10%, met een zwakste-schakel-begrenzing, afronding op halven en een bandbreedte die groeit met het aantal schattingen. De weging is een expertinschatting en niet gekalibreerd.
- `MODEL_VERSIE` en `MODEL_DATUM` staan in `index.html` en in elk printrapport.

## Beperkingen en compliance

- **Geen taxatie of waardebepaling** (NRVT/NWWI) en **geen advies** (Wft). De indicatie is een rekenkundige benadering op buurtgemiddelden; geen vervanging voor een taxatierapport en niet geschikt als enige onderbouwing van een bod, financiering of taxatie.
- **Geen funderingsrapport, klimaatadvies of juridisch advies.** De brieven zijn sjablonen; laat ze door een makelaar of notaris controleren.
- **WOZ is een fiscale waarde** met een peildatum ruim een jaar terug. **Funda heeft geen open API;** PandWise leest geen advertenties uit.
- **Leefbaarometer en criminaliteitscijfers** zijn statistische cijfers (criminaliteit alleen per gemeente) en zeggen niets over de situatie in één straat.
- Een aanname die ik niet kon toetsen aan transactieprijzen staat zo gelabeld in de berekeningstabel en in de teksten. Laat disclaimer, FAQ en `llms.txt` juridisch nalopen vóór ze naar klanten gaan.

## Installatie en gebruik

Eén zelfstandig HTML-bestand zonder afhankelijkheden of build-stap.

```bash
git clone https://github.com/jeroen-o/woningdossier.git
cd woningdossier
xdg-open index.html     # macOS: open, Windows: start
```

**GitHub Pages:** Settings → Pages → branch `main`, map `/` (domein `pandwise.nl` via `CNAME`).  
**Insluiten (bijvoorbeeld Google Sites):** `<iframe src="https://pandwise.nl/?embed=1" width="100%" height="900" frameborder="0"></iframe>`. Printen gebeurt via `window.open()` omdat `window.print()` in een iframe wordt geblokkeerd. PandWise gebruikt geen `localStorage` of andere browseropslag.

## Browserextensie

De map [`extension/`](extension/) bevat een Manifest V3-extensie (Chrome, Edge, Brave; Firefox tijdelijk): een knop "Check met PandWise" op Funda-woningpagina's en een rechtermuisknop-optie voor een geselecteerd adres. De gegevens gaan in het deel na `#` van de link (verlaat de browser niet). Zie [`extension/README.md`](extension/README.md); de uitleg en downloadzip staan op https://pandwise.nl/extensie.html.

## SEO en GEO

`robots.txt`, `sitemap.xml`, `llms.txt`, JSON-LD (WebSite, WebApplication, FAQPage), canonical en hreflang, Open Graph/Twitter (`og-image.jpg`, 1200×630, `?v=2` tegen caching) en een zichtbare FAQ die overeenkomt met de JSON-LD. `?embed=1` krijgt `noindex`. Houd FAQ, JSON-LD en `llms.txt` gelijk bij een tekstwijziging.

## Ontwikkeling en onderhoud

**Structuur:** alles in `index.html` (de scoremodules `Fund` en `Klim` zijn zelfstandige IIFE's; `INDIC` bevat de waardeconstanten; `BRONNEN` de bronnenlijst).

**Een wijziging doorvoeren:** werk op een branch, verhoog `MODEL_VERSIE` (en `MODEL_DATUM`) bij elke wijziging in de rekenlogica, controleer de syntaxis (`node --check` op de scriptinhoud) en test in een headless browser (Playwright): een bekend adres (bijvoorbeeld Eschberg 38 Amersfoort), mobiel (390 px, geen horizontale overflow) en de PDF's (`window.open()`-popup; er mogen geen lege pagina's zijn). Maak per versie een PR en een regel in [CHANGELOG.md](CHANGELOG.md).

**Aanname wijzigen:** pas de constante in `INDIC` aan, beschrijf de onderbouwing in het changelog en houd het label "aanname, niet gekalibreerd".

**Maandelijkse bronnencheck:** een geplande taak (de 1e van elke maand) test alle bronnen (ook de Leefbaarometer-WFS, de CBS-criminaliteitstabel, de PDOK-buurtlaag en de extensie), de wettelijke parameters (NHG-grens, overdrachtsbelasting) en concurrenten, en rapporteert alleen.

**Bekende aandachtspunten**
- Klimaateffectatlas-laagnamen (`hitte_stress_2050`, …) volgen de PDOK-service van september 2026; vallen scores terug op `regioprofiel`, controleer de WMS-capabilities.
- Klimaatregioprofielen zijn expertwaarden per postcodegebied.
- CBS-gemeentecijfers kunnen voor kleine gemeenten verouderd of onderdrukt zijn.
- De extensie leest de Funda-pagina als tekst (vraagprijs, `Woonoppervlakte … m²`, `Perceel … m²`); wijzigt Funda de opmaak, dan ontbreken die gegevens (het adres komt altijd uit de link).

## Licentie

MIT — vrij te gebruiken, aan te passen en te verspreiden. Vermeld de oorsprong bij hergebruik.

> Ontwikkeld door [Jeroen Oversteegen](https://github.com/jeroen-o) · Blinqx Verzekering & Hypotheek

**Zon en ligging, energie (2.31.0).** Zonnebaan over de luchtfoto (berekend in de browser), geschatte energiekosten per maand uit CBS-buurtverbruik en CBS-tarieven (85592NED), en het percentage woningen met zonnepanelen (CBS). Schatting, geen offerte.
