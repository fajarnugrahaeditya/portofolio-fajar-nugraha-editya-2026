import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { animate, inView, hover, stagger } from 'motion';
import { activeSection, smooth } from './state';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lenis: smooth scroll, disinkronkan dengan ScrollTrigger lewat ticker GSAP
export function initSmoothScroll() {
  if (reduce) return;
  const lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  smooth.lenis = lenis;
}

const watch = (selector, opts, cb) => {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => cb(e, io)), opts);
  document.querySelectorAll(selector).forEach((el) => io.observe(el));
};

// Bar indikator dan menu mengikuti section yang sedang di tengah layar
function trackSections() {
  watch('section[data-section]', { rootMargin: '-45% 0px -45% 0px' }, (e) => {
    if (e.isIntersecting) activeSection.value = e.target.id;
  });
}

// Reveal sekali per elemen, lalu berhenti diamati
function revealOnce() {
  watch('[data-reveal]', { threshold: 0.15 }, (e, io) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}

// Foto bertanda data-zoom dibuka di pratinjau. Klik foto tidak ikut membuka atau menutup card.
function zoomImages() {
  const zoom = (img) => {
    const g = img.dataset.zoomGroup;
    const list = g ? [...document.querySelectorAll(`img[data-zoom-group="${g}"]`)] : [img];
    const items = list.map((el) => ({ src: el.currentSrc || el.src, alt: el.alt }));
    window.dispatchEvent(new CustomEvent('lightbox', { detail: { items, index: list.indexOf(img) } }));
  };
  document.addEventListener('click', (e) => {
    const img = e.target.closest('img[data-zoom]');
    if (!img) return;
    e.stopPropagation();
    zoom(img);
  }, true);
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('img[data-zoom]')) {
      e.preventDefault();
      zoom(e.target);
    }
  });
}

// GSAP + ScrollTrigger: judul section muncul per kata saat di-scroll, tagline menyala per kata mengikuti scroll
const splitWords = (el) => {
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  const words = text.split(' ');
  el.setAttribute('aria-label', text);
  el.textContent = '';
  return words.map((w, i) => {
    const s = document.createElement('span');
    s.className = 'inline-block';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = w;
    el.append(s, i < words.length - 1 ? ' ' : '');
    return s;
  });
};

function scrollText() {
  document.querySelectorAll('main h2.heading-2').forEach((h) => {
    gsap.from(splitWords(h), {
      opacity: 0, y: 32, duration: 0.8, ease: 'power3.out', stagger: 0.06,
      scrollTrigger: { trigger: h, start: 'top 85%', once: true },
    });
  });
  const tag = document.querySelector('p.heading-2 .word')?.parentElement;
  if (tag) {
    gsap.fromTo(tag.querySelectorAll('.word'), { opacity: 0.3 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: tag, start: 'top 80%', end: 'bottom 50%', scrub: true },
    });
  }
  const refresh = () => ScrollTrigger.refresh();
  if (document.readyState === 'complete') refresh();
  else window.addEventListener('load', refresh);
}

// Motion: card masuk bergantian per grup saat terlihat, dan terangkat halus saat di-hover
function cardMotion() {
  const ease = [0.22, 1, 0.36, 1];
  const groups = new Map();
  document.querySelectorAll('[data-card]').forEach((c) => {
    c.style.opacity = '0';
    groups.set(c.parentElement, [...(groups.get(c.parentElement) ?? []), c]);
  });
  groups.forEach((cards, parent) => {
    const stop = inView(parent, () => {
      animate(cards, { opacity: [0, 1], y: [32, 0] }, { duration: 0.7, ease, delay: stagger(0.1) });
      stop();
    }, { amount: 0.15 });
  });
  hover('[data-card]', (el) => {
    animate(el, { y: -4 }, { duration: 0.3, ease });
    return () => animate(el, { y: 0 }, { duration: 0.3, ease });
  });
}

// Panggil sekali setelah seluruh halaman selesai dirender oleh Vue
export function initAnimations() {
  trackSections();
  revealOnce();
  zoomImages();
  if (!reduce) {
    scrollText();
    cardMotion();
  }
}
