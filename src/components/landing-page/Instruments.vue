<template>
  <CardTrack label="Instrumente" :count="instrumentsArray.length">
    <template #header>
      <span class="ghp-eyebrow">Gespendet &amp; weitergegeben</span>
      <h2 class="ghp-title"><span class="first-word">Guitar</span> Hearts Instrumente</h2>
    </template>

    <div v-if="!loaded" class="instrument-loading" role="status">
      <font-awesome-icon icon="circle-notch" spin /> Instrumente werden geladen …
    </div>

    <article v-for="instrument in instrumentsArray" :key="instrument.id" class="instrument-card" role="listitem">
      <button
          type="button"
          class="instrument-card__button"
          data-bs-toggle="modal"
          data-bs-target="#showInstrument"
          @click="getDetailInstrument(instrument.id)"
      >
        <div class="instrument-card__image" :class="{ 'is-placeholder': !instrument.instrumentImage }">
          <img :src="instrument.instrumentImage || placeholderImage" alt="" loading="lazy" />
          <img v-if="instrument.taken && instrument.instrumentImage" src="@/assets/stempel.png" alt="" class="instrument-card__stamp" />
        </div>
        <div class="instrument-card__body">
          <span class="instrument-card__status" :class="instrument.taken ? 'is-taken' : 'is-available'">
            {{ instrument.taken ? 'Vergeben' : 'Verfügbar' }}
          </span>
          <h3 class="instrument-card__title">{{ instrument.instrumentTitle }}</h3>
          <p class="instrument-card__donator">Gespendet von <strong>{{ instrument.donator }}</strong></p>
        </div>
      </button>
    </article>
  </CardTrack>

  <InstrumentShowModal :instrumentDetail="instrumentDetail" />
</template>

<script>
import { mapState, mapActions } from "pinia";
import { useInstrumentsStore } from "@/stores/instruments";
import InstrumentShowModal from "@/components/landing-page/InstrumentShowModal.vue";
import CardTrack from "@/components/landing-page/CardTrack.vue";
import placeholderImage from "@/assets/images/BilderLars/1428062250527.png";

export default {
  name: "Instruments",
  components: { InstrumentShowModal, CardTrack },
  data() {
    return {
      instrumentDetail: {},
      loaded: false,
      placeholderImage
    }
  },
  computed: {
    ...mapState(useInstrumentsStore, { instrumentsArray: 'instruments' })
  },
  async created() {
    await this.loadInstruments();
    this.loaded = true;
  },
  methods: {
    ...mapActions(useInstrumentsStore, ['loadInstruments']),
    getDetailInstrument(id) {
      this.instrumentDetail = this.instrumentsArray.find(item => item.id === id);
    }
  }
}
</script>

<style scoped>
.instrument-loading {
  display: flex;
  align-items: center;
  gap: .75rem;
  color: var(--ghp-muted);
  padding: 2rem 0;
}
.instrument-card {
  display: flex;
}
.instrument-card__button {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border: 0;
  text-align: left;
  font: inherit;
  color: inherit;
  background: var(--ghp-surface);
  border-radius: var(--ghp-radius);
  box-shadow: var(--ghp-shadow);
  overflow: hidden;
  cursor: zoom-in;
  transition: transform .25s ease, box-shadow .25s ease;
}
.instrument-card__button:hover {
  transform: translateY(-4px);
  box-shadow: var(--ghp-shadow-hover);
}
.instrument-card__image {
  position: relative;
  aspect-ratio: 1;
  background: var(--ghp-surface-alt);
  overflow: hidden;
}
.instrument-card__image > img:first-child {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform .5s ease;
}
.instrument-card__button:hover .instrument-card__image > img:first-child {
  transform: scale(1.04);
}
.instrument-card__image.is-placeholder > img:first-child {
  object-fit: contain;
  padding: 1.5rem;
}
.instrument-card__stamp {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 72%;
  transform: translate(-50%, -50%) rotate(-25deg);
  pointer-events: none;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, .25));
}
.instrument-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.1rem 1.3rem 1.3rem;
}
.instrument-card__status {
  align-self: flex-start;
  padding: .15rem .6rem;
  border-radius: 999px;
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .04em;
  text-transform: uppercase;
  margin-bottom: .6rem;
}
.instrument-card__status.is-available {
  background: #e7f6ec;
  color: #1e7a3c;
}
.instrument-card__status.is-taken {
  background: var(--ghp-red-soft);
  color: var(--ghp-red-dark);
}
.instrument-card__title {
  font-size: 1.1rem;
  margin-bottom: .35rem;
}
.instrument-card__donator {
  font-size: .9rem;
  color: var(--ghp-muted);
  margin: 0;
}
.instrument-card__donator strong {
  color: var(--ghp-text);
  font-weight: 600;
}
</style>
