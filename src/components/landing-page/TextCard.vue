<template>
  <article class="text-card">
    <div class="text-card__image">
      <img :src="textCardImgSource" :alt="textCardImgAlt || ''" loading="lazy" />
    </div>
    <div class="text-card__body">
      <h3 class="text-card__title">
        <span class="first-word">{{ textCardFirstWord }}</span>
        {{ textCardTitle }}
      </h3>
      <div class="text-card__text">
        <slot />
      </div>
      <div v-if="$slots.action" class="text-card__action">
        <slot name="action" />
      </div>
    </div>
  </article>
</template>

<script>
export default {
  name: "TextCard",
  props: ['textCardFirstWord', 'textCardTitle', 'textCardImgSource', 'textCardImgAlt']
}
</script>

<style scoped>
.text-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--ghp-surface);
  border-radius: var(--ghp-radius);
  box-shadow: var(--ghp-shadow);
  overflow: hidden;
  text-align: left;
}
.text-card__image {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--ghp-surface-alt);
}
.text-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.text-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: clamp(1.5rem, 3vw, 2.25rem);
}
.text-card__title {
  font-size: clamp(1.3rem, 1.05rem + .9vw, 1.65rem);
  margin-bottom: 1rem;
}
.text-card__text {
  flex: 1;
}
.text-card__action {
  margin-top: 1.5rem;
}
</style>
