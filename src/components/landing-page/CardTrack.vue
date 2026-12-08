<template>
  <div class="card-track">
    <div class="ghp-section-header">
      <div>
        <slot name="header" />
      </div>
      <div v-if="canPrev || canNext" class="card-track__nav">
        <button type="button" class="ghp-icon-btn" :disabled="!canPrev" :aria-label="`${label}: zurück`" @click="scroll(-1)">
          <font-awesome-icon icon="chevron-left" />
        </button>
        <button type="button" class="ghp-icon-btn" :disabled="!canNext" :aria-label="`${label}: weiter`" @click="scroll(1)">
          <font-awesome-icon icon="chevron-right" />
        </button>
      </div>
    </div>
    <div ref="track" class="ghp-track" role="list" :aria-label="label" @scroll.passive="update">
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: "CardTrack",
  props: {
    label: { type: String, required: true },
    // Anzahl der Einträge – sobald sie sich ändert, werden die Pfeile neu berechnet
    count: { type: Number, default: 0 }
  },
  data() {
    return {
      canPrev: false,
      canNext: false
    }
  },
  watch: {
    count() {
      this.$nextTick(this.update);
    }
  },
  mounted() {
    this.update();
    this.resizeObserver = new ResizeObserver(() => this.update());
    this.resizeObserver.observe(this.$refs.track);
  },
  unmounted() {
    this.resizeObserver?.disconnect();
  },
  methods: {
    update() {
      const track = this.$refs.track;
      if (!track) return;
      this.canPrev = track.scrollLeft > 4;
      this.canNext = track.scrollLeft + track.clientWidth < track.scrollWidth - 4;
    },
    scroll(direction) {
      const track = this.$refs.track;
      track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: 'smooth' });
    }
  }
}
</script>

<style scoped>
.card-track__nav {
  display: flex;
  gap: .5rem;
  flex-shrink: 0;
}
@media (hover: none) and (max-width: 767.98px) {
  /* auf Touch-Geräten wird gewischt */
  .card-track__nav {
    display: none;
  }
}
</style>
