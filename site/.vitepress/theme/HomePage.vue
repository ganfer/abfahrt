<script setup>
import { withBase } from 'vitepress'
import data from '../../src/release-data.json'
import widgetSmall from '../../src/docs/assets/widget-preview-small.png'
import widgetLarge from '../../src/docs/assets/widget-preview-large.png'
import fullscreen from '../../src/docs/assets/fullscreen-preview-platform.png'
import trip from '../../src/docs/assets/trip-normal-preview.png'

const repo = 'https://github.com/ganfer/abfahrt'
const features = [
  { number: '01', title: 'Live-Abfahrten', description: 'Linie, Richtung, Gleis, Restzeit und Verspätungen direkt im Widget.', icon: 'clock' },
  { number: '02', title: 'Deine Haltestellen', description: 'Finde Haltestellen in deiner Nähe, speichere Favoriten und filtere nach Linien.', icon: 'pin' },
  { number: '03', title: 'Offline-Fahrplan', description: 'Lokal gespeicherte GTFS-Sollfahrpläne als Fallback für geeignete Haltestellen.', icon: 'offline' },
  { number: '04', title: 'Dein Layout', description: 'Vier Widget-Größen mit individuell einstellbaren Spalten, Zeilen und Schriftgrößen.', icon: 'layout' },
]
const previews = [
  { src: widgetSmall, title: 'Kompakt auf dem Home-Bildschirm', label: 'Small Widget', description: 'Die nächsten Abfahrten, ohne eine App zu öffnen.' },
  { src: fullscreen, title: 'Alles im Blick', label: 'Vollbild', description: 'Abfahrten nach Zeit, Gleis, Richtung oder Linie sortieren.' },
  { src: trip, title: 'Wissen, wo du aussteigst', label: 'Fahrtverlauf', description: 'Die nächsten Haltestellen und Ankunftszeiten unterwegs verfolgen.' }
]
const steps = [
  { title: 'Scriptable installieren', description: 'Kostenlos im App Store für iPhone und iPad.', href: 'https://apps.apple.com/app/scriptable/id1405459188', external: true },
  { title: 'TRIAS-Zugang beantragen', description: 'Dein persönlicher Zugang zu den Fahrplandaten von MobiData BW.', href: '/docs/TRIAS.html#zugang-beantragen' },
  { title: 'abfahrt einrichten', description: 'Installationscode kopieren, ausführen und Widget hinzufügen.', href: '/installation.html' }
]
</script>

