# React & Material UI (MUI) – Social Media Dashboard

Eine moderne, responsive Social-Media-Oberfläche (inklusive **Dark/Light Mode**), entwickelt mit **React** und **Material UI (MUI)**.

## Features
* **Light & Dark Mode:** Dynamischer Farbwechsel über einen Switch in der Seitenleiste mithilfe von MUI `ThemeProvider` und React `useState`.
* **Responsive 3-Spalten-Layout:**
  * **NavBar:** Sticky Header mit Suchleiste, Benachrichtigungs-Badges und interaktivem Benutzer-Menü.
  * **SideBare:** Feste linke Navigationsleiste mit Icons und Theme-Toggle (auf kleinen Bildschirmen automatisch ausgeblendet).
  * **Feed:** Karten-Layout (Cards) für Beiträge/Rezepte mit „Gefällt mir“-Herz-Button, Teilen-Icon und **aufklappbarem Detailbereich** (`Collapse`).
  * **RightSide:** Anzeige von Online-Freunden (`AvatarGroup`), einer Bildergalerie (`ImageList`) und den neuesten Nachrichten.
* **Strukturierte Trennung:** Saubere Aufteilung in wiederverwendbare Komponenten (`components/`) und lokale Beispieldaten (`data/`).

## Projektstruktur
```text
src/
├── components/
│   ├── Add.jsx         # Floating-Action-Button / Beitrag erstellen
│   ├── Feed.jsx        # Hauptbereich mit aufklappbaren Cards
│   ├── NavBar.jsx      # Obere Navigationsleiste mit Suchfeld & Menü
│   ├── RightSide.jsx   # Online-Freunde, Galerie & Nachrichten
│   └── SideBare.jsx    # Linkes Menü mit Dark-Mode-Schalter
├── data/
│   ├── AvatarData.jsx  # Beispieldaten für Online-Freunde
│   ├── Essen.jsx       # Daten für den Feed
│   ├── ImagesGalary.jsx# Bilder für die Galerie
│   └── Messages.jsx    # Daten für die Nachrichtenliste
├── App.js              # Hauptkomponente mit Theme-Steuerung
├── index.js            # Einstiegspunkt
└── theme.jsx           # Benutzerdefiniertes MUI-Theme
## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

