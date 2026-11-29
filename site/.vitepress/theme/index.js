import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import ImageLightbox from './ImageLightbox.vue'
import HomePage from './HomePage.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'layout-bottom': () => h(ImageLightbox)
  }),
  enhanceApp({ app }) { app.component('HomePage', HomePage) }
}
