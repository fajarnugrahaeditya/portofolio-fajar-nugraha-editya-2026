<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { smooth } from '../lib/state';

// Pratinjau gambar: foto di card dibuka besar di tengah layar, bisa slide antar foto dalam satu card.
// Dibuka lewat event window 'lightbox' yang dikirim oleh lib/animations.js.
const open = ref(false);
const items = ref([]);
const i = ref(0);
const x0 = ref(0);
const dlg = ref(null);
const closeBtn = ref(null);
let last = null;

const cur = computed(() => items.value[i.value] ?? { src: '', alt: '' });

function show({ items: list, index }) {
  last = document.activeElement;
  items.value = list;
  i.value = index;
  open.value = true;
  document.documentElement.style.overflow = 'hidden';
  smooth.lenis?.stop();
  nextTick(() => closeBtn.value?.focus());
}

function go(d) {
  const n = i.value + d;
  if (n >= 0 && n < items.value.length) i.value = n;
}

function swipe(e) {
  const dx = e.changedTouches[0].clientX - x0.value;
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
}

function trap(e) {
  const f = [...dlg.value.querySelectorAll('button')].filter((b) => b.offsetParent !== null);
  if (!f.length) return;
  const first = f[0];
  const lastBtn = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastBtn.focus(); }
  else if (!e.shiftKey && document.activeElement === lastBtn) { e.preventDefault(); first.focus(); }
}

function close() {
  if (!open.value) return;
  open.value = false;
  document.documentElement.style.overflow = '';
  smooth.lenis?.start();
  last?.focus?.();
}

const onLightbox = (e) => show(e.detail);
const onKey = (e) => {
  if (e.key === 'Escape') close();
  else if (e.key === 'ArrowLeft' && open.value) go(-1);
  else if (e.key === 'ArrowRight' && open.value) go(1);
};

onMounted(() => {
  window.addEventListener('lightbox', onLightbox);
  window.addEventListener('keydown', onKey);
});
onBeforeUnmount(() => {
  window.removeEventListener('lightbox', onLightbox);
  window.removeEventListener('keydown', onKey);
});
</script>

<template>
  <Transition name="fade">
    <div v-show="open" ref="dlg" role="dialog" aria-modal="true" aria-label="Pratinjau gambar"
      class="fixed inset-0 z-[60] grid place-items-center bg-deep/90 p-4 backdrop-blur-md" @click.self="close" @keydown.tab="trap"
      @touchstart.passive="x0 = $event.touches[0].clientX" @touchend="swipe">
      <button ref="closeBtn" type="button" @click="close" aria-label="Tutup pratinjau" class="absolute right-4 top-4 grid size-12 place-items-center border border-sand/30 bg-deep/70 text-white backdrop-blur-md transition-colors duration-300 hover:bg-deep/90"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <span v-show="items.length > 1" class="absolute left-4 top-4 border border-sand/30 bg-deep/70 px-4 py-3 text-sm font-semibold text-white backdrop-blur-md">{{ i + 1 }} / {{ items.length }}</span>
      <button v-show="i > 0" type="button" @click="go(-1)" aria-label="Foto sebelumnya" class="absolute left-4 top-1/2 -translate-y-1/2 grid size-12 place-items-center border border-sand/30 bg-deep/70 text-white backdrop-blur-md transition-colors duration-300 hover:bg-deep/90"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>
      <button v-show="i < items.length - 1" type="button" @click="go(1)" aria-label="Foto berikutnya" class="absolute right-4 top-1/2 -translate-y-1/2 grid size-12 place-items-center border border-sand/30 bg-deep/70 text-white backdrop-blur-md transition-colors duration-300 hover:bg-deep/90"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
      <figure class="flex max-h-full max-w-full flex-col items-center gap-3" @click.self="close">
        <img :src="cur.src" :alt="cur.alt" class="max-h-[80vh] max-w-[92vw] bg-white object-contain">
        <figcaption class="body-6 text-center text-ice/80">{{ cur.alt }}</figcaption>
      </figure>
    </div>
  </Transition>
</template>
