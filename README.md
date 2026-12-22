# LPIC-1-Prüfungstrainer

Webbasierte Lernplattform zur Vorbereitung auf die Linux-Zertifizierung LPIC-1.
Eigenständiges Lernprojekt während meiner Umschulung zum Fachinformatiker für Anwendungsentwicklung.

## Funktionen

- **Lernmodus** mit Single Choice, Multiple Choice und Texteingabe, inklusive Erklärung zu jeder Frage
- **Prüfungssimulation** mit zufälliger Reihenfolge, Fehlergrenze und Auswertung
- **Fragenkatalog** mit Suche

Die 30 Fragen wurden für dieses Projekt neu formuliert. Es sind keine Fragen aus Originalprüfungen enthalten.
Das Projekt steht in keiner Verbindung zum Linux Professional Institute (LPI).

## Technik

- Angular 20 mit Standalone Components, Routing und Dependency Injection
- TypeScript, HTML, CSS
- Tests mit Jasmine und Karma

## Starten

```bash
npm install
npm start
```

Danach im Browser `http://localhost:4200` öffnen.

```bash
npm run build   # Produktions-Build
npm test        # Unit-Tests
```

## Aufbau

```
src/app/
  home/      Startseite
  learn/     Lernmodus
  exam/      Prüfungssimulation
  catalog/   Fragenkatalog mit Suche
  shared/    Datenservice, Modelle, Fragen und Kopfzeile
```
