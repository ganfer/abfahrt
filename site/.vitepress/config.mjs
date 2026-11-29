import { defineConfig } from 'vitepress'
import { editSourcePath } from '../scripts/edit-source.mjs'

export default defineConfig({
  lang: 'de-DE',
  title: 'abfahrt',
  description: 'Echtzeit-Abfahrten in Baden-Württemberg für iPhone und iPad.',
  base: '/abfahrt/',
  srcDir: './src',
  head: [['meta', { name: 'theme-color', content: '#236143' }], ['link', { rel: 'icon', type: 'image/svg+xml', href: '/abfahrt/logo.svg' }]],
  appearance: true,
  themeConfig: {
    siteTitle: 'abfahrt',
    logo: { src: '/logo.svg', alt: 'abfahrt' },
    nav: [
      { text: 'Erste Schritte', link: '/installation' },
      { text: 'Dokumentation', link: '/docs/', activeMatch: '^/docs/(?!CONTRIBUTING)' },
      { text: 'Releases', items: [
        { text: 'Downloads', link: '/downloads' },
        { text: 'Changelog', link: '/changelog' },
        { text: 'GitHub Releases', link: 'https://github.com/ganfer/abfahrt/releases' }
      ] },
      { text: 'Community', items: [
        { text: 'Mitwirken', link: '/docs/CONTRIBUTING' },
        { text: 'Fragen und Fehler melden', link: '/docs/FAQ' },
        { text: 'GitHub Issues', link: 'https://github.com/ganfer/abfahrt/issues' }
      ] }
    ],
    sidebar: [
      { text: 'Einstieg', items: [
        { text: 'Installation', link: '/installation' },
        { text: 'Dokumentation', link: '/docs/' },
        { text: 'TRIAS-Zugang', link: '/docs/TRIAS' },
        { text: 'Benutzerhandbuch', link: '/docs/USAGE' }
      ] },
      { text: 'Im Alltag', items: [
        { text: 'Fahrtverlauf', link: '/docs/FAHRTVERLAUF' },
        { text: 'Offline-Fahrplan', link: '/docs/GTFS' },
        { text: 'FAQ und Hilfe', link: '/docs/FAQ' },
        { text: 'Fehlerbehebung', link: '/docs/USAGE#fehlerbehebung' },
        { text: 'Datenschutz', link: '/docs/USAGE#datenschutz-und-akku' }
      ] },
      { text: 'Entwicklung', collapsed: true, items: [
        { text: 'Architektur', link: '/docs/ARCHITECTURE' },
        { text: 'Module', link: '/docs/MODULES' },
        { text: 'GTFS-Kompatibilität', link: '/docs/GTFS-COMPAT-2026' },
        { text: 'Vorschau-Renderer', link: '/docs/SCREENSHOTS' },
        { text: 'Release-Ablauf', link: '/docs/RELEASING' }
      ] },
      { text: 'Community', items: [
        { text: 'Mitwirken', link: '/docs/CONTRIBUTING' }
      ] },
      { text: 'Versionen', items: [
        { text: 'Downloads', link: '/downloads' },
        { text: 'Changelog', link: '/changelog' }
      ] }
    ],
    editLink: {
      pattern: page => 'https://github.com/ganfer/abfahrt/edit/main/' + editSourcePath(page.relativePath),
      text: 'Diese Seite auf GitHub bearbeiten'
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/ganfer/abfahrt' }],
    search: { provider: 'local', options: { translations: {
      button: { buttonText: 'Suchen', buttonAriaLabel: 'Dokumentation durchsuchen' },
      modal: { noResultsText: 'Keine Ergebnisse', resetButtonTitle: 'Suche zurücksetzen', footer: { selectText: 'auswählen', navigateText: 'navigieren', closeText: 'schließen' } }
    } } },
    outline: { label: 'Auf dieser Seite', level: [2,3] },
    docFooter: { prev: 'Zurück', next: 'Weiter' },
    darkModeSwitchLabel: 'Erscheinungsbild',
    sidebarMenuLabel: 'Menü',
    returnToTopLabel: 'Nach oben',
    footer: { message: 'Open Source unter der <a href="https://github.com/ganfer/abfahrt/blob/main/LICENSE">MIT-Lizenz</a>. <a href="/abfahrt/docs/CONTRIBUTING.html">Mitwirken</a> · <a href="/abfahrt/docs/USAGE.html#datenschutz-und-akku">Datenschutz</a>', copyright: 'abfahrt · Unabhängiges Projekt für Baden-Württemberg' }
  }
})
