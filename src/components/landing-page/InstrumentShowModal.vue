<template>
  <!-- Teleport: das Modal muss direkt im <body> liegen, sonst verdeckt es der Bootstrap-Hintergrund -->
  <Teleport to="body">
    <div class="modal fade instrument-modal" id="showInstrument" tabindex="-1" aria-labelledby="showInstrumentTitle" aria-hidden="true">
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content">
          <button type="button" class="instrument-modal__close" data-bs-dismiss="modal" aria-label="Schließen">
            <font-awesome-icon icon="xmark" />
          </button>
          <div class="instrument-modal__media">
            <img v-if="instrumentDetail.instrumentImage" :src="instrumentDetail.instrumentImage" :alt="instrumentDetail.instrumentTitle" />
          </div>
          <div class="instrument-modal__info">
            <div>
              <h2 id="showInstrumentTitle" class="instrument-modal__title">{{ instrumentDetail.instrumentTitle }}</h2>
              <p class="instrument-modal__donator">Gespendet von <strong>{{ instrumentDetail.donator }}</strong></p>
            </div>
            <span class="instrument-modal__status" :class="instrumentDetail.taken ? 'is-taken' : 'is-available'">
              {{ instrumentDetail.taken ? 'Vergeben' : 'Verfügbar' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script>
export default {
  name: "InstrumentShowModal",
  props: ['instrumentDetail']
}
</script>

<style scoped>
.instrument-modal__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 2;
  width: 2.75rem;
  height: 2.75rem;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, .92);
  color: var(--ghp-ink);
  font-size: 1.2rem;
  box-shadow: 0 4px 14px rgba(0, 0, 0, .2);
  cursor: pointer;
}
.instrument-modal__close:hover {
  background: var(--ghp-red);
  color: #fff;
}
.instrument-modal__media {
  display: flex;
  justify-content: center;
  background: #111;
}
.instrument-modal__media img {
  display: block;
  max-width: 100%;
  max-height: 72vh;
  object-fit: contain;
}
.instrument-modal__info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  text-align: left;
}
.instrument-modal__title {
  font-size: 1.35rem;
  margin: 0 0 .2rem;
}
.instrument-modal__donator {
  margin: 0;
  color: var(--ghp-muted);
}
.instrument-modal__status {
  flex-shrink: 0;
  padding: .25rem .8rem;
  border-radius: 999px;
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: .04em;
  text-transform: uppercase;
}
.instrument-modal__status.is-available {
  background: #e7f6ec;
  color: #1e7a3c;
}
.instrument-modal__status.is-taken {
  background: var(--ghp-red-soft);
  color: var(--ghp-red-dark);
}
</style>
