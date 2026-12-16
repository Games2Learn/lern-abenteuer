# Lern-Abenteuer

Ein statisches Lernspiel mit 55 Vokabelkarten und 631 Entspannungsfragen. Der Spielstand bleibt lokal im jeweiligen Browser. Keine Anmeldung oder externen Dienste.

## Starten
Öffne index.html oder veröffentliche das Repository über Settings → Pages → Deploy from a branch → main → / (root) → Save.

## Aufbau
- `index.html`: Oberfläche und Paketregistrierung
- `style.css`: Gestaltung
- `app.js`: Spielregeln und Sammelalbum
- `data/registry.js`: Initialisierung der Paketliste
- `data/*.js`: einzelne Lern- und Entspannungspakete; jedes Paket registriert sich in `window.QUIZ_PACKS`. Neue Paketdateien in `index.html` vor `app.js` einbinden.

Lernpakete tragen `type: "vocabulary"` oder `type: "learning"`, `subject`, `title` und `items`. Lernkarten enthalten eindeutige IDs, `prompt`, `answers`, optional `reversePrompt`, `reverseAnswers` und `image`. Bonuspakete enthalten `id`, `title`, `items`; jede Bonusfrage hat `id`, `question`, `answer` und `choices` (inklusive der richtigen Antwort). IDs dauerhaft stabil halten.

## Inhalt und Grenzen
Englisch: Unit 2, uncle bis water, 55 Einträge. Die Sammelbilder sind SVG-Piktogramme mit Emojis, keine individuellen KI-Illustrationen. S-Bahn (186), U-Bahn (210), Fußball (101), Hauptstädte (134). Bahnfragen orientieren sich am HVV-Netzplan vom Juni 2026; nicht jede Bonusfrage wurde einzeln verifiziert. Kein geräteübergreifender Spielstand.
