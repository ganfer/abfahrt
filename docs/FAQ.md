# FAQ und Hilfe

## Was brauche ich für abfahrt?

Ein iPhone oder iPad mit Scriptable, einen persönlichen TRIAS-Requester-Key und eine Internetverbindung für die Installation und Live-Daten. Die [Installationsanleitung](../README.md#installation) erklärt die Einrichtung.

## Funktioniert abfahrt außerhalb Baden-Württembergs?

abfahrt nutzt die TRIAS-Daten von MobiData BW / NVBW. Der Schwerpunkt liegt auf Baden-Württemberg. Die Verfügbarkeit hängt vom Datenangebot ab; eine vollständige Abdeckung anderer Regionen wird nicht zugesichert.

## Wie bekomme ich einen Requester-Key?

Beantrage den Zugang direkt bei MobiData BW. Die benötigten Angaben und Kontaktdaten stehen unter [TRIAS-Zugang](TRIAS.md#zugang-beantragen). Den persönlichen Key nicht öffentlich teilen.

## Warum aktualisiert sich mein Widget nicht sofort?

Das Widget verwendet die gespeicherte aktive Haltestelle. iOS und Scriptable bestimmen, wann ein Widget im Hintergrund neu geladen wird. Beim interaktiven Start kann abfahrt die Haltestelle wechseln und anschließend die Widget-Aktualisierung anstoßen. Siehe [Benutzerhandbuch](USAGE.md).

## Kann ich abfahrt offline nutzen?

Für geeignete angepinnte oder zuletzt verwendete Haltestellen kann abfahrt lokal gespeicherte GTFS-Sollfahrpläne verwenden, wenn die Live-Abfrage fehlschlägt. Verspätungen und Ausfälle sind dabei nicht als Echtzeitdaten verfügbar. Details: [Offline-Fahrplan](GTFS.md).

## Wie installiere ich Updates?

Öffne in Scriptable abfahrt-config → Updates. Stable ist der Standard. Pre-release ist optional und kann Fehler enthalten. Die Kanäle lassen sich wechseln.

## Wie melde ich einen Fehler?

Öffne abfahrt-config → Entwickleroptionen → Diagnose. Prüfe die [Fehlerbehebung](USAGE.md#fehlerbehebung) und suche in den [GitHub Issues](https://github.com/ganfer/abfahrt/issues), bevor du einen neuen Fehler meldest. Gib die abfahrt-, iOS- und Scriptable-Version sowie die Schritte zur Reproduktion an.

Bitte keine Requester-Keys, privaten Haltestellen, Koordinaten oder nicht anonymisierten Screenshots veröffentlichen.

## Datenschutz und Lizenz

Weitere Informationen findest du unter [Datenschutz und Akku](USAGE.md#datenschutz-und-akku). Der Quellcode steht unter der [MIT-Lizenz](https://github.com/ganfer/abfahrt/blob/main/LICENSE). Für die Fahrplandaten gelten die Bedingungen der jeweiligen Anbieter.
