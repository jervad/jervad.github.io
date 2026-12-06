# jervad.dk
> Familien Jervads hjemmeside  
> kan ses på [jervad.dk](https://jervad.dk)

[![Skærmbillede af forsiden](billeder/readme-skaermbillede.png)](https://jervad.dk)

## Om siden

Karsten og Inge Jervads hjemmeside, med haven, Inges samling af julekrybber, billeder fra sommerhuset i Virksund og (snart) gospel. Siden er på dansk og er lavet i ren HTML, CSS og JavaScript, uden framework, cookies, sporing eller eksterne skrifttyper. Den ligger på GitHub Pages.

## Sider

| Fil | Side |
|---|---|
| `index.html` | Forsiden, med årstidens tegning, en hilsen fra Karsten og Inge og et afsnit om hver af de andre sider |
| `om.html` | Om os, med et billede af hver af dem |
| `kontakt.html` | Kontaktformular |
| `haven.html` | Billeder fra haven |
| `julekrybber.html` | Inges samling af julekrybber: hendes historie og billeder ordnet efter verdensdel |
| `virksund.html` | Billeder fra Virksund, juni 2008 |
| `gospel.html` | Gospel (kommer snart) |
| `404.html` | Vises, når en side ikke findes |

## Vedligeholdelse

### Årstider

`season.js` vælger forsidens tema ud fra datoen:

* forår: marts–maj
* sommer: juni–august
* efterår: september–november
* jul: 1.–26. december
* vinter: 27. december–februar

Et tema kan ses på forhånd ved at tilføje `?season=spring` (eller `summer`, `autumn`, `winter`, `christmas`) til adressen. `season.js` sætter også årstallet i bunden af siderne og styrer menuknappen (☰) på mobil.

### Billeder

* Billeder til siden gøres 1600 px brede og gemmes igen **uden GPS og andre metadata**, for iPhone-billeder indeholder, hvor de er taget. Originalerne gemmes uden for denne mappe og kommer aldrig med i repoet.
* Filnavne skrives med små bogstaver, fx `img_7590.jpg`, og billederne ligger i `billeder/<side>/`.
* Et billede tilføjes til et galleri ved at kopiere en `<button>`-linje og rette filnavn, størrelse og alt-tekst. Alle billeder skal have en dansk alt-tekst, der beskriver, hvad man ser.
* På julekrybbesiden står hvert billede i en `<figure>` under den rigtige verdensdel. Billedteksten starter med stedet med fed skrift, fx `<b>Peru.</b>`. Billederne vises i rækker fra venstre mod højre i samme rækkefølge som i HTML-filen.
* `viewer.js` er den fælles billedviser på billedsiderne: klik for at åbne, zoom og stryg mellem billederne.

### Kontaktformularen

* Formularen sender via [Formspree](https://formspree.io).
* Det skjulte felt `_gotcha` fanger spam og skal blive skjult med `style="display:none"`. Hvis det i stedet flyttes ud af skærmen, kan browserens autoudfyldning udfylde det, og så havner rigtige beskeder i spam.
* reCAPTCHA skal være slået fra hos Formspree, fordi formularen sender i baggrunden.
* Send ikke testbeskeder uden grund: de lander i en rigtig indbakke.

### Domæne og udgivelse

* Alt, der skubbes til `main`, udgives automatisk på [jervad.dk](https://jervad.dk).
* Domænet står i filen `CNAME`. Ret det her og ikke i repoets Pages-indstillinger, for indstillingerne laver selv commits.
* `.nojekyll` sørger for, at filerne vises, som de er.

### Deling på Facebook, Messenger, iMessage m.fl.

* Hver side har `og:`-tags i toppen, som bestemmer billede, titel og tekst, når et link deles.
* Delingsbillederne ligger i `billeder/deling/` og er 1200 × 630 px. Forsidens billede er et skærmbillede af sommertegningen; Kontakt bruger det samme.
* Facebook og Messenger husker et link i et stykke tid. Efter en ændring: indsæt adressen i [Sharing Debugger](https://developers.facebook.com/tools/debug/) og tryk "Scrape Again".
