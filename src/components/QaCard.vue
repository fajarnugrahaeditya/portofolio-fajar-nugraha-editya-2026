<script setup>
import { ref } from 'vue';

const props = defineProps({ item: { type: Object, required: true }, index: { type: Number, required: true } });

const open = ref(false);
const page = ref(0);
const track = ref(null);
const n = props.item.images.length;

const toggle = () => { if (!window.getSelection().toString()) open.value = !open.value; };
const onScroll = (e) => { page.value = Math.round(e.target.scrollLeft / e.target.clientWidth); };
const slide = (dir) => track.value.scrollBy({ left: dir * track.value.clientWidth });
</script>

<template>
  <article data-card @click="toggle" class="glass cursor-pointer p-6 transition-colors duration-300 hover:bg-ice/15">
    <div class="relative overflow-hidden">
      <div ref="track" @scroll="onScroll" class="flex snap-x snap-mandatory scroll-smooth overflow-x-auto motion-reduce:scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <img v-for="(im, j) in item.images" :key="im" :src="'/images/' + im" :alt="`Lembar pengujian ${item.code}, halaman ${j + 1} dari ${n}`" loading="lazy" data-zoom :data-zoom-group="'qa-' + item.code" tabindex="0" role="button" aria-haspopup="dialog" class="cursor-zoom-in aspect-[3/2] w-full shrink-0 snap-center bg-deep object-contain">
      </div>
      <template v-if="n > 1">
        <Transition name="fade-fast">
          <button v-show="page > 0" type="button" @click.stop="slide(-1)" :aria-label="'Halaman sebelumnya, ' + item.code" class="absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center border border-sand/30 bg-deep/70 text-white backdrop-blur-md transition-colors duration-300 hover:bg-deep/90 left-2"><svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>
        </Transition>
        <Transition name="fade-fast">
          <button v-show="page < n - 1" type="button" @click.stop="slide(1)" :aria-label="'Halaman berikutnya, ' + item.code" class="absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center border border-sand/30 bg-deep/70 text-white backdrop-blur-md transition-colors duration-300 hover:bg-deep/90 right-2"><svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
        </Transition>
        <span class="caption-3 pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 border border-sand/30 bg-deep/70 px-3 py-1 text-white backdrop-blur-md">{{ page + 1 }} / {{ n }}</span>
      </template>
    </div>
    <p class="caption-3 mt-4 text-tangerine">{{ item.code }} · 7 dari 7 lulus · {{ item.date }}</p>
    <div class="mt-2 flex items-start justify-between gap-3">
      <h3 class="heading-6 md:min-h-[2lh]">{{ item.title }}</h3>
      <button type="button" @click.stop="open = !open" :aria-expanded="open" :aria-controls="'qa-more-' + index" :aria-label="(open ? 'Tutup detail ' : 'Lihat detail ') + item.code" class="glass grid size-10 shrink-0 place-items-center transition duration-300"><svg viewBox="0 0 24 24" class="size-5 transition-transform duration-500" :class="{ 'rotate-180': open }" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 6 5 5 5-5"/><path d="m7 13 5 5 5-5"/></svg></button>
    </div>
    <p class="body-6 mt-2 text-ice/70 md:min-h-[3lh] lg:min-h-[2lh]">{{ item.scope }}</p>
    <div :id="'qa-more-' + index" class="more" :class="{ open }" :inert="!open">
      <div>
        <div class="body-6 mt-4 flex flex-col gap-4 border-t border-sand/20 pt-4 text-ice/80">
          <p>{{ item.desc }}</p>
          <div>
            <p class="title-4 text-ice">Cakupan pengujian</p>
            <ul class="mt-2 flex list-disc flex-col gap-2 pl-6"><li v-for="t in item.list" :key="t">{{ t }}</li></ul>
          </div>
          <p class="caption-3 text-tangerine">7 test case · 7 lulus · 0 gagal</p>
        </div>
      </div>
    </div>
  </article>
</template>
