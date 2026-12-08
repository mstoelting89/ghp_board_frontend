<template>
  <div class="intro">
    <h2 class="intro__title ghp-title">
      <span class="first-word">{{ introTextFirstWord }}</span>
      <span class="intro__title-rest">{{ introTextTitle }}</span>
    </h2>
    <div class="intro__text ghp-lead">
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: "IntroText",
  props: ['introTextFirstWord', 'introTextTitle']
}
</script>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(1.5rem, 5vw, 5rem);
  align-items: start;
  text-align: left;
}
.intro__title .first-word,
.intro__title-rest {
  display: block;
}
.intro__title-rest {
  font-weight: 400;
}
.intro__text :deep(p:last-child) {
  margin-bottom: 0;
}
@media (max-width: 991.98px) {
  .intro {
    grid-template-columns: 1fr;
  }
}
</style>
