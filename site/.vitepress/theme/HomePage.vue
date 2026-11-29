<script setup>
import { withBase } from 'vitepress'
import data from '../../src/release-data.json'
import widgetSmall from '../../src/docs/assets/widget-preview-small.png'
import widgetLarge from '../../src/docs/assets/widget-preview-large.png'
import fullscreen from '../../src/docs/assets/fullscreen-preview-platform.png'
import trip from '../../src/docs/assets/trip-normal-preview.png'
const repo = 'https://github.com/ganfer/abfahrt'
</script>

<template>
  <main class="abfahrt-home">
    <section class="ab-hero">
      <div class="ab-copy">
        <p class="ab-kicker">Open Source · Scriptable · iOS / iPadOS</p>
        <h1>abfahrt</h1>
        <p class="ab-tagline">Die nächste Bahn auf einen Blick.</p>
        <p class="ab-intro">Echtzeit-Abfahrten für Bus, Bahn und Straßenbahn in Baden-Württemberg. Als Widget auf dem Home-Bildschirm oder in der Vollbildansicht.</p>
        <div class="ab-actions">
          <a class="ab-primary" :href="withBase('/installation.html')">Erste Schritte <span aria-hidden="true">→</span></a>
          <a class="ab-secondary" :href="withBase('/docs/')">Dokumentation</a>
          <a class="ab-repo-link" :href="repo">GitHub ↗</a>
        </div>
        <div class="ab-version">
          <a :href="repo + '/releases/tag/' + data.stable"><span class="ab-version-label">Stable</span> {{ data.stable }}</a>
          <a v-if="data.preview" :href="repo + '/releases/tag/' + data.preview"><span class="ab-version-label">Pre-release</span> {{ data.preview }}</a>
          <a :href="repo + '/blob/main/LICENSE'">MIT-Lizenz</a>
        </div>
      </div>
      <figure class="ab-product">
        <a :href="widgetLarge" data-lightbox aria-label="Großes Widget vergrößern"><img class="ab-large" :src="widgetLarge" alt="Großes abfahrt-Widget mit Abfahrten und Restminuten" fetchpriority="high"></a>
        <figcaption>Widget mit Demodaten.</figcaption>
      </figure>
    </section>
    <section class="ab-features">
      <div class="ab-section-heading"><h2>Funktionen</h2><p>Abfahrtsanzeige, Haltestellen und Fahrplan-Fallback.</p></div>
      <div class="ab-feature-grid">
        <article><h3>Abfahrten in Echtzeit</h3><p>Linie, Richtung, Gleis, Restzeit und Verspätungen auf einen Blick.</p></article>
        <article><h3>Deine Haltestellen</h3><p>Haltestellen in der Nähe finden, Favoriten anlegen und Linien filtern.</p></article>
        <article><h3>Offline-Fahrplan</h3><p>Lokale GTFS-Sollfahrpläne als Fallback für geeignete Haltestellen.</p></article>
        <article><h3>Konfigurierbare Widgets</h3><p>Vier Widget-Größen, einstellbare Spalten, Zeilen und Schriftgrößen.</p></article>
        <article><h3>Fahrtverlauf</h3><p>Nachfolgende Haltestellen, Ankunftszeiten und fixierte Fahrten.</p></article>
        <article><h3>Updates und Recovery</h3><p>Stable- und Pre-release-Kanal, Prüfsummen, Backup und Wiederherstellung.</p></article>
      </div>
    </section>
    <section class="ab-gallery">
      <div class="ab-section-heading"><h2>Vorschau</h2><p>Automatisch erzeugte Projektvorschauen mit Demodaten. Zum Vergrößern anklicken.</p></div>
      <div class="ab-gallery-grid">
        <figure><a :href="widgetSmall" data-lightbox><img :src="widgetSmall" loading="lazy" alt="Kleines Widget"></a><figcaption>Kleines Widget</figcaption></figure>
        <figure><a :href="fullscreen" data-lightbox><img :src="fullscreen" loading="lazy" alt="Vollbild-Abfahrtsanzeige"></a><figcaption>Vollbild nach Gleis</figcaption></figure>
        <figure><a :href="trip" data-lightbox><img :src="trip" loading="lazy" alt="Fahrtverlauf mit kommenden Haltestellen"></a><figcaption>Fahrtverlauf</figcaption></figure>
      </div>
    </section>
    <section class="ab-start">
      <div>
        <h2>Erste Schritte</h2>
        <ol class="ab-steps">
          <li><a href="https://apps.apple.com/app/scriptable/id1405459188">Scriptable installieren</a></li>
          <li><a :href="withBase('/docs/TRIAS.html#zugang-beantragen')">TRIAS-Requester-Key beantragen</a></li>
          <li><a :href="withBase('/installation.html')">abfahrt einrichten und Widget hinzufügen</a></li>
        </ol>
        <a class="ab-link" :href="withBase('/installation.html')">Installationsanleitung →</a>
      </div>
      <div>
        <h2>Hilfe und Mitwirken</h2>
        <p>abfahrt ist ein unabhängiges Open-Source-Projekt. Fehlerberichte, Ideen und Beiträge sind willkommen.</p>
        <ul class="ab-resources">
          <li><a :href="withBase('/docs/FAQ.html')">FAQ und Fehlerbehebung</a></li>
          <li><a :href="withBase('/docs/CONTRIBUTING.html')">Mitwirken</a></li>
          <li><a :href="repo + '/issues'">GitHub Issues ↗</a></li>
        </ul>
      </div>
    </section>
  </main>
</template>
