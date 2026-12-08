<template>
  <section class="page-hero">
    <div class="ghp-container">
      <h1 class="page-hero__title">{{ sliderSmallTitle }}</h1>
    </div>
  </section>
</template>

<script>
export default {
  name: "SliderSmall",
  props: [
      'sliderSmallTitle'
  ]
}
</script>

<style scoped>
.page-hero {
  display: flex;
  align-items: flex-end;
  min-height: clamp(16rem, 38vh, 24rem);
  padding-block: 7rem 2.5rem;
  background-image:
    linear-gradient(0deg, rgba(0, 0, 0, .65) 0%, rgba(0, 0, 0, .2) 70%),
    url("@/assets/images/background-img-min-min(1).jpeg");
  background-size: cover;
  background-position: center 45%;
  text-align: left;
}
.page-hero__title {
  color: #fff;
  font-size: clamp(2rem, 1.3rem + 2.5vw, 3.25rem);
  margin: 0;
  text-shadow: 0 2px 16px rgba(0, 0, 0, .35);
}
</style>
