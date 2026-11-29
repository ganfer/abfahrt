# Release-Ablauf

## Versionsvorbereitung

Conventional Commits auf main werden von Release Please in einem Release-PR gesammelt. Der PR aktualisiert version.txt, beide APP_VERSION-Konstanten, README und CHANGELOG.md. Die CI prüft Konsistenz und Regressionen, erhöht Versionen aber nicht mehr selbst. Release Please erstellt keine Tags oder Releases.

Bei Bedarf unter Settings → Actions → General die Erstellung von Pull Requests durch GitHub Actions erlauben. Für automatische CI auf bot-erzeugten PRs kann ein Repository-Secret RELEASE_PLEASE_TOKEN mit einem auf dieses Repository beschränkten Token (Contents und Pull requests: write) hinterlegt werden. Ohne dieses Secret kann eine manuelle CI-Ausführung bzw. Genehmigung erforderlich sein. Keine Tokens im Quellcode speichern.

## Automatische Pre-releases

1. Den vorbereiteten Release-PR nach erfolgreicher CI mergen, z. B. Ziel 2.2.0. Der Push auf main startet automatisch den Release-Workflow.
2. Solange die vorbereitete Version neuer als Stable ist, veröffentlicht der Workflow zuerst beta.1 und bei weiteren Änderungen an Runtime, Config oder Installer beta.2, beta.3 usw. Reine Dokumentations-/Metadatenänderungen und unveränderte Paketquellen werden übersprungen.
3. Der Workflow stempelt die vollständige Vorabversion in die Paketdateien, erzeugt einen separaten Release-Branch und veröffentlicht erst nach den bestehenden Qualitäts- und Prüfsummengates.
4. Auf echten Scriptable-Geräten testen; Korrekturen nach main mergen. Ein RC kann bei Bedarf manuell unter Actions → Release mit rc.1 gestartet werden; danach werden bei Codeänderungen weitere RCs automatisch nummeriert.
5. Ein unvollständiger Draft blockiert weitere Pre-releases derselben Zielversion bis zur Prüfung. Vorhandene Tags und reservierte Release-Branches werden nicht überschrieben. Parallele Veröffentlichungen nutzen dieselbe Concurrency-Gruppe; schnelle Pushes können zusammengefasst werden.

Solange die vorbereitete Version bereits Stable ist, wird bei einem normalen Push kein Pre-release erzeugt. Die nächste Version wird zunächst von Release Please vorbereitet.

Pre-releases verändern weder Stable-Metadaten noch version.txt auf main. Der Pre-release-Kanal erhält die höchste veröffentlichte passende SemVer inklusive Stable. Ein Wechsel zu Stable kann eine Rückstufung sein und muss bestätigt werden.

## Stable

Nach erfolgreichem Gerätetest Release auf main bewusst manuell mit leerem prerelease-Feld starten. Ein Push kann niemals ein Stable Release freigeben. Der Workflow veröffentlicht die auf main vorbereitete Version und synchronisiert die Stable-Metadaten. Bis zur Veröffentlichung blockiert Release Please die Vorbereitung der nächsten Version. Nach Veröffentlichung startet der nächste Zyklus auf Push nach main oder per Workflow Dispatch. Der Release-Please-Workflow schließt den zum veröffentlichten Tag gehörenden ausstehenden Release-PR anhand von Version und Git-Ancestry ab. Das CHANGELOG enthält den Stand der Release-Vorbereitung; die finalen GitHub Release Notes enthalten zusätzlich die Änderungen während der Beta-/RC-Testphase.

Der Bootstrap installiert weiterhin Stable. Bestehende Development-Nutzer wechseln beim ersten Start der neuen Config zu Pre-release. Nutzer mit v2.1.0 können die neuen Kanäle erst nach Installation der neuen Config auswählen; für den ersten Gerätetest können die beiden geprüften JavaScript-Assets der Vorabversion manuell in Scriptable übernommen werden (gleiche Skriptnamen, persönliche Konfiguration beibehalten).

Aktiviere immutable Releases in den Repository-Einstellungen. Bereits veröffentlichte Releases werden nicht überschrieben.
