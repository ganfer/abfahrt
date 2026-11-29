# Benutzerhandbuch

Zurück zur [Projektübersicht](../README.md) · [Schnellinstallation](../README.md#installation)

Dieses Handbuch beschreibt die Nutzung, Konfiguration, Standardwerte, Datenschutz und Fehlerbehebung von **abfahrt**.

## So funktioniert die Nutzung

Das Widget zeigt die Abfahrten der aktuell gespeicherten Haltestelle. Wenn noch nie eine Haltestelle gewählt wurde, verwendet abfahrt **Bertoldsbrunnen in Freiburg** als initialen Standard.

Beim Antippen des Widgets öffnet sich abfahrt in Scriptable:

```text
Home-Screen-Widget
  → GPS-Standort (mit Zeitlimit)
  → Suche nach Haltestellen in der Nähe (mit Zeitlimit)
  → bei Fehler direkt zur konfigurierten Ersatzhaltestelle, sofern verfügbar
  → automatische Auswahl einer passenden angepinnten Haltestelle oder Auswahlmenü
  → gewählte Haltestelle wird gespeichert
  → Vollbildansicht mit Abfahrten
  → optionale Widget-Aktualisierung nach Schließen der Vollbildansicht
```

Wenn GPS nicht verfügbar ist oder keine Haltestelle gefunden wird, kann abfahrt – je nach Einstellung – auf die letzte Haltestelle, **🏠 Home** oder die angepinnten Haltestellen ausweichen.

## Konfiguration

Starte **`abfahrt-config`** in Scriptable. Änderungen werden beim Verlassen eines Untermenüs automatisch gespeichert.

### Widget

Die Widget-Konfiguration ist in **Allgemein, Small, Medium, Large und Extra Large** aufgeteilt.

Für jede Widget-Größe kannst du unter anderem einstellen:

- Anzahl der Abfahrten
- sichtbare Spalten
- relative Spaltenbreiten
- Zeilen- und Spaltenabstände
- Schriftgrößen
- Badge-Höhe
- Spaltenüberschriften

Unter **Allgemein** liegen größenübergreifende Einstellungen, zum Beispiel die Widget-Aktualisierung nach dem Schließen der Vollbildansicht und die Anwendung haltestellenspezifischer Filter.

### Vollbild

Für die Vollbildansicht kannst du unter anderem konfigurieren:

- Anzahl der Abfahrten
- sichtbare Spalten
- relative Spaltenbreiten
- Schriftgröße
- mehrzeilige Zielanzeige
- Anwendung von Haltestellenfiltern
- Sortierung nach **Abfahrtszeit, Gleis, Richtung oder Linie**

Bei Sortierung nach Gleis, Richtung oder Linie werden die Abfahrten zusätzlich mit passenden Gruppenüberschriften gegliedert. Innerhalb jeder Gruppe bleibt die Abfahrtszeit das zweite Sortierkriterium. Die Sortierung nach Abfahrtszeit bleibt eine durchgehende chronologische Liste ohne zusätzliche Überschriften.

### Standort

Die Standortlogik kann automatisch eine angepinnte Haltestelle wählen, wenn sie innerhalb des eingestellten Radius liegt. Standardmäßig beträgt der Radius **200 m**.

Für Fehler bei Standort oder Haltestellensuche stehen folgende Fallbacks zur Verfügung:

- letzte Haltestelle
- **🏠 Home**
- kein Fallback

Wenn **Home** gewählt ist, aber keine Home-Haltestelle existiert, wird die zuletzt aktive Haltestelle verwendet.

### Haltestellen

Haltestellen können aus der Liste zuletzt verwendeter Haltestellen angepinnt oder direkt über TRIAS gesucht werden.

Eine angepinnte Haltestelle kann:

- einen eigenen Anzeigenamen besitzen
- eine Rolle erhalten
- aus mehreren TRIAS-StopRefs bestehen
- Linien per Whitelist oder Blacklist filtern
- Ziele/Richtungen per Whitelist oder Blacklist filtern

Eigene Rollen können mit individuellem Emoji und Namen erstellt werden. Es kann genau eine Home-Haltestelle geben.

### Offline-Daten

TRIAS bleibt immer die primäre Quelle. Wenn eine Abfahrtsanfrage fehlschlägt, kann abfahrt für geeignete angepinnte oder zuletzt verwendete Haltestellen auf lokal zwischengespeicherte **GTFS-Sollfahrplandaten** zurückfallen.

Es werden nur die tatsächlich benötigten Datenshards geladen. Die Daten können automatisch oder manuell aktualisiert werden.

Details: [Offline-GTFS](GTFS.md)

### Updates

Es gibt zwei Update-Kanäle:

- **Stable** – Standard; verwendet das zuletzt bewusst veröffentlichte GitHub Release.
- **Pre-release** – erhält veröffentlichte Beta-/RC-Versionen und neuere Stable-Releases. Ein Wechsel zurück zu Stable ist jederzeit möglich.

Stable-Releases werden über ein Manifest mit SHA-256-Prüfsummen verifiziert. Die Config prüft außerdem Dateimarker und Versionen, bevor installierte Dateien ersetzt werden.

### Entwickleroptionen

Unter den Entwickleroptionen findest du:

- **Diagnose** – datenschutzfreundlicher Statusbericht ohne Requester-Key, StopRefs, Haltestellennamen oder Koordinaten
- **Backup & Wiederherstellung** – Export und Import der persönlichen Konfiguration
- **Alle Einstellungen zurücksetzen** – setzt Einstellungen zurück, behält aber angepinnte/zuletzt verwendete Haltestellen und den TRIAS-Key
- **Recovery · Installation reparieren** – stellt Runtime und Config direkt aus dem neuesten Stable Release wieder her
- **Deinstallieren · Alles löschen** – entfernt Konfiguration, Haltestellendaten, Cache, Update-Informationen, Requester-Key und verwaltete Scripts

Die persönlichen Einstellungen liegen in **`abfahrt.config.json`**. Kleine Laufzeitdaten und der Requester-Key werden im iOS-Keychain gespeichert.

## Standardwerte

| Einstellung | Standard |
| --- | --- |
| Abfahrten im Small Widget | 3 |
| Abfahrten im Medium Widget | 5 |
| Abfahrten im Large Widget | 10 |
| Abfahrten im Extra-Large Widget | 14 |
| Abfahrten im Vollbild | 8 |
| Vollbild-Sortierung | Abfahrtszeit |
| Automatische angepinnte Haltestelle | An |
| Radius für automatische Auswahl | 200 m |
| Standort-Fallback | Letzte Haltestelle |
| Widget nach Schließen der Vollbildansicht aktualisieren | An |
| Haltestellenfilter im Widget | An |
| Haltestellenfilter im Vollbild | An |
| Update-Kanal | Stable |

TRIAS-Abfragen werden an die aktive Widget- oder Vollbildkonfiguration angepasst und auf **1–30 Ergebnisse** begrenzt.

## Datenschutz und Akku

abfahrt ist so aufgebaut, dass Standortzugriffe bewusst im Vordergrund stattfinden:

- Das Home-Screen-Widget verwendet die gespeicherte aktive Haltestelle.
- GPS wird beim interaktiven Start und bei der Umgebungssuche angefragt, nicht dauerhaft im Hintergrund.
- Der TRIAS-Requester-Key liegt im iOS-Keychain.
- Diagnoseausgaben enthalten bewusst keine Key-Werte, StopRefs, Haltestellennamen oder Koordinaten.
- Offline-Daten werden nur für relevante Haltestellen lokal gespeichert.

## Fehlerbehebung

Wenn der TRIAS-Key abgelehnt wird, prüfe zuerst den gespeicherten Key und ob dein Zugang von MobiData BW aktiv ist.

Wenn kein Standort verfügbar ist, prüfe die Standortberechtigung von Scriptable unter iOS. Mit aktiviertem Fallback kann abfahrt trotzdem die letzte, die Home- oder eine angepinnte Haltestelle verwenden.

Bei Update- oder Installationsproblemen starte zuerst:

**abfahrt-config → Entwickleroptionen → Diagnose**

Wenn Runtime oder Config beschädigt sind, steht zusätzlich **Recovery · Installation reparieren** zur Verfügung.

## Weiterführende Dokumentation

- [Fahrtverlauf und fixierte Fahrten](FAHRTVERLAUF.md)
- [TRIAS und Requester-Key](TRIAS.md)
- [Offline-GTFS](GTFS.md)
- [Dokumentationsübersicht](README.md)
