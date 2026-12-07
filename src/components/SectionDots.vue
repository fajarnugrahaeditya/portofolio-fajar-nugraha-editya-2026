<script setup>
import { sections } from '../data/portfolio';
import { activeSection } from '../lib/state';
</script>

<template>
  <!-- Bar indikator halaman, dibuat otomatis dari daftar section -->
  <nav aria-label="Bagian halaman" class="fixed right-3 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-[5px]">
    <a v-for="s in sections" :key="s.id" :href="'#' + s.id" :data-dot="s.id" :aria-current="activeSection === s.id ? 'true' : 'false'"
      :aria-label="'Ke bagian ' + s.label" class="group relative flex w-10 items-center justify-center">
      <span class="bar"></span><span class="tip glass">{{ s.label }}</span>
    </a>
  </nav>
</template>
