<template>
  <!-- Teleport: das Modal muss direkt im <body> liegen, sonst verdeckt es der Bootstrap-Hintergrund -->
  <Teleport to="body">
    <div ref="modal" class="modal fade blog-modal" id="showBlog" tabindex="-1" aria-labelledby="showBlogTitle" aria-hidden="true">
      <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable modal-fullscreen-md-down">
        <div class="modal-content">
          <button type="button" class="blog-modal__close" data-bs-dismiss="modal" aria-label="Schließen">
            <font-awesome-icon icon="xmark" />
          </button>

          <div class="modal-body p-0">
            <div v-if="images.length" class="blog-modal__media">
              <div
                  v-for="(image, i) in images"
                  v-show="i === activeImage"
                  :key="image.id"
                  class="blog-modal__slide"
                  :style="{ '--bg': `url('${image.url}')` }"
              >
                <img :src="image.url" :alt="`Bild ${i + 1} zum Beitrag`" />
              </div>
              <template v-if="images.length > 1">
                <button type="button" class="blog-modal__arrow is-prev" aria-label="Vorheriges Bild" @click="step(-1)"><font-awesome-icon icon="chevron-left" /></button>
                <button type="button" class="blog-modal__arrow is-next" aria-label="Nächstes Bild" @click="step(1)"><font-awesome-icon icon="chevron-right" /></button>
                <div class="blog-modal__dots">
                  <button
                      v-for="(image, i) in images"
                      :key="image.id"
                      type="button"
                      :class="{ active: i === activeImage }"
                      :aria-label="`Bild ${i + 1}`"
                      @click="activeImage = i"
                  ></button>
                </div>
              </template>
            </div>

            <article class="blog-modal__article">
              <time class="ghp-eyebrow" :datetime="blogDetail.isoDate">{{ blogDetail.blogDate }}</time>
              <h2 id="showBlogTitle" class="blog-modal__title" v-html="blogDetail.blogTitle"></h2>
              <p v-if="blogDetail.blogAuthor" class="blog-modal__author">von {{ blogDetail.blogAuthor }}</p>
              <div class="blog-modal__text" v-html="blogDetail.blogText"></div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script>
export default {
  name: "BlogShowModal",
  props: ['blogDetail'],
  emits: ['closed'],
  data() {
    return {
      activeImage: 0
    }
  },
  computed: {
    images() {
      return this.blogDetail.blogImages || [];
    }
  },
  watch: {
    blogDetail() {
      this.activeImage = 0;
    }
  },
  mounted() {
    // Inhalt beim Schließen leeren, damit z. B. ein eingebettetes Video stoppt
    this.$refs.modal.addEventListener('hidden.bs.modal', this.onHidden);
  },
  beforeUnmount() {
    this.$refs.modal.removeEventListener('hidden.bs.modal', this.onHidden);
  },
  methods: {
    onHidden() {
      this.$emit('closed');
    },
    step(direction) {
      this.activeImage = (this.activeImage + direction + this.images.length) % this.images.length;
    }
  }
}
</script>

<style scoped>
@media (min-width: 768px) {
  .blog-modal .modal-dialog {
    max-width: min(960px, calc(100vw - 2rem));
  }
}
.blog-modal__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 5;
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
  transition: background-color .2s ease, color .2s ease;
}
.blog-modal__close:hover {
  background: var(--ghp-red);
  color: #fff;
}
.blog-modal__media {
  position: relative;
  background: #111;
}
.blog-modal__slide {
  position: relative;
  display: flex;
  justify-content: center;
  overflow: hidden;
}
/* unscharfer Hintergrund aus demselben Bild füllt die Ränder bei Hochkant-Fotos */
.blog-modal__slide::before {
  content: "";
  position: absolute;
  inset: -40px;
  background: var(--bg) center / cover no-repeat;
  filter: blur(28px) brightness(.55);
}
.blog-modal__slide img {
  position: relative;
  display: block;
  max-width: 100%;
  max-height: min(60vh, 560px);
  object-fit: contain;
}
.blog-modal__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2.75rem;
  height: 2.75rem;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, .9);
  color: var(--ghp-ink);
  cursor: pointer;
}
.blog-modal__arrow.is-prev { left: 1rem; }
.blog-modal__arrow.is-next { right: 1rem; }
.blog-modal__dots {
  position: absolute;
  bottom: .9rem;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: .4rem;
}
.blog-modal__dots button {
  width: .6rem;
  height: .6rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, .5);
}
.blog-modal__dots button.active {
  background: #fff;
}
.blog-modal__article {
  max-width: 44rem;
  margin-inline: auto;
  padding: clamp(1.75rem, 4vw, 3rem) clamp(1.25rem, 4vw, 2.5rem) clamp(2rem, 5vw, 3.5rem);
  text-align: left;
}
.blog-modal__media + .blog-modal__article {
  padding-top: clamp(1.5rem, 3.5vw, 2.5rem);
}
.blog-modal__title {
  font-size: clamp(1.6rem, 1.2rem + 1.5vw, 2.3rem);
  margin: 0 3rem .5rem 0;
}
.blog-modal__media + .blog-modal__article .blog-modal__title {
  margin-right: 0;
}
.blog-modal__author {
  color: var(--ghp-muted);
  font-size: .95rem;
  margin-bottom: 1.75rem;
}
.blog-modal__text {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--ghp-text);
}
.blog-modal__text :deep(p) {
  margin-bottom: 1.1em;
}
.blog-modal__text :deep(p:empty),
.blog-modal__text :deep(p:has(> br:only-child)) {
  display: none;
}
.blog-modal__text :deep(a) {
  word-break: break-word;
}
.blog-modal__text :deep(iframe) {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  border: 0;
  border-radius: var(--ghp-radius-sm);
  margin-block: 1rem;
}
.blog-modal__text :deep(img) {
  height: auto;
  border-radius: var(--ghp-radius-sm);
}
</style>
