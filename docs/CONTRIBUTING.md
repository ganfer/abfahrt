# Mitwirken

abfahrt ist ein unabhängiges Open-Source-Projekt. Fehlerberichte, Ideen, Verbesserungen der Dokumentation und Codebeiträge sind willkommen.

## Fehler melden und Funktionen vorschlagen

- Suche zuerst in den [GitHub Issues](https://github.com/ganfer/abfahrt/issues).
- Beschreibe bei einem Fehler das erwartete und tatsächliche Verhalten sowie die Schritte zur Reproduktion.
- Nenne die abfahrt-, Scriptable- und iOS-Version. Der Diagnosebericht in abfahrt-config kann bei der Fehlersuche helfen.
- Beschreibe bei einem Funktionsvorschlag den konkreten Anwendungsfall.

Veröffentliche keine persönlichen TRIAS-Keys, StopRefs privater Haltestellen, Standortdaten oder unbereinigten Screenshots.

## Code beitragen

Forke das [Repository](https://github.com/ganfer/abfahrt), erstelle einen Branch und öffne einen Pull Request gegen main. Halte Änderungen möglichst fokussiert. Die [Modulübersicht](MODULES.md) und [Architektur](ARCHITECTURE.md) helfen beim Einstieg.

Die lokalen Regressionstests benötigen Node.js 22:

```sh
git clone https://github.com/ganfer/abfahrt.git
cd abfahrt
node --test test/*.test.js
```

Runtime-Änderungen zusätzlich auf einem echten iOS-Gerät testen, soweit möglich. Die automatisierten Vorschauen ersetzen keinen Scriptable-Laufzeittest.

## Dokumentation und Website

Die Markdown-Dokumente liegen im Repository unter docs/. Änderungen dort werden automatisch in die Website übernommen. Die Website selbst liegt unter site/; lokale Befehle:

```sh
cd site
npm install
npm test
npm run dev
```

## Versionierung

Verwende aussagekräftige Conventional Commits, z. B. fix:, feat:, docs: oder ci:. Release Please bereitet die Versionsnummer und das Changelog vor. In normalen Beiträgen keine APP_VERSION-Konstanten manuell erhöhen. Siehe [Release-Ablauf](RELEASING.md).

Beiträge zum Quellcode stehen unter der [MIT-Lizenz](https://github.com/ganfer/abfahrt/blob/main/LICENSE).
