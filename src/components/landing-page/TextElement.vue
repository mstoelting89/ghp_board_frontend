<template>
  <div class="text-element">
    <h2 class="text-element__title ghp-title">
      <span class="first-word">{{ textElementFirstWord }}</span>
      {{ textElementTitle }}
    </h2>
    <div class="text-element__text ghp-lead">
      <slot />
    </div>
    <div v-if="$slots.action" class="text-element__action">
      <slot name="action" />
    </div>
  </div>
</template>

<script>
export default {
  name: "TextElement",
  props: ['textElementFirstWord', 'textElementTitle']
}
</script>

<style scoped>
.text-element {
  max-width: 48rem;
  margin-inline: auto;
  text-align: center;
}
.text-element__title {
  margin-bottom: 1.5rem;
}
.text-element__text :deep(p:last-child) {
  margin-bottom: 0;
}
.text-element__action {
  margin-top: 2rem;
}
</style>
