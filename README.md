# Garage

En webbapplikation byggd i React + TypeScript med Vite. Du kan bläddra i en
bilsamling, filtrera på drivlina, lägga till bilar med egen bild, trimma och ta bort dem.

API:t är en egen Node.js-server som ger fullt REST-stöd och filuppladdning.

## Kom igång

npm run server # Node-servern
npm run dev # Vite-utvecklingsserver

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
