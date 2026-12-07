<script setup>
import { qa } from '../data/portfolio';
import QaCard from './QaCard.vue';
</script>

<template>
  <section id="qa" data-section class="section alt">
    <i class="pxl pxl-c left-[3%] top-8 hidden sm:block" aria-hidden="true"></i>
    <h2 class="heading-2">Quality Assurance</h2>
    <p class="body-3 mt-4 max-w-2xl text-ice/80" data-reveal>{{ qa.intro }}</p>
    <div class="mt-12 grid items-start gap-4 md:grid-cols-2">
      <QaCard v-for="(item, k) in qa.items" :key="item.code" :item="item" :index="k" />
    </div>
  </section>
</template>
