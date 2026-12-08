<template>
  <section class="hero">
    <div class="ghp-container hero__inner">
      <div class="hero__card">
        <img class="hero__logo" src="@/assets/images/BilderLars/1548x1026.png" alt="The Guitar Hearts Project – Mit jeder Gitarre ein Lächeln" />
        <div class="hero__text">
          <h1 class="hero__title">Mit jeder Gitarre ein Lächeln</h1>
          <p class="hero__lead">Wir spenden Gitarren, Bässe und Equipment an diejenigen, die es sich sonst nicht ermöglichen können.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Slider"
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  background-image:
    linear-gradient(100deg, rgba(0, 0, 0, .45) 0%, rgba(0, 0, 0, .15) 55%, rgba(0, 0, 0, 0) 100%),
    url("@/assets/images/background-img-min-min(1).jpeg");
  background-size: cover;
  background-position: center 50%;
}
.hero__inner {
  padding-block: 6rem 5rem;
}
.hero__card {
  display: flex;
  align-items: center;
  gap: clamp(1rem, 3vw, 2.5rem);
  max-width: 50rem;
  padding: clamp(1.5rem, 3.5vw, 2.75rem);
  background: rgba(255, 255, 255, .9);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border-radius: var(--ghp-radius);
  box-shadow: 0 30px 80px rgba(0, 0, 0, .3);
  text-align: left;
}
.hero__logo {
  flex: 0 0 auto;
  width: clamp(9rem, 18vw, 15rem);
  height: auto;
}
.hero__title {
  font-size: clamp(1.9rem, 1.2rem + 2.6vw, 3.25rem);
  margin-bottom: .75rem;
}
.hero__lead {
  font-size: clamp(1.05rem, .95rem + .45vw, 1.35rem);
  color: var(--ghp-text);
  margin: 0;
}

@media (max-width: 767.98px) {
  .hero__card {
    flex-direction: column;
    text-align: center;
  }
  .hero__logo {
    width: min(14rem, 70%);
  }
}
</style>
