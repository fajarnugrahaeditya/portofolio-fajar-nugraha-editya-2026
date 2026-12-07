import { ref } from 'vue';

// Section yang sedang di tengah layar. Dipakai menu, bar indikator kanan, dan petunjuk logo.
export const activeSection = ref('beranda');

// Lenis (smooth scroll) disimpan di sini supaya lightbox bisa menghentikan dan menyalakannya lagi.
export const smooth = { lenis: null };
