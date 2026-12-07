<script setup>
import { nextTick, onMounted } from 'vue';
import { projects } from './data/portfolio';
import { initAnimations, initSmoothScroll } from './lib/animations';
import NavMenu from './components/NavMenu.vue';
import SectionDots from './components/SectionDots.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import SkillsSection from './components/SkillsSection.vue';
import ProjectsOverview from './components/ProjectsOverview.vue';
import ProjectDetail from './components/ProjectDetail.vue';
import QaSection from './components/QaSection.vue';
import CertsSection from './components/CertsSection.vue';
import ContactSection from './components/ContactSection.vue';
import ImageLightbox from './components/ImageLightbox.vue';

const projectList = Object.entries(projects);

// Animasi (GSAP, Motion, observer) membaca DOM, jadi dijalankan setelah Vue selesai merender
onMounted(async () => {
  await nextTick();
  initSmoothScroll();
  initAnimations();
});
</script>

<template>
  <a href="#konten" class="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-50 focus:bg-ice focus:px-4 focus:py-2 focus:text-midnight">Lewati ke konten</a>
  <NavMenu />
  <SectionDots />
  <main id="konten" class="relative overflow-x-clip">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ProjectsOverview />
    <ProjectDetail v-for="([id, project], i) in projectList" :key="id" :id="id" :project="project" :index="i" />
    <QaSection />
    <CertsSection />
    <ContactSection />
  </main>
  <footer class="relative z-10 px-6 py-8 text-center body-6 text-ice/60">Fajar Nugraha Editya · Politeknik Negeri Padang</footer>
  <ImageLightbox />
</template>
