# abfahrt

**Die nächste Bahn auf einen Blick.**

Echtzeit-Abfahrten für Bus, Bahn und Straßenbahn in Baden-Württemberg – direkt auf dem iPhone oder iPad mit [Scriptable](https://scriptable.app/). Öffne das Widget, finde Haltestellen in deiner Nähe und sieh sofort, wann die nächste Verbindung fährt.

[![Stable Release](https://img.shields.io/badge/Stable-v2.2.1-brightgreen.svg)](https://github.com/ganfer/abfahrt/releases/latest)
[![CI](https://github.com/ganfer/abfahrt/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ganfer/abfahrt/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Plattform-iOS%20%2F%20iPadOS-lightgrey)](https://apps.apple.com/app/scriptable/id1405459188)

[Website](https://ganfer.github.io/abfahrt/) · [Installation](#installation) · [Funktionen](#funktionen) · [Dokumentation](docs/README.md) · [Releases](https://github.com/ganfer/abfahrt/releases) · [Issues](https://github.com/ganfer/abfahrt/issues)

**Entwicklungsversion: v2.2.1** <!-- x-release-please-version -->  
**Stabile Version: v2.2.1**

## Vorschau

<table>
  <tr>
    <td align="center">
      <a href="docs/assets/widget-preview-small.png">
        <img src="https://raw.githubusercontent.com/ganfer/abfahrt/main/docs/assets/widget-preview-small.png?v=20261027" alt="abfahrt Small Widget" width="160">
      </a>
      <br>
      <sub>Widget klein</sub>
    </td>
    <td align="center">
      <a href="docs/assets/widget-preview-large.png">
        <img src="https://raw.githubusercontent.com/ganfer/abfahrt/main/docs/assets/widget-preview-large.png?v=20261027" alt="abfahrt Large Widget" width="160">
      </a>
      <br>
      <sub>Widget groß</sub>
    </td>
    <td align="center">
      <a href="docs/assets/fullscreen-preview-platform.png">
        <img src="https://raw.githubusercontent.com/ganfer/abfahrt/main/docs/assets/fullscreen-preview-platform.png?v=20261027" alt="abfahrt Vollbildansicht nach Gleis sortiert" width="160">
      </a>
      <br>
      <sub>Fullscreen · nach Gleis sortiert</sub>
    </td>
    <td align="center">
      <a href="docs/assets/trip-normal-preview.png">
        <img src="https://raw.githubusercontent.com/ganfer/abfahrt/main/docs/assets/trip-normal-preview.png?v=20261027" alt="abfahrt Fahrtverlauf mit folgenden Haltestellen, Uhrzeiten und Restminuten" width="160">
      </a>
      <br>
      <sub>Fahrtverlauf</sub>
    </td>
  </tr>
</table>

> Die Vorschauen verwenden feste Demodaten. Sie werden automatisch erzeugt und benötigen weder einen TRIAS-Key noch einen echten Standort. Ein Klick auf ein Bild öffnet die jeweilige Vorschau in voller Größe.

## Funktionen

| Funktion | Beschreibung |
| --- | --- |
| Echtzeit-Abfahrten | Linie, Richtung, Gleis, Restzeit, Verspätungen und Ausfälle über MobiData BW. |
| Standort | Haltestellen in der Nähe finden; passende angepinnte Haltestelle automatisch auswählen. |
| Widgets | Small, Medium, Large und Extra Large mit individuell konfigurierbarem Layout. |
| Vollbild | Abfahrten nach Zeit, Gleis, Richtung oder Linie sortieren und gruppieren. |
| Fahrtverlauf | Nachfolgende Haltestellen, Ankunftszeiten und Restminuten anzeigen; eine Fahrt fixieren und später fortsetzen. |
| Favoriten und Filter | Eigene Haltestellennamen, Rollen, mehrere Steige sowie Linien- und Richtungsfilter. |
| Offline-Fahrplan | Lokale GTFS-Sollfahrplandaten als Fallback für relevante Haltestellen. |
| Wartung | Stable-/Pre-release-Updates, Diagnose, Backup, Recovery und Deinstallation. |

## Installation

### Voraussetzungen

- iPhone oder iPad mit [Scriptable aus dem App Store](https://apps.apple.com/app/scriptable/id1405459188).
- Persönlicher TRIAS-Requester-Key von MobiData BW. [So beantragst du den Zugang](docs/TRIAS.md#zugang-beantragen).
- Internetverbindung für Installation und Live-Abfahrten; Standortfreigabe für die Umgebungssuche.

### Schnellinstallation

1. Öffne Scriptable, wechsle bei Bedarf zu **All Scripts** und tippe auf **+** unten mittig (Scriptable 1.8; bei älteren Versionen oben rechts).
2. Füge den folgenden Einzeiler vollständig in das neue Skript ein.

```js
await eval(await new Request("https://raw.githubusercontent.com/ganfer/abfahrt/main/abfahrt-install.js").loadString())
```

3. Tippe unten rechts im Editor auf **▶︎ (Run)**. Der Bootstrap-Installer installiert das aktuelle Stable Release.
4. Öffne anschließend `abfahrt` und hinterlege deinen TRIAS-Requester-Key. Das temporäre Installationsskript entfernt sich nach erfolgreicher Installation automatisch.

<table>
  <tr>
    <td align="center"><a href="docs/assets/install/scriptable-01-new-script.svg"><img src="docs/assets/install/scriptable-01-new-script.svg" alt="All Scripts: Plus unten mittig" width="160"></a><br><sub>1. Neues Skript</sub></td>
    <td align="center"><a href="docs/assets/install/scriptable-02-paste.svg"><img src="docs/assets/install/scriptable-02-paste.svg" alt="Scriptable-Editor: Installationscode einfügen" width="160"></a><br><sub>2. Code einfügen</sub></td>
  </tr>
  <tr>
    <td align="center"><a href="docs/assets/install/scriptable-03-run.svg"><img src="docs/assets/install/scriptable-03-run.svg" alt="Scriptable-Editor: Run unten rechts" width="160"></a><br><sub>3. Ausführen</sub></td>
    <td align="center"><a href="docs/assets/install/scriptable-04-finished.svg"><img src="docs/assets/install/scriptable-04-finished.svg" alt="Installierte Skripte abfahrt und abfahrt-config" width="160"></a><br><sub>4. Fertig</sub></td>
  </tr>
</table>

<sub>Nachgezeichnete Illustrationen anhand echter Aufnahmen von Scriptable 1.8 im Dunkelmodus. Die Oberfläche kann je nach Version und Gerät abweichen.</sub>

### Widget hinzufügen

Halte den Home Screen gedrückt, füge ein **Scriptable-Widget** hinzu und wähle `abfahrt` als Skript. Das Parameterfeld bleibt leer. Wähle die gewünschte Widget-Größe.

## Nutzung

Das **Home-Screen-Widget** zeigt die zuletzt aktive Haltestelle. Beim Öffnen im Vordergrund sucht abfahrt nach Haltestellen in der Nähe und wählt eine passende angepinnte Haltestelle automatisch aus oder zeigt die Haltestellenauswahl. Schlägt die Suche fehl, kann eine konfigurierte Ersatzhaltestelle verwendet werden.

- Tippe im Vollbild auf eine Abfahrt, um ihren [Fahrtverlauf](docs/FAHRTVERLAUF.md) anzuzeigen.
- Fixiere bei Bedarf eine Fahrt, um sie unterwegs wieder zu öffnen.
- Über **Haltestelle wechseln** kannst du eine andere Haltestelle aufrufen.
- Öffne `abfahrt-config`, um Layout, Standortverhalten, Favoriten und Filter anzupassen.

Alle Optionen, Standardwerte und Einstellungen stehen im [Benutzerhandbuch](docs/USAGE.md).

## Updates

Öffne **abfahrt-config → Updates**.

| Kanal | Beschreibung |
| --- | --- |
| **Stable** (Standard) | Zuletzt veröffentlichtes GitHub Release; Dateien werden anhand eines SHA-256-Manifests geprüft. |
| **Pre-release** | Neueste veröffentlichte Beta, RC oder Stable-Version nach SemVer; kann instabil sein. |

[Alle Releases und kategorisierten Release Notes ansehen](https://github.com/ganfer/abfahrt/releases).

### Manueller Download

Ab v2.1.0 enthalten die [GitHub Releases](https://github.com/ganfer/abfahrt/releases) zusätzlich direkt herunterladbare Dateien unter **Assets**:

| Datei | Inhalt |
| --- | --- |
| `abfahrt.js` | Widget und Vollbildansicht |
| `abfahrt-config.js` | Konfiguration und Update-Verwaltung |
| `abfahrt-install.js` | Bootstrap-Installer |
| `release-manifest.json` | Version und SHA-256-Prüfsummen der beiden verwalteten Skripte |
| `abfahrt-vX.Y.Z.zip` | Vollständiges Paket inklusive Installer, Manifest und MIT-Lizenz |
| `SHA256SUMS.txt` | SHA-256-Prüfsummen aller veröffentlichten Nutzdateien einschließlich ZIP und Lizenz |
| `LICENSE` | MIT-Lizenz |

Für die reguläre Installation bleibt der Einzeiler unter [Schnellinstallation](#schnellinstallation) der empfohlene Weg.

## Datenschutz

- Standortabfragen erfolgen bei der interaktiven Nutzung, nicht dauerhaft durch das Widget im Hintergrund.
- Für die Umgebungssuche werden Standortdaten an die TRIAS-Schnittstelle übermittelt.
- Der Requester-Key wird im iOS-Keychain gespeichert und nicht im Widget-Parameter hinterlegt.
- Offline-Fahrplandaten für relevante Haltestellen werden lokal gespeichert.

Mehr dazu im [Benutzerhandbuch](docs/USAGE.md#datenschutz-und-akku) und in der [Architekturdokumentation](docs/ARCHITECTURE.md).

## Dokumentation

| Für Anwender | Für Entwickler |
| --- | --- |
| [Benutzerhandbuch](docs/USAGE.md) | [Architektur](docs/ARCHITECTURE.md) |
| [TRIAS-Zugang beantragen](docs/TRIAS.md) | [Module und Komponenten](docs/MODULES.md) |
| [Fahrtverlauf und fixierte Fahrten](docs/FAHRTVERLAUF.md) | [GTFS-Kompatibilität](docs/GTFS-COMPAT-2026.md) |
| [Offline-Fahrplan](docs/GTFS.md) | [Screenshot-Renderer](docs/SCREENSHOTS.md) |

[Gesamte Dokumentation](docs/README.md)

## Support und Mitwirken

Bei Problemen öffne zunächst **abfahrt-config → Entwickleroptionen → Diagnose**. Dort findest du einen datenschutzfreundlichen Statusbericht. Weitere Hinweise stehen in der [Fehlerbehebung](docs/USAGE.md#fehlerbehebung).

Fehler, Ideen und Verbesserungen sind willkommen. Hinweise für Beiträge stehen unter [Mitwirken](docs/CONTRIBUTING.md):

- [Fehler melden](https://github.com/ganfer/abfahrt/issues/new) – mit Scriptable-/iOS-Version, abfahrt-Version, Schritten zur Reproduktion und ggf. Diagnose.
- [Bestehende Issues](https://github.com/ganfer/abfahrt/issues) durchsuchen.
- Änderungen als [Pull Request](https://github.com/ganfer/abfahrt/pulls) vorschlagen.

Bitte veröffentliche keine TRIAS-Keys, privaten Haltestellen oder Standortdaten in Issues und Screenshots.

## Entwicklung

Das Projekt besteht aus zwei installierten JavaScript-Dateien und einem Bootstrap-Installer:

| Datei | Aufgabe |
| --- | --- |
| [`abfahrt.js`](abfahrt.js) | Widget, Standortsuche, Vollbild und Fahrtverlauf |
| [`abfahrt-config.js`](abfahrt-config.js) | Einstellungen, Updates, Backup und Recovery |
| [`abfahrt-install.js`](abfahrt-install.js) | Stable-Installation |

Für lokale Regressionstests wird Node.js 22 verwendet:

```sh
git clone https://github.com/ganfer/abfahrt.git
cd abfahrt
node --test test/*.test.js
```

GitHub Actions prüft Syntax, Versionierung und Regressionen. Vier reproduzierbare Produktvorschauen werden mit Demodaten erzeugt; echte iOS-Laufzeittests sind weiterhin erforderlich.

Release Please sammelt Conventional Commits in einem Release-PR und aktualisiert Version und Changelog. Pre-releases entstehen automatisch nach Vorbereitung einer neuen Version und weiteren Codeänderungen auf main. Stable wird weiterhin bewusst manuell über den Release-Workflow freigegeben. [Release-Ablauf](docs/RELEASING.md).

## Datenquellen

Live-Daten: [MobiData BW / NVBW – TRIAS](https://mobidata-bw.de/dataset/trias). Offline-Sollfahrpläne: [landesweites GTFS-Datenangebot](docs/GTFS.md). Datenverfügbarkeit und Aktualität hängen von den jeweiligen Datenquellen ab.

abfahrt ist ein unabhängiges Open-Source-Projekt und kein offizielles Angebot von MobiData BW, NVBW, Scriptable oder einem Verkehrsverbund.

## Lizenz

[MIT](LICENSE) – der Quellcode steht unter der MIT-Lizenz. Für die eingebundenen Verkehrs- und Fahrplandaten gelten die jeweiligen Nutzungsbedingungen der Datenanbieter.
