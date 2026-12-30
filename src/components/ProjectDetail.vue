<script setup>
import { computed } from 'vue';

// index = urutan proyek (mulai 0). Proyek urutan genap (index ganjil) memakai latar "alt".
const props = defineProps({
  id: { type: String, required: true },
  project: { type: Object, required: true },
  index: { type: Number, required: true },
});

const even = computed(() => props.index % 2 === 1);
const portrait = computed(() => props.project.orientation === 'portrait');
const galleries = computed(() => props.project.galleries ?? [[null, props.project.images]]);

// Satu gambar langsung tampil besar; lebih dari satu tampil sebagai grid dulu
function openDiagram([label, files]) {
  const grid = Array.isArray(files);
  const list = grid ? files : [[`${label} ${props.project.title}`, files]];
  const items = list.map(([alt, file]) => ({ src: '/images/' + file, alt }));
  window.dispatchEvent(new CustomEvent('lightbox', { detail: { items, index: 0, grid } }));
}
</script>

<template>
  <section :id="id" data-section class="section" :class="{ alt: even }">
    <i class="pxl top-10 hidden sm:block" :class="even ? 'pxl-d left-[2%]' : 'pxl-a right-[7%]'" aria-hidden="true"></i>
    <div class="grid items-start gap-12 lg:grid-cols-2" data-reveal>
      <div>
        <p class="caption-3 uppercase tracking-widest text-tangerine">{{ project.eyebrow }}</p>
        <h2 class="heading-2 mt-3 max-w-2xl">{{ project.title }}</h2>
        <p class="title-4 mt-3 text-ice/70">{{ project.status }}</p>
        <p class="body-3 mt-8 whitespace-pre-line text-ice/80">{{ project.summary }}</p>

        <!-- Cakupan (judul diatur lewat pointsTitle di data) -->
        <div v-if="project.points?.length" class="mt-8">
          <h3 v-if="project.pointsTitle" class="caption-3 uppercase tracking-widest text-tangerine">
            {{ project.pointsTitle }}
          </h3>
          <ul
            class="body-6 flex list-disc flex-col gap-2 pl-6 text-ice/80"
            :class="project.pointsTitle ? 'mt-4' : 'mt-6'"
          >
            <li v-for="item in project.points" :key="item">{{ item }}</li>
          </ul>
        </div>

        <p v-if="project.teamProcess" class="body-3 mt-6 whitespace-pre-line text-ice/80">{{ project.teamProcess }}</p>

        <!-- Alur berurutan (judul diatur lewat flowTitle di data) -->
        <div v-if="project.flow?.length" class="mt-8">
          <h3 v-if="project.flowTitle" class="caption-3 uppercase tracking-widest text-tangerine">
            {{ project.flowTitle }}
          </h3>
          <ol
            class="body-6 flex list-decimal flex-col gap-2 pl-6 text-ice/80"
            :class="project.flowTitle ? 'mt-4' : 'mt-6'"
          >
            <li v-for="step in project.flow" :key="step">{{ step }}</li>
          </ol>
        </div>

        <!-- Peran dan Kontribusi Saya -->
        <div v-if="project.contributions" class="mt-8">
          <h3 class="caption-3 uppercase tracking-widest text-tangerine">
            Peran dan Kontribusi Saya
          </h3>
          <ul class="body-6 mt-4 flex list-disc flex-col gap-3 pl-6 text-ice/80">
            <li v-for="item in project.contributions" :key="item">
              {{ item }}
            </li>
          </ul>
        </div>

        <div class="mt-6 w-fit max-w-full bg-deep/70 px-5 py-4">
          <p class="caption-3 uppercase tracking-widest text-ice/60">Teknologi dan tools</p>
          <ul class="body-5 mt-3 flex flex-wrap gap-x-6 gap-y-2 text-ice">
            <li v-for="t in project.stack" :key="t" class="flex items-center gap-2">
              <span class="size-1.5 shrink-0 bg-tangerine" aria-hidden="true"></span>{{ t }}
            </li>
          </ul>
        </div>

        <p v-if="project.linksTitle" class="caption-3 mt-6 uppercase tracking-widest text-tangerine">{{ project.linksTitle }}</p>
        <div v-if="project.links?.length" class="flex gap-3" :class="project.linksTitle ? 'mt-3' : 'mt-6'">
          <a
            v-for="[label, url] in project.links"
            :key="label"
            :href="url"
            target="_blank"
            rel="noopener"
            class="glass title-4 px-4 py-2"
          >{{ label }}</a>
        </div>
      </div>

      <div class="flex flex-col gap-8">
        <div v-for="([gTitle, gImages], g) in galleries" :key="g">
          <p v-if="gTitle" class="title-4 mb-3 text-ice/70">{{ gTitle }}</p>
          <div class="grid gap-3" :class="portrait ? 'grid-cols-3' : 'grid-cols-2'">
            <template v-for="(img, k) in gImages" :key="img">
              <div v-if="portrait" class="glass p-2">
                <img
                  :src="'/images/' + img"
                  :alt="`${project.title}, ${gTitle ? gTitle + ', ' : ''}tampilan ${k + 1}`"
                  loading="lazy"
                  data-zoom
                  :data-zoom-group="`proyek-${id}-${g}`"
                  tabindex="0"
                  role="button"
                  aria-haspopup="dialog"
                  class="cursor-zoom-in block h-auto w-full"
                >
              </div>
              <img
                v-else
                :src="'/images/' + img"
                :alt="`${project.title}, ${gTitle ? gTitle + ', ' : ''}tampilan ${k + 1}`"
                loading="lazy"
                data-zoom
                :data-zoom-group="`proyek-${id}-${g}`"
                tabindex="0"
                role="button"
                aria-haspopup="dialog"
                class="cursor-zoom-in glass aspect-video w-full object-cover"
              >
            </template>
          </div>
        </div>

        <div v-if="project.diagrams" class="-mt-2 grid grid-cols-3 gap-3">
          <button v-for="diagram in project.diagrams" :key="diagram[0]" type="button" aria-haspopup="dialog"
            class="glass title-4 cursor-pointer px-2 py-3 text-center" @click="openDiagram(diagram)">{{ diagram[0] }}</button>
        </div>
      </div>
    </div>
  </section>
</template>