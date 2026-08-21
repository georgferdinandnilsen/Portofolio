# Portfolio — Georg Ferdinand Nilsen

Statisk nettside. Ingen byggesteg, ingen rammeverk — bare HTML, CSS og litt JavaScript.
Dobbeltklikk `index.html` for å se den lokalt.

```
portfolio/
├── index.html          forsiden (liste + rutenett)
├── about.html          om meg
├── bue.html …          én fil per prosjekt (bue, skive, grind, fold, kant)
├── content/site.js  ←  ALT INNHOLD LIGGER HER
├── css/style.css       design
├── js/site.js          bygger sidene fra innholdsfila
└── img/<prosjekt>/     bildene
```

## Bytte tekst

All tekst — navn, e-post, om-teksten, prosjektene — ligger i **`content/site.js`**.
Åpne fila i en teksteditor (f.eks. VS Code eller TextEdit i ren tekst-modus),
skriv mellom anførselstegnene, lagre, oppdater nettleseren.

To ting å passe på:
- behold anførselstegnene og kommaene slik de står
- teksten er omgitt av doble anførselstegn, så apostrof (`'`) går fint —
  men skal du ha et **dobbelt** anførselstegn inni teksten, skriv `\"` eller bruk «» / ”…”

## Bytte bilder

1. Legg det nye bildet i mappa til prosjektet, f.eks. `img/bue/`
2. Skriv filnavnet inn i `src` i `content/site.js`

Bildene er hentet fra `../Nilsen_Georg Ferdinand/` og skalert ned med `sips`.
Anbefalt: 1600–2000 px bredde, JPEG, under ~400 kB per bilde:

```bash
sips -Z 1800 -s format jpeg -s formatOptions 72 original.png --out img/tilt/06-nytt.jpg
```

Filnavnene er frie — det eneste som betyr noe er hva du skriver i `content/site.js`.
Ett unntak: **`00-cover.jpg`** er bildet som brukes som bakgrunn bak tittelen i lista
på forsiden, og som miniatyr i rutenettet. Der vises bare en vannrett stripe av bildet,
så bruk et **tett** utsnitt der objektet fyller bildet. Beskjær sentrert med `sips`:

```bash
sips -c 1200 1800 original.png --out beskjaert.png     # høyde, så bredde
```

Stående og kvadratiske bilder blir veldig store i full bredde. Legg til
`size: "medium"` (eller `size: "small"`) i bildeblokka for å vise dem mindre.

## Prosessbilder (rullende bånd nederst på hver prosjektside)

Hver prosjektside har et rullende bildebånd helt nederst, ment for skisser,
verkstedbilder, tester osv. Til du legger inn bilder viser det tomme,
varmhvite felt.

Fjern kommentaren i `process`-lista i det prosjektet det gjelder, i
`content/site.js`, og fyll inn bildene:

```js
process: [
  { src: "img/tilt/proc-01.jpg", alt: "Fra verkstedet" },
  { src: "img/tilt/proc-02.jpg", alt: "Tidlig skisse" },
  // så mange du vil
]
```

Bildene trenger ikke være store — de vises som små, liggende miniatyrer som
forstørres når du hovrer, og åpnes i fullskjerm når du klikker. 800–1200 px
bredde er nok.

## Nytt prosjekt

1. Kopier en hel `{ … }`-blokk i `projects`-lista i `content/site.js`, og gi den ny `slug`
2. Kopier `bue.html` til `<slug>.html` og bytt `data-project="bue"` til den nye sluggen
3. Lag mappa `img/<slug>/` og legg bildene der

Vil du skjule et prosjekt uten å slette det: sett `hidden: true` i blokka.

## Prosjektsidene bygges av `blocks`

```js
{ type: "image", src: "…", alt: "…", caption: "…" }      // ett bilde
{ type: "image", size: "medium", src: "…" }              // mindre bilde
{ type: "duo", images: [ {…}, {…} ] }                    // to ved siden av hverandre
{ type: "text", heading: "Utfordringen", body: "…" }     // tekstbolk
```

Rekkefølgen i lista er rekkefølgen på siden.

## Farger og typografi

Øverst i `css/style.css` ligger alle fargene og skriftstørrelsene som variabler:

```css
--bg:   #F2F0EC;   /* bakgrunn */
--ink:  #17160F;   /* tekst */
--line: #DCD8CF;   /* streker */

--row-scrim: 22%;  /* hvitt slør over bildet bak tittelen i lista */
```

`--row-scrim` styrer hvor mye bildet dempes bak teksten på forsiden. Har du mørke
foto og teksten blir vanskelig å lese: øk til 40–50 %. Har du helt lyse foto: sett den ned.

Skriften er **Inter Tight** fra Google Fonts (byttes i `<link>`-taggen i HTML-filene).

## Legge den ut på nett

Alt er statiske filer, så det meste virker:

- **Netlify Drop** — dra `portfolio`-mappa inn på [app.netlify.com/drop](https://app.netlify.com/drop). Enklest.
- **GitHub Pages** — legg mappa i et repo, slå på Pages under Settings.
- **Eget domene** — begge tjenestene over lar deg koble på et domene du kjøper selv.

## Ting du bør se over før du publiserer

- [ ] **All prosjekttekst** — jeg har skrevet den ut fra bildene, ikke fra kilder. Sjekk fakta.
- [ ] Årstall og «Context»-linja i hvert prosjekt (Glamox / Vestre / Ruter er gjettet fra mappenavn)
- [ ] E-post og lenker (Instagram, LinkedIn, CV) i `content/site.js`
- [ ] Portrettet og verkstedbildet på om-siden — begge er fortsatt plassholdere
- [ ] Utdanning/verktøy-listene på om-siden
- [ ] «Open for internships from 2026» på forsiden
