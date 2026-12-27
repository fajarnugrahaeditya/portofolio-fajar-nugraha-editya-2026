<script setup>
import { ref } from 'vue';

defineProps({ cert: { type: Object, required: true }, index: { type: Number, required: true } });

const open = ref(false);
const toggle = () => { if (!window.getSelection().toString()) open.value = !open.value; };
</script>

<template>
  <article data-card @click="toggle" class="glass cursor-pointer p-3 transition-colors duration-300 hover:bg-ice/15">
    <img :src="'/images/' + cert.img" :alt="'Sertifikat ' + cert.name" loading="lazy" data-zoom :data-zoom-group="'sertifikat-' + index" tabindex="0" role="button" aria-haspopup="dialog" class="cursor-zoom-in block aspect-[7/5] w-full rounded-sm bg-deep object-contain">
    <div class="mt-4 flex items-start justify-between gap-3 px-3">
      <h3 class="heading-6 sm:min-h-[2lh]">{{ cert.name }}</h3>
      <button type="button" @click.stop="open = !open" :aria-expanded="open" :aria-controls="'cert-more-' + index" :aria-label="(open ? 'Tutup detail ' : 'Lihat detail ') + cert.name" class="glass grid size-10 shrink-0 place-items-center transition duration-300"><svg viewBox="0 0 24 24" class="size-5 transition-transform duration-500" :class="{ 'rotate-180': open }" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 6 5 5 5-5"/><path d="m7 13 5 5 5-5"/></svg></button>
    </div>
    <p class="body-6 mx-3 mt-2 mb-3 text-ice/70 sm:min-h-[3lh] lg:min-h-[2lh]">{{ cert.desc }}</p>
    <div :id="'cert-more-' + index" class="more" :class="{ open }" :inert="!open">
      <div>
        <div class="body-6 mx-3 flex flex-col gap-4 border-t border-sand/20 pb-3 pt-4 text-ice/80">
          <p>{{ cert.long }}</p>
          <div v-if="cert.label">
            <p class="title-4 text-ice">{{ cert.label }}</p>
            <ul class="mt-2 flex list-disc flex-col gap-2 pl-6"><li v-for="t in cert.list" :key="t">{{ t }}</li></ul>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
