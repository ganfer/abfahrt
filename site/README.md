# Website

Die Produktwebsite verwendet VitePress. Die Startseite befindet sich unter `src/index.md`, das Layout unter `.vitepress/theme/HomePage.vue`. Die Dokumentation bleibt im übergeordneten `docs/`-Verzeichnis, die Installation im Repository-README und der Changelog in `CHANGELOG.md`. `scripts/prepare.mjs` erzeugt daraus die Seiten und kopiert die vorhandenen Vorschaubilder. Generierte Dateien nicht manuell bearbeiten.

## Lokal

```sh
cd site
npm install
npm run dev
npm test
npm run build
```

## Deployment

Repository → Settings → Pages → Source → GitHub Actions. Danach den Workflow Website manuell starten oder den nächsten Push abwarten. Ziel ist https://ganfer.github.io/abfahrt/. Das Deployment verwendet den aktuellen main-Stand; PRs bauen ausschließlich ein Prüf-Artefakt. Nach Release- und Screenshot-Workflows wird die Website erneut gebaut. Versionsinformationen werden im Build aus GitHub gelesen; im lokalen Build ist die README-Version der Fallback.

Für die erste Integration muss die vom npm-Install erzeugte package-lock.json noch aus dem CI-Artefakt übernommen werden; anschließend verwendet der Workflow npm ci.
