<template>
  <Transition name="social">
    <nav v-show="visible" class="social-float" aria-label="Soziale Netzwerke">
      <a
          v-for="link in socialLinks"
          :key="link.name"
          :href="link.url"
          target="_blank"
          rel="noopener"
          class="social-float__link"
          :style="{ backgroundColor: link.color }"
          :aria-label="link.name"
          :title="link.name"
      >
        <font-awesome-icon :icon="link.icon" />
      </a>
    </nav>
  </Transition>
</template>

<script>
import { socialLinks } from "@/config/site";

export default {
  name: "SocialLinks",
  data() {
    return {
      socialLinks,
      footerVisible: false,
      pastHero: false,
      isSmallScreen: false
    }
  },
  computed: {
    // auf Smartphones würden die Buttons die Hero-Karte verdecken – dort erst nach dem Hero einblenden
    visible() {
      return !this.footerVisible && (!this.isSmallScreen || this.pastHero || this.$route.name !== 'Home');
    }
  },
  mounted() {
    this.mediaQuery = window.matchMedia('(max-width: 767.98px)');
    this.isSmallScreen = this.mediaQuery.matches;
    this.onMediaChange = (event) => { this.isSmallScreen = event.matches; };
    this.mediaQuery.addEventListener('change', this.onMediaChange);
    this.onScroll = () => { this.pastHero = window.scrollY > window.innerHeight * 0.6; };
    this.onScroll();
    window.addEventListener('scroll', this.onScroll, { passive: true });

    this.$nextTick(() => {
      const footer = document.querySelector('.site-footer');
      if (!footer || !('IntersectionObserver' in window)) return;
      // ausblenden, sobald der Footer ins Bild kommt – dort gibt es die Links ebenfalls
      this.observer = new IntersectionObserver(([entry]) => {
        this.footerVisible = entry.isIntersecting;
      });
      this.observer.observe(footer);
    });
  },
  unmounted() {
    this.observer?.disconnect();
    this.mediaQuery.removeEventListener('change', this.onMediaChange);
    window.removeEventListener('scroll', this.onScroll);
  }
}
</script>

<style scoped>
.social-float {
  position: fixed;
  right: clamp(.75rem, 2vw, 1.5rem);
  bottom: clamp(1rem, 3vw, 2rem);
  z-index: 1020;
  display: flex;
  flex-direction: column;
  gap: .6rem;
}
.social-float__link {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  color: #fff;
  font-size: 1.35rem;
  box-shadow: 0 6px 18px rgba(0, 0, 0, .25);
  transition: transform .2s ease, box-shadow .2s ease;
}
.social-float__link:hover {
  color: #fff;
  transform: translateY(-2px) scale(1.06);
  box-shadow: 0 10px 24px rgba(0, 0, 0, .3);
}
.social-enter-active,
.social-leave-active {
  transition: opacity .25s ease, transform .25s ease;
}
.social-enter-from,
.social-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
@media (max-width: 575.98px) {
  .social-float__link {
    width: 2.6rem;
    height: 2.6rem;
    font-size: 1.15rem;
  }
}
</style>
