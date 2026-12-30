<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { smooth } from '../lib/state';

// Pratinjau gambar: foto di card dibuka besar di tengah layar, bisa slide antar foto dalam satu card.
// Dibuka lewat event window 'lightbox' yang dikirim oleh lib/animations.js.
const open = ref(false);
const items = ref([]);
const i = ref(0);
const x0 = ref(0);
const fromGrid = ref(false); // galeri diagram: grid dulu, baru satu gambar
const inGrid = ref(false);
const dlg = ref(null);
const closeBtn = ref(null);
let last = null;

const cur = computed(() => items.value[i.value] ?? { src: '', alt: '' });

function show({ items: list, index, grid = false }) {
  last = document.activeElement;
  items.value = list;
  i.value = index;
  fromGrid.value = grid;
  inGrid.value = grid;
  open.value = true;
  document.documentElement.style.overflow = 'hidden';
  smooth.lenis?.stop();
  nextTick(() => closeBtn.value?.focus());
}

function pick(k) {
  i.value = k;
  inGrid.value = false;
  nextTick(() => dlg.value.querySelector('[data-back]')?.focus());
}

// Dari gambar besar kembali ke grid; selain itu tutup pratinjau
function back() {
  if (fromGrid.value && !inGrid.value) {
    inGrid.value = true;
    nextTick(() => dlg.value.querySelectorAll('[data-card]')[i.value]?.focus());
  } else close();
}

function go(d) {
  if (fromGrid.value) return;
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
  if (e.key === 'Escape' && open.value) back();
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
      class="fixed inset-0 z-[60] grid place-items-center bg-deep/90 p-4 backdrop-blur-md" @click.self="back" @keydown.tab="trap"
      @touchstart.passive="x0 = $event.touches[0].clientX" @touchend="swipe">
      <button v-show="!fromGrid || inGrid" ref="closeBtn" type="button" @click="close" aria-label="Tutup pratinjau" class="absolute right-4 top-4 grid size-12 place-items-center border border-sand/30 bg-deep/70 text-white backdrop-blur-md transition-colors duration-300 hover:bg-deep/90"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <span v-show="!fromGrid && items.length > 1" class="absolute left-4 top-4 border border-sand/30 bg-deep/70 px-4 py-3 text-sm font-semibold text-white backdrop-blur-md">{{ i + 1 }} / {{ items.length }}</span>
      <button v-show="!fromGrid && i > 0" type="button" @click="go(-1)" aria-label="Foto sebelumnya" class="absolute left-4 top-1/2 -translate-y-1/2 grid size-12 place-items-center border border-sand/30 bg-deep/70 text-white backdrop-blur-md transition-colors duration-300 hover:bg-deep/90"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>
      <button v-show="!fromGrid && i < items.length - 1" type="button" @click="go(1)" aria-label="Foto berikutnya" class="absolute right-4 top-1/2 -translate-y-1/2 grid size-12 place-items-center border border-sand/30 bg-deep/70 text-white backdrop-blur-md transition-colors duration-300 hover:bg-deep/90"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
      <!-- Grid diagram: 2 kolom; kalau jumlahnya ganjil, yang terakhir di tengah -->
      <div v-if="inGrid" class="grid h-[82vh] w-[min(92vw,1200px)] grid-cols-2 gap-3 sm:gap-5"
        :style="{ gridTemplateRows: `repeat(${Math.ceil(items.length / 2)}, minmax(0, 1fr))` }" @click.self="close">
        <button v-for="(item, k) in items" :key="item.src" data-card type="button" @click="pick(k)"
          class="flex min-h-0 min-w-0 cursor-zoom-in flex-col gap-2 border border-sand/30 bg-deep p-2 transition duration-300 hover:-translate-y-1 hover:border-tangerine sm:p-3"
          :class="items.length % 2 && k === items.length - 1 ? 'col-span-2 w-[calc(50%-0.375rem)] justify-self-center sm:w-[calc(50%-0.625rem)]' : ''">
          <span class="relative min-h-0 w-full flex-1">
            <img :src="item.src" alt="" class="absolute inset-0 size-full object-contain">
          </span>
          <span class="body-6 text-center text-ice">{{ item.alt }}</span>
        </button>
      </div>

      <figure v-else class="flex max-h-full max-w-full flex-col items-center gap-3" @click.self="back">
        <div class="relative">
          <img :src="cur.src" :alt="cur.alt" class="block max-h-[80vh] max-w-[92vw] bg-white object-contain">
          <button v-if="fromGrid" data-back type="button" @click="back" aria-label="Kembali ke semua diagram"
            class="absolute right-2 top-2 grid size-9 cursor-pointer place-items-center rounded-full bg-tangerine text-white shadow-lg transition-transform duration-300 hover:scale-110"><svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
        </div>
        <figcaption class="body-6 text-center text-ice/80">{{ cur.alt }}</figcaption>
      </figure>
    </div>
  </Transition>
</template>
