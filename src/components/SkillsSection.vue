<script setup>
import { skillGlows, skills } from '../data/portfolio';

const groups = Object.entries(skills);
const lastIndex = groups.length - 1;
</script>

<template>
  <section id="keahlian" data-section class="section">
    <i class="pxl pxl-d right-[7%] top-10 hidden sm:block" aria-hidden="true"></i>
    <i class="pxl pxl-a left-[2%] bottom-10 hidden lg:block" aria-hidden="true"></i>
    <h2 class="heading-2">Keahlian</h2>
    <!-- Urutan kartu: UI/UX, Web | QA, Database | Soft skills di tengah kolom kanan (lg).
         Ornamen pixel oranye glow di sisi kanan tiap kartu: 2 spot per kartu (lihat skillGlows di data/portfolio.js). -->
    <div class="mt-12 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="([group, items], idx) in groups" :key="group" data-card class="glass p-6 sm:pr-[96px]"
        :class="idx === lastIndex ? 'sm:col-span-2 sm:min-h-[238px] lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-center' : 'sm:min-h-[208px]'">
        <h3 class="heading-6">{{ group }}</h3>
        <ul class="body-6 mt-4 flex flex-col gap-2 text-ice/80"><li v-for="s in items" :key="s">{{ s }}</li></ul>
        <i v-for="([shape, pos], k) in skillGlows[idx] ?? []" :key="k" class="pxg hidden sm:block" :class="[shape, pos]" aria-hidden="true"></i>
      </div>
    </div>
  </section>
</template>