<template>
  <main class="abfahrt-home">
    <section class="ab-hero" aria-labelledby="ab-hero-title">
      <svg class="ab-route-art" viewBox="0 0 540 600" fill="none" aria-hidden="true">
        <path d="M-20 520H120Q160 520 160 480V220Q160 180 200 180H550" stroke="#bde98d" stroke-width="3"/>
        <path d="M-20 565H215Q255 565 255 525V310Q255 270 295 270H550" stroke="#f2b75a" stroke-width="3"/>
        <path d="M350 -20V90Q350 130 390 130H455Q495 130 495 170V620" stroke="#8bd7c3" stroke-width="3"/>
        <g fill="#15382c" stroke-width="3"><circle cx="160" cy="390" r="7" stroke="#bde98d"/><circle cx="255" cy="435" r="7" stroke="#f2b75a"/><circle cx="495" cy="270" r="7" stroke="#8bd7c3"/></g>
      </svg>
      <div class="ab-copy">
        <p class="ab-kicker"><span class="ab-live-dot" aria-hidden="true"></span> ÖPNV in Baden-Württemberg</p>
        <h1 id="ab-hero-title">Die nächste Bahn.<br><span>Auf einen Blick.</span></h1>
        <p class="ab-intro">Mit abfahrt hast du die nächsten Abfahrten direkt auf deinem iPhone. In Echtzeit, individuell einstellbar und ohne eine weitere Fahrplan-App öffnen zu müssen.</p>
        <div class="ab-actions">
          <a class="ab-primary" :href="withBase('/installation.html')">Jetzt einrichten <span aria-hidden="true">→</span></a>
          <a class="ab-secondary" :href="withBase('/docs/')">Dokumentation</a>
        </div>
        <div class="ab-version">
          <a :href="repo + '/releases/tag/' + data.stable"><span class="ab-version-label">Stable</span> {{ data.stable }}</a>
          <a v-if="data.preview" :href="repo + '/releases/tag/' + data.preview"><span class="ab-version-label">Pre-release</span> {{ data.preview }}</a>
          <a :href="repo + '/blob/main/LICENSE'">MIT-Lizenz ↗</a>
        </div>
      </div>
      <figure class="ab-product">
        <a :href="widgetLarge" data-lightbox aria-label="Großes Widget vergrößern"><img class="ab-large" :src="widgetLarge" alt="Großes abfahrt-Widget mit Abfahrten und Restminuten" fetchpriority="high"></a>
        <figcaption><span>abfahrt · Large Widget</span><span>Demodaten</span></figcaption>
      </figure>
    </section>

    <div class="ab-trust" aria-label="Projektinformationen">
      <span><strong>iOS &amp; iPadOS</strong> · Scriptable</span>
      <span><strong>Open Source</strong> · Kostenlos</span>
      <span><strong>MobiData BW</strong> · TRIAS</span>
      <a :href="repo">Quellcode auf GitHub ↗</a>
    </div>

    <section class="ab-features" aria-labelledby="ab-features-title">
      <div class="ab-section-heading">
        <div><p class="ab-eyebrow">Im Alltag</p><h2 id="ab-features-title">Alles Wichtige vor der Abfahrt.</h2></div>
        <p>Von der nächsten Straßenbahn bis zur gespeicherten Lieblingshaltestelle.</p>
      </div>
      <div class="ab-feature-grid">
        <article v-for="feature in features" :key="feature.number" class="ab-feature">
          <div class="ab-feature-top">
            <svg class="ab-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <template v-if="feature.icon === 'clock'"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></template>
              <template v-else-if="feature.icon === 'pin'"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></template>
              <template v-else-if="feature.icon === 'offline'"><path d="m3 3 18 18M4 9a12 12 0 0 1 3-2m4-1a13 13 0 0 1 10 3M7 13a8 8 0 0 1 5-2m5 2 1 1m-8 3a3 3 0 0 1 4 0"/><circle cx="12" cy="21" r=".5"/></template>
              <template v-else><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 10h18M10 10v11"/></template>
            </svg>
            <span class="ab-feature-number">{{ feature.number }}</span>
          </div>
          <h3>{{ feature.title }}</h3><p>{{ feature.description }}</p>
        </article>
      </div>
    </section>

    <section class="ab-gallery" aria-labelledby="ab-gallery-title">
      <div class="ab-section-heading">
        <div><p class="ab-eyebrow">Vorschau</p><h2 id="ab-gallery-title">Ein Widget. Mehr Möglichkeiten.</h2></div>
        <p>Originale Projektvorschauen mit Demodaten. Antippen zum Vergrößern.</p>
      </div>
      <div class="ab-gallery-grid">
        <figure v-for="item in previews" :key="item.label">
          <a :href="item.src" data-lightbox :aria-label="item.label + ' vergrößern'"><img :src="item.src" loading="lazy" :alt="item.label + ' – ' + item.description"><span class="ab-zoom-mark" aria-hidden="true">↗</span></a>
          <figcaption><span class="ab-preview-label">{{ item.label }}</span><h3>{{ item.title }}</h3><p>{{ item.description }}</p></figcaption>
        </figure>
      </div>
    </section>

    <section class="ab-start" aria-labelledby="ab-start-title">
      <div class="ab-section-heading"><div><p class="ab-eyebrow">Installation</p><h2 id="ab-start-title">Bereit für die nächste Abfahrt?</h2></div><a class="ab-link" :href="withBase('/installation.html')">Zur vollständigen Anleitung →</a></div>
      <ol class="ab-steps">
        <li v-for="(step, index) in steps" :key="step.title">
          <span class="ab-step-number" aria-hidden="true">{{ index + 1 }}</span>
          <div><h3><a :href="step.external ? step.href : withBase(step.href)">{{ step.title }} <span aria-hidden="true">{{ step.external ? '↗' : '→' }}</span></a></h3><p>{{ step.description }}</p></div>
        </li>
      </ol>
    </section>

    <section class="ab-community">
      <div><p class="ab-eyebrow">Open Source</p><h2>Offen entwickelt.</h2><p>abfahrt ist ein unabhängiges Projekt unter der MIT-Lizenz. Ideen, Fehlerberichte und Beiträge sind willkommen.</p></div>
      <div class="ab-community-links">
        <a :href="withBase('/docs/FAQ.html')">FAQ und Hilfe <span>→</span></a>
        <a :href="withBase('/docs/CONTRIBUTING.html')">Mitwirken <span>→</span></a>
        <a :href="repo + '/issues'">GitHub Issues <span>↗</span></a>
        <a :href="withBase('/downloads.html')">Downloads und Releases <span>→</span></a>
      </div>
    </section>
  </main>
</template>
