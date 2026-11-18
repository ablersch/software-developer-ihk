# Software Developer IHK

Diese Repository beinhaltet die Unterlagen für den Kurs **Software Developer IHK** (C# Grundlagen, Grundlagen Teil 2 und Aufbau) als eine reveal.js-Präsentation.

## Material

* [Im Browser](https://ablersch.github.io/software-developer-ihk)
* [Druckversion](https://ablersch.github.io/software-developer-ihk?print-pdf)

Optimiert für Chrome!

## Erstellen und ausführen

* Installiere [Node.js](https://nodejs.org/en/)
* Clone repository
* Starte `npm install` um alle Abhängigkeiten zu installieren
* Starte `npm run build` um die Präsentation im `dist` Ordner zu erstellen
* Starte `npm start` während der Inhaltserstellung um einen lokalen Entwicklungsserver zu starten

## Aufbau

* `index.html`: die Präsentation, bindet alle Markdown-Dateien aus `content/` der Reihe nach ein
* `content/`: Folieninhalte als Markdown (die Nummerierung bestimmt die Reihenfolge)
* `images/`, `docs/`: Bilder und Diagramme
* `exercises/`, `examples/`, `project_work/`: Übungen, Beispiele und Projektarbeit
* `dist/`, `plugin/`, `css/`, `js/`: reveal.js
* `Stundenplan_SoftwareDeveloper.pdf`: Stundenplan, verlinkt in der Präsentation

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
* Prozesse

Mit Übungsaufgaben zu den einzelnen Themen.
