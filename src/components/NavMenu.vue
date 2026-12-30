<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { sections } from '../data/portfolio';
import { activeSection } from '../lib/state';

// Logo F berubah jadi panah. Pill kaca muncul di samping logo (HP: tepat di bawah logo)
// dan tetap tampil sampai logo diklik lagi. Di bawah lg menu dibagi 2 baris, di lg ke atas satu baris.
const open = ref(false);
const seen = ref(false);
const first = ref(null);
const home = computed(() => activeSection.value === 'beranda');

// Logo digambar sebagai SVG: tiang tetap diam, dua garis F berpindah membentuk panah.
// Titik tiap garis berurutan: kiri atas, kanan atas, kanan bawah, kiri bawah (koordinat logo 288 x 288).
const bars = [
  { f: [109, 70, 267, 71, 239, 108, 127, 108], arrow: [108, 76, 250, 146, 207, 168, 109, 119] },
  { f: [128, 119, 178, 119, 206, 157, 108, 157], arrow: [109, 174, 153, 152, 195, 173, 108, 217] },
];
const DURATION = 550; // lama gerak tiap garis (ms)
const STAGGER = 90; // jeda garis kedua (ms)

const progress = ref([0, 0]); // 0 = bentuk F, 1 = bentuk panah
const points = computed(() => bars.map(({ f, arrow }, b) => f.map((v, n) => v + (arrow[n] - v) * progress.value[b]).join(' ')));
let frame = 0;

watch(open, (isOpen) => {
  cancelAnimationFrame(frame);
  const to = isOpen ? 1 : 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    progress.value = [to, to];
    return;
  }
  const from = [...progress.value];
  let start;
  const step = (now) => {
    start ??= now;
    let running = false;
    progress.value = from.map((p, b) => {
      const t = Math.min(Math.max((now - start - b * STAGGER) / DURATION, 0), 1);
      if (t < 1) running = true;
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      return p + (to - p) * eased;
    });
    if (running) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
});
onBeforeUnmount(() => cancelAnimationFrame(frame));

const setFirst = (el, i) => { if (i === 0) first.value = el; };

function toggle() {
  open.value = !open.value;
  seen.value = true;
  if (open.value) nextTick(() => first.value?.focus());
}
</script>

<template>
  <div class="pointer-events-none fixed left-6 right-6 top-6 z-50 flex flex-col items-start gap-3 sm:right-auto sm:flex-row sm:items-center">
    <div class="pointer-events-auto relative shrink-0">
      <button type="button" @click="toggle" :aria-expanded="open" aria-controls="menu" aria-label="Menu" class="logo-btn relative size-12 cursor-pointer">
        <svg viewBox="0 0 288 288" class="size-full fill-tangerine" aria-hidden="true">
          <polygon points="60 51 98 70 98 222 61 241" />
          <polygon v-for="(p, b) in points" :key="b" :points="p" />
        </svg>
      </button>
      <!-- Petunjuk yang bisa diklik: di Beranda di kanan logo, di halaman lain pindah ke bawah logo. Hilang setelah klik pertama -->
      <Transition name="fade">
        <button v-show="!seen && home" type="button" @click="toggle" tabindex="-1" aria-hidden="true"
          class="absolute left-full top-1/2 ml-3 -translate-y-1/2 cursor-pointer whitespace-nowrap py-2 hover:underline underline-offset-4">
          <span class="hint flex items-center gap-2 text-xs font-medium tracking-wide text-white"><svg viewBox="0 0 9 7" class="pixel-arrow" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 0h1v1H3zM2 1h2v1H2zM1 2h3v1H1zM0 3h9v1H0zM1 4h3v1H1zM2 5h2v1H2zM3 6h1v1H3z"/></svg>Click to expand Navigation</span>
        </button>
      </Transition>
      <Transition name="fade">
        <button v-show="!seen && !home" type="button" @click="toggle" tabindex="-1" aria-hidden="true"
          class="absolute left-0 top-full mt-1 cursor-pointer whitespace-nowrap py-2 hover:underline underline-offset-4">
          <span class="hint flex items-center gap-2 text-xs font-medium tracking-wide text-white"><svg viewBox="0 0 7 9" class="pixel-arrow pixel-arrow-up" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 3h1v1H0zM1 2h1v2H1zM2 1h1v3H2zM3 0h1v9H3zM4 1h1v3H4zM5 2h1v2H5zM6 3h1v1H6z"/></svg>Click</span>
        </button>
      </Transition>
    </div>
    <nav id="menu" class="menu glass pointer-events-auto w-fit max-w-full overflow-x-auto p-2 [scrollbar-width:none] xl:overflow-visible" :class="{ open }" :inert="!open" aria-label="Menu utama">
      <ul class="grid grid-cols-[repeat(4,auto)] gap-y-1 xl:flex xl:items-center">
        <li v-for="(s, i) in sections" :key="s.id" :style="{ '--i': i }">
          <a :href="'#' + s.id" :data-nav="s.id" :aria-current="activeSection === s.id ? 'true' : 'false'" :ref="(el) => setFirst(el, i)"
            class="navlink title-4 flex w-full items-center justify-center gap-2 whitespace-nowrap px-1 py-2 text-xs sm:px-3 sm:text-sm xl:px-2 2xl:px-4">{{ s.short }}</a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.logo-btn { transition: transform 0.15s ease; }
.logo-btn:hover { transform: scale(1.08); }
.logo-btn:active { transform: scale(0.9); }

@media (prefers-reduced-motion: reduce) {
  .logo-btn { transition: none; }
}
</style>
