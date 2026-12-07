<script setup>
import { about, roles, tagline } from '../data/portfolio';

const words = tagline.split(' ');
</script>

<template>
  <section id="tentang" data-section class="section">
    <i class="pxl pxl-c right-[9%] top-10 hidden sm:block" aria-hidden="true"></i>
    <i class="pxl pxl-e left-[2%] top-[46%] hidden lg:block" aria-hidden="true"></i>
    <div class="grid items-center gap-12 md:grid-cols-[1fr_2fr]" data-reveal>
      <figure class="w-full max-w-xs">
        <img :src="'/images/' + about.photo" alt="Foto profil" class="block h-auto w-full">
        <figcaption class="glass heading-6 relative z-10 -mt-6 block px-6 py-3 text-center">{{ about.name }}</figcaption>
      </figure>
      <div>
        <h2 class="heading-2">Tentang saya</h2>
        <p class="body-3 mt-6 max-w-2xl text-ice/80">{{ about.text }}</p>
        <ul class="glass caption-3 mt-6 grid w-fit max-w-full grid-cols-3">
          <li v-for="t in about.interests" :key="t" class="flex items-center justify-center border-sand/20 px-5 py-3 text-center even:border-l [&:nth-last-child(-n+2)]:border-b-0 border-b sm:border-b-0 sm:border-l sm:first:border-l-0">{{ t }}</li>
        </ul>
      </div>
    </div>
    <!-- Pita role yang saya incar: scroll horizontal tanpa henti -->
    <div class="ribbon -mx-6 mt-16 overflow-hidden py-4 sm:-mx-12 lg:-mx-24" role="group" :aria-label="'Role yang saya incar: ' + roles.join(', ')">
      <div class="marquee" aria-hidden="true">
        <div v-for="g in 2" :key="g" class="marquee-group">
          <template v-for="r in 4" :key="r">
            <template v-for="role in roles" :key="role">
              <span class="whitespace-nowrap px-8 text-base font-semibold sm:text-lg">{{ role }}</span><i class="dot-px"></i>
            </template>
          </template>
        </div>
      </div>
    </div>
    <p class="heading-2 mt-14 max-w-4xl pb-8 text-2xl sm:text-3xl lg:text-4xl" :aria-label="tagline">
      <template v-for="(w, i) in words" :key="i"><span class="word" aria-hidden="true">{{ w }}</span>{{ ' ' }}</template>
    </p>
  </section>
</template>
