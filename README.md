# Game Library

Game Library är en webbapplikation byggd med Vanilla JavaScript, HTML, CSS, Node.js och json-server.

Applikationen låter användaren hantera ett bibliotek med spel.

## Funktioner

- Visa alla spel
- Visa information om ett specifikt spel
- Lägga till nya spel
- Redigera spel
- Ta bort spel
- Markera spel som favoriter
- Visa favoritspel
- Visa spel grupperade efter genre

## Teknik

Projektet använder:

- HTML5
- CSS
- Vanilla JavaScript
- ES6-moduler
- ES6-klasser
- Node.js
- Express
- json-server

## Projektstruktur

- `public/` innehåller frontend
- `public/js/api.js` hanterar kommunikationen med API:t
- `public/js/menu.js` hanterar navigationen
- `public/js/gameModel.js` innehåller ES6-klassen Game
- `server/server.js` innehåller Node-webbservern
- `data/db.json` används som databas av json-server

## Datamodell

Spelen finns under fältet `games` i [data/db.json](data/db.json). Varje spel
har ett ID, en titel, en genre, en plattform, ett betyg och en favoritstatus.
Betyget är ett tal mellan 1 och 10 och favoritstatusen är `true` eller `false`.

## Skript

- `npm start` startar Express-servern på port 3000
- `npm run database` startar json-server på port 3001
- `npm run dev` startar servern med nodemon så att den startar om vid ändringar

Kommentarer finns i HTML-, CSS-, JavaScript- och serverfilerna. JSON-filerna
har inga kommentarer eftersom JSON-formatet inte stödjer kommentarer.

## Starta projektet

Installera först projektets dependencies:

```bash
npm install