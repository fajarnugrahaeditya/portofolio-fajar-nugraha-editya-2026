<script setup>
import { overview } from '../data/portfolio';
</script>

<template>
  <section id="daftar-proyek" data-section class="section alt">
    <i class="pxl pxl-b right-[8%] top-12 hidden sm:block" aria-hidden="true"></i>
    <h2 class="heading-2">Daftar proyek</h2>
    <p class="body-3 mt-4 max-w-2xl text-ice/80" data-reveal>{{ overview.intro }}</p>
    <div class="mt-12 grid gap-4 lg:grid-cols-3">
      <article v-for="(o, i) in overview.items" :key="o.id" data-card class="glass flex flex-col p-6">
        <p class="caption-3 text-tangerine">{{ String(i + 1).padStart(2, '0') }} · {{ o.kind }}</p>
        <h3 class="heading-5 mt-3">{{ o.title }}</h3>
        <p class="title-4 mt-1 text-ice/70">{{ o.type }}</p>
        <p class="body-6 mt-4 text-ice/80">{{ o.summary }}</p>
        <div class="mt-6 border-t border-sand/20 pt-4">
          <p class="title-4">Cakupan pekerjaan</p>
          <ul class="caption-3 mt-3 flex flex-wrap gap-2"><li v-for="t in o.scope" :key="t" class="glass px-3 py-2">{{ t }}</li></ul>
          <p class="body-6 mt-4 text-ice/80">{{ o.tech }}</p>
        </div>
        <div class="mt-auto pt-6">
          <a :href="'#' + o.id" class="glass title-4 inline-flex items-center gap-2 px-4 py-2">Lihat detail proyek ↓</a>
        </div>
      </article>
    </div>
  </section>
</template>
