# Release-Ablauf

## Versionsvorbereitung

Conventional Commits auf main werden von Release Please in einem Release-PR gesammelt. Der PR aktualisiert version.txt, beide APP_VERSION-Konstanten, README und CHANGELOG.md. Die CI prüft Konsistenz und Regressionen, erhöht Versionen aber nicht mehr selbst. Release Please erstellt keine Tags oder Releases.

Bei Bedarf unter Settings → Actions → General die Erstellung von Pull Requests durch GitHub Actions erlauben. Für automatische CI auf bot-erzeugten PRs kann ein Repository-Secret RELEASE_PLEASE_TOKEN mit einem auf dieses Repository beschränkten Token (Contents und Pull requests: write) hinterlegt werden. Ohne dieses Secret kann eine manuelle CI-Ausführung bzw. Genehmigung erforderlich sein. Keine Tokens im Quellcode speichern.

## Pre-release (optional)

1. Den vorbereiteten Release-PR nach erfolgreicher CI mergen, z. B. Ziel 2.2.0.
2. Actions → Release auf main starten und als prerelease den Suffix beta.1 oder rc.1 eingeben.
3. Der Workflow stempelt die vollständige Vorabversion in die Paketdateien, erzeugt einen separaten Release-Branch und veröffentlicht nach den bestehenden Qualitäts- und Prüfsummengates ein GitHub Pre-release.
4. Auf echten Scriptable-Geräten testen; Korrekturen nach main mergen. Mit beta.2 oder rc.1 erneut veröffentlichen, niemals einen vorhandenen Tag überschreiben.

Pre-releases verändern weder Stable-Metadaten noch version.txt auf main. Der Pre-release-Kanal erhält die höchste veröffentlichte passende SemVer inklusive Stable. Ein Wechsel zu Stable kann eine Rückstufung sein und muss bestätigt werden.

## Stable

Nach erfolgreichem Gerätetest Release auf main mit leerem prerelease-Feld starten. Der Workflow veröffentlicht die auf main vorbereitete Version und synchronisiert die Stable-Metadaten. Bis zur Veröffentlichung blockiert Release Please die Vorbereitung der nächsten Version. Nach Veröffentlichung startet der nächste Zyklus auf Push nach main oder per Workflow Dispatch. Der Release-Please-Workflow schließt den zum veröffentlichten Tag gehörenden ausstehenden Release-PR anhand von Version und Git-Ancestry ab. Das CHANGELOG enthält den Stand der Release-Vorbereitung; die finalen GitHub Release Notes enthalten zusätzlich die Änderungen während der Beta-/RC-Testphase.

Der Bootstrap installiert weiterhin Stable. Bestehende Development-Nutzer wechseln beim ersten Start der neuen Config zu Pre-release. Nutzer mit v2.1.0 können die neuen Kanäle erst nach Installation der neuen Config auswählen; für den ersten Gerätetest können die beiden geprüften JavaScript-Assets der Vorabversion manuell in Scriptable übernommen werden (gleiche Skriptnamen, persönliche Konfiguration beibehalten).

Aktiviere immutable Releases in den Repository-Einstellungen. Bereits veröffentlichte Releases werden nicht überschrieben.
