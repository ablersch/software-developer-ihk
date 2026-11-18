# Software Developer IHK

Diese Repository beinhaltet die Unterlagen für den Kurs **Software Developer IHK**.

## Material

* [Im Browser](https://ablersch.github.io/software-developer-ihk)
* [Druckversion](https://ablersch.github.io/software-developer-ihk?print-pdf)

Optimiert für Chrome!

## Erstellen und ausführen

* Installiere [Node.js](https://nodejs.org/en/)
* Clone repository
* Starte `npm install` um alle Abhängigkeiten zu installieren (reveal.js kommt als npm-Paket)
* Starte `npm start` um einen lokalen Webserver zu starten und die Präsentation zu öffnen
* Veröffentlicht wird per GitHub Actions (`.github/workflows/pages.yml`) auf GitHub Pages

## Aufbau

* `index.html`: die Präsentation, bindet alle Markdown-Dateien aus `content/` der Reihe nach ein
* `content/`: Folieninhalte als Markdown (die Nummerierung bestimmt die Reihenfolge)
* `images/`, `docs/`: Bilder und Diagramme
* `exercises/`, `examples/`: Übungen und Beispiele
* `css/`, `js/`: eigene Styles, Kopfzeile und Syntax-Themes
* `node_modules/reveal.js`: reveal.js (npm-Abhängigkeit, Version in `package.json`)

## Übungen freischalten

Die Ordner in `exercises/` sind standardmäßig nicht im Repository (siehe `.gitignore`). Zum Freischalten:

1. In der `.gitignore` unter `exercises/*` eine Zeile mit dem Ordnernamen ergänzen, z. B. `!exercises/Uebung_01_Umrechnung/`
2. `git status` prüfen: Es dürfen nur die gewünschten Dateien erscheinen
3. Committen und pushen

## Inhalt

* Kurs Organisation
* Grundlagen DotNet und C#
* Programmaufbau
* Codekonventionen
* Datentypen
* Variablen
* Operatoren
* Kontrollstrukturen
* Arrays
* Strings
* Enumerations
* Methoden
* Hilfestellungen und Tipps für Visual Studio
* Objektorientierung
* Nullable
* Vererbung
* Auflistungen
* Casting
* LINQ
* Fehlerbehandlung
* Dateioperationen
* Paketmanager
* JSON
* Serialisieren und Deserialisieren
* Interfaces und abstrakte Klassen
* WPF
* API's und Webservices
* SQL mit Entity Framework

Mit Übungsaufgaben zu den einzelnen Themen.

## Lizenz

Erstellt von Andreas Blersch. Lizenziert unter [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de), siehe `LICENSE`.
