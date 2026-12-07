<script setup>
import { about, hero } from '../data/portfolio';
</script>

<template>
  <section id="beranda" data-section class="section relative flex min-h-screen items-start">
    <i class="pxl pxl-b right-[16%] top-28 hidden sm:block" aria-hidden="true"></i>
    <i class="pxl pxl-a left-[3%] bottom-16 hidden sm:block" aria-hidden="true"></i>
    <i class="pxl pxl-c left-[46%] bottom-10" aria-hidden="true"></i>
    <!-- Bulatan oranye: setengah di pojok kanan bawah Beranda, setengah menyambung ke pojok kanan atas Tentang -->
    <div class="glow -right-32 bottom-0 -z-10 size-140 translate-y-1/2 sm:-right-48 sm:size-190 lg:-right-60 lg:size-240" aria-hidden="true"></div>
    <div class="relative w-full pt-16 lg:pt-12" data-reveal>
      <div class="flex flex-wrap items-center gap-3">
        <span class="glass px-3 py-2 text-sm font-semibold">{{ hero.period }}</span>
        <p class="text-sm font-semibold uppercase tracking-widest text-ice/70">{{ hero.eyebrow }}</p>
      </div>
      <h1 class="heading-1 mt-4 whitespace-nowrap text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{{ about.name }}</h1>
      <p class="mt-3 text-xl font-semibold text-ice sm:text-2xl lg:text-3xl">{{ hero.line1 }}<br class="hidden lg:block"> {{ hero.line2 }}</p>
      <p class="body-6 mt-4 max-w-xl text-ice/80">{{ hero.sub }}</p>
      <a href="#daftar-proyek" class="btn mt-6">{{ hero.cta }}</a>
    </div>
  </section>
</template>
