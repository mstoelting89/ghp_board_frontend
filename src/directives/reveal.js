/**
 * v-reveal – blendet Elemente beim Hereinscrollen ein.
 *
 *   <div v-reveal>          von unten
 *   <div v-reveal="'left'">  von links
 *   <div v-reveal="'right'"> von rechts
 *
 * Ersetzt den alten Scroll-Handler: arbeitet mit IntersectionObserver und transform statt
 * left/right-Verschiebung um 1000px – dadurch entsteht kein horizontales Scrollen mehr,
 * und jedes Element wird zuverlässig eingeblendet.
 */
let observer = null;

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  }
  return observer;
}

export default {
  mounted(el, binding) {
    const direction = ['left', 'right'].includes(binding.value) ? binding.value : 'up';
    el.classList.add('reveal', `reveal--${direction}`);

    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }
    getObserver().observe(el);
  },
  unmounted(el) {
    if (observer) observer.unobserve(el);
  },
};
