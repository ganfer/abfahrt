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
        <p class="ab-kicker">iPhone &amp; iPad · Baden-Württemberg</p>
        <h1>Die nächste Bahn<br>auf einen Blick.</h1>
        <p class="ab-intro">Abfahrten für Bus, Bahn und Straßenbahn in Echtzeit. Direkt auf dem Home-Bildschirm oder als Vollbildanzeige – mit Scriptable.</p>
        <div class="ab-actions">
          <a class="ab-primary" :href="withBase('/installation.html')">Installation <span aria-hidden="true">→</span></a>
          <a class="ab-link" :href="withBase('/docs/')">Dokumentation</a>
        </div>
        <p class="ab-version"><a :href="withBase('/downloads.html')">Version {{ data.stable }}</a> <span>·</span> Kostenlos und Open Source</p>
      </div>
      <figure class="ab-product">
        <a :href="widgetLarge" data-lightbox aria-label="Großes Widget vergrößern"><img class="ab-large" :src="widgetLarge" alt="Großes abfahrt-Widget mit Abfahrten und Restminuten" fetchpriority="high"></a>
        <figcaption>Widget mit Demodaten.</figcaption>
      </figure>
    </section>
    <section class="ab-features">
      <div class="ab-section-heading"><h2>Für deinen täglichen Weg.</h2><p>Die wichtigsten Informationen, ohne eine weitere Fahrplan-App öffnen zu müssen.</p></div>
      <div class="ab-feature-grid">
        <article><h3>Abfahrten in Echtzeit</h3><p>Linie, Richtung, Gleis, Restzeit und Verspätungen auf einen Blick.</p></article>
        <article><h3>Deine Haltestellen</h3><p>Haltestellen in der Nähe finden, Favoriten anlegen und Linien filtern.</p></article>
        <article><h3>Auch ohne Live-Daten</h3><p>Lokale GTFS-Sollfahrpläne helfen, wenn keine Echtzeitdaten verfügbar sind.</p></article>
      </div>
    </section>
    <section class="ab-gallery">
      <div class="ab-section-heading"><h2>So sieht abfahrt aus.</h2><p>Vorschauen aus dem Projekt, automatisch mit Demodaten erstellt.</p></div>
      <div class="ab-gallery-grid">
        <figure><a :href="widgetSmall" data-lightbox><img :src="widgetSmall" loading="lazy" alt="Kleines Widget"></a><figcaption>Kleines Widget</figcaption></figure>
        <figure><a :href="fullscreen" data-lightbox><img :src="fullscreen" loading="lazy" alt="Vollbild-Abfahrtsanzeige"></a><figcaption>Vollbild nach Gleis</figcaption></figure>
        <figure><a :href="trip" data-lightbox><img :src="trip" loading="lazy" alt="Fahrtverlauf mit kommenden Haltestellen"></a><figcaption>Fahrtverlauf</figcaption></figure>
      </div>
    </section>
    <section class="ab-start">
      <div><h2>In wenigen Schritten eingerichtet.</h2><p>Du brauchst Scriptable, einen TRIAS-Requester-Key von MobiData BW und ein iPhone oder iPad.</p><a class="ab-link" :href="withBase('/installation.html')">Zur Anleitung →</a></div>
      <div><h2>Offen entwickelt.</h2><p>Quellcode, Fehlerberichte und neue Versionen findest du auf GitHub. abfahrt ist kein offizielles Angebot eines Verkehrsverbunds.</p><a class="ab-link" :href="repo">Zum Repository ↗</a></div>
    </section>
  </main>
</template>
