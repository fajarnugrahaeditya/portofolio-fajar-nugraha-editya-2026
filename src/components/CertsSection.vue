<script setup>
import { certs } from '../data/portfolio';
import CertCard from './CertCard.vue';
</script>

<template>
  <section id="sertifikat" data-section class="section">
    <i class="pxl pxl-b right-[8%] top-10 hidden sm:block" aria-hidden="true"></i>
    <i class="pxl pxl-e left-[3%] bottom-12 hidden sm:block" aria-hidden="true"></i>
    <h2 class="heading-2">Sertifikat</h2>
    <div class="mt-12 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <CertCard v-for="(cert, k) in certs" :key="cert.name" :cert="cert" :index="k" />
    </div>
  </section>
</template>
