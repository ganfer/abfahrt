<script setup>
import { nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const dialog = ref(null)
const closeButton = ref(null)
const image = ref(null)
let trigger = null
let previousOverflow = ''
let observer = null

function candidate(target) {
  if (!(target instanceof Element)) return null
  const control = target.closest('[data-lightbox]')
  const img = target.closest('img') || control?.querySelector('img')
  if (!img || !img.closest('.abfahrt-home, .vp-doc') || img.closest('dialog')) return null
  const link = img.closest('a')
  if (link && !link.hasAttribute('data-lightbox')) return null
  return img
}

function decorate() {
  for (const img of document.querySelectorAll('.vp-doc img')) {
    if (!candidate(img) || img.closest('button, a')) continue
    img.classList.add('ab-zoomable')
    img.setAttribute('tabindex', '0')
    img.setAttribute('role', 'button')
    img.setAttribute('aria-label', (img.alt || 'Bild') + ' vergrößern')
  }
}

async function open(img) {
  if (!dialog.value || dialog.value.open) return
  trigger = img.closest('button, a') || img
  image.value = { src: img.currentSrc || img.src, alt: img.alt || 'Bild' }
  previousOverflow = document.documentElement.style.overflow
  await nextTick()
  if (!dialog.value || dialog.value.open || !image.value) return
  dialog.value.showModal()
  document.documentElement.style.overflow = 'hidden'
  closeButton.value?.focus()
}

function onClick(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const img = candidate(event.target)
  if (!img) return
  event.preventDefault()
  void open(img)
}

function onKeydown(event) {
  if (event.defaultPrevented || !['Enter', ' '].includes(event.key)) return
  if (!(event.target instanceof HTMLImageElement) || !event.target.classList.contains('ab-zoomable')) return
  const img = candidate(event.target)
  if (!img) return
  event.preventDefault()
  void open(img)
}

function close() {
  if (dialog.value?.open) dialog.value.close()
}

function onClose() {
  document.documentElement.style.overflow = previousOverflow
  image.value = null
  if (trigger?.isConnected) trigger.focus({ preventScroll: true })
  trigger = null
}

onMounted(() => {
  decorate()
  document.addEventListener('click', onClick)
  document.addEventListener('keydown', onKeydown)
  observer = new MutationObserver(decorate)
  observer.observe(document.querySelector('#app') || document.body, { childList: true, subtree: true })
})

watch(() => route.path, () => {
  close()
  nextTick(decorate)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onClick)
  document.removeEventListener('keydown', onKeydown)
  observer?.disconnect()
  if (dialog.value?.open) {
    close()
    document.documentElement.style.overflow = previousOverflow
  }
})
</script>

<template>
  <dialog ref="dialog" class="ab-lightbox" aria-label="Bildvorschau" @close="onClose" @click.self="close">
    <div v-if="image" class="ab-lightbox-content">
      <button ref="closeButton" type="button" class="ab-lightbox-close" aria-label="Bildvorschau schließen" autofocus @click="close">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <img :src="image.src" :alt="image.alt">
      <p>{{ image.alt }}</p>
    </div>
  </dialog>
</template>
