import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'de-DE',
  title: 'abfahrt',
  description: 'Echtzeit-Abfahrten in Baden-Württemberg für iPhone und iPad.',
  base: '/abfahrt/',
  srcDir: './src',
  head: [['meta', { name: 'theme-color', content: '#236143' }]],
  appearance: true,
  themeConfig: {
    siteTitle: 'abfahrt',
    nav: [
      { text: 'Installation', link: '/installation' },
      { text: 'Dokumentation', link: '/docs/' },
      { text: 'Downloads', link: '/downloads' }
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
        { text: 'Fehlerbehebung', link: '/docs/USAGE#fehlerbehebung' }
      ] },
      { text: 'Entwicklung', collapsed: true, items: [
        { text: 'Architektur', link: '/docs/ARCHITECTURE' },
        { text: 'Module', link: '/docs/MODULES' },
        { text: 'GTFS-Kompatibilität', link: '/docs/GTFS-COMPAT-2026' },
        { text: 'Vorschau-Renderer', link: '/docs/SCREENSHOTS' },
        { text: 'Release-Ablauf', link: '/docs/RELEASING' }
      ] },
      { text: 'Versionen', items: [
        { text: 'Downloads', link: '/downloads' },
        { text: 'Changelog', link: '/changelog' }
      ] }
    ],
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
    footer: { message: 'Ein unabhängiges Open-Source-Projekt. MIT-Lizenz.', copyright: 'abfahrt · Baden-Württemberg' }
  }
})
