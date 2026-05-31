# 🏎 GARAGE — Bilsamlingsapp

En webbapplikation byggd i **React + TypeScript** med **Vite**. Du kan bläddra i en
bilsamling, filtrera på drivlina, lägga till bilar med egen bild, trimma och ta bort dem.

API:t är en egen **Node.js-server (Express + multer)** som ger fullt REST-stöd och
filuppladdning.

## Kom igång

```bash
npm install
npm start          # startar både servern (port 4000) och Vite (port 5173)
```

Eller var för sig:

```bash
npm run server     # Node-servern
npm run dev         # Vite-utvecklingsserver
```

## Teknik

- React 18 + TypeScript
- Vite
- React Router (routing)
- Axios (datahämtning)
- Sass/SCSS (styling)
- Express + multer (egen server + filuppladdning)

## Struktur

```
src/
├── api/          # Axios-anrop (carApi.ts)
├── components/   # CarCard, Navbar, StatusMessage
├── pages/        # Home, CarDetail, AddCar, About (routes)
├── types/        # TypeScript-typer
└── styles/       # SCSS: abstracts / base / components / pages
server/           # Express + multer
```

## Hur kraven uppfylls

### Krav för G
| Krav | Var |
|------|-----|
| Vite + React | hela projektet |
| TypeScript överallt | `.tsx` / `.ts` |
| Minst 3 routes | `App.tsx` — `/`, `/cars/:id`, `/add`, `/about` |
| Komponent som inte är route | `CarCard`, `Navbar`, `StatusMessage` |
| Listrendering | `Home.tsx` (`visibleCars.map`) |
| Villkorlig rendering | bild vs placeholder, tomt-tillstånd |
| Handler | `onClick` (filter, trimma, ta bort), `onChange` (formulär) |
| GET | `getCars` |
| GET by ID | `getCarById` |
| POST | `createCar` |
| PUT | `updateCar` (trimma PI) |
| DELETE | `deleteCar` |
| SCSS + mixin | `abstracts/_mixins.scss` |
| Nästad styling | t.ex. `_card.scss` |
| Tydlig SCSS-struktur | abstracts/base/components/pages |
| Partial | alla `_*.scss`-filer |
| Bilduppladdning + visning | `AddCar.tsx` + multer |
| Prop | `CarCard` tar emot `car` + `index` |
| Modern design | mörkt tema, gradienter, animationer |

### Krav för VG
| Krav | Var |
|------|-----|
| Annat än fetch | **Axios** i `carApi.ts` |
| Minst 3 mixins | `flex`, `respond`, `card-surface`, `button-reset` |
| @extend | `%section-title` i `_placeholders.scss` |
| @each / @for | `@each` (drivlina-badges), `@for` (stagger-animation) |
| scss:map | `$colors` + `$drivetrain-colors` med `map.get` |
