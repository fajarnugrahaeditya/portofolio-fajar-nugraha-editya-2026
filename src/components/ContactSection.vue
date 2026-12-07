<script setup>
import { contact } from '../data/portfolio';
</script>

<template>
  <section id="kontak" data-section class="section alt text-center">
    <i class="pxl pxl-c left-[10%] top-8 hidden sm:block" aria-hidden="true"></i>
    <i class="pxl pxl-d right-[12%] top-8 hidden sm:block" aria-hidden="true"></i>
    <i class="pxl pxl-b left-[26%] bottom-8 hidden sm:block" aria-hidden="true"></i>
    <div data-reveal>
      <div class="ribbon -mx-6 px-6 py-12 sm:-mx-12 sm:py-16 lg:-mx-24">
        <h2 class="heading-2 mx-auto max-w-2xl">Mari terhubung untuk berdiskusi lebih lanjut.</h2>
      </div>
      <a :href="'mailto:' + contact.email" class="btn mt-10">Kirim email ke Fajar</a>
      <div class="mt-6 flex justify-center gap-3">
        <a :href="contact.linkedin" target="_blank" rel="noopener" class="glass title-4 px-4 py-2">LinkedIn</a>
        <a :href="contact.github" target="_blank" rel="noopener" class="glass title-4 px-4 py-2">GitHub</a>
      </div>
    </div>
  </section>
</template>
