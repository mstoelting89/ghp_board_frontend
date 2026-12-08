<template>
  <CardTrack label="Blogbeiträge" :count="blogArray.length">
    <template #header>
      <span class="ghp-eyebrow">Neues aus dem Verein</span>
      <h2 class="ghp-title"><span class="first-word">Guitar</span> Hearts Blog</h2>
    </template>

    <article v-for="blogItem in blogArray" :key="blogItem.id" class="blog-card" role="listitem">
      <button
          type="button"
          class="blog-card__button"
          data-bs-toggle="modal"
          data-bs-target="#showBlog"
          @click="getDetailBlog(blogItem.id)"
      >
        <div class="blog-card__image" :class="{ 'is-placeholder': !blogItem.image }">
          <img :src="blogItem.image || placeholderImage" alt="" loading="lazy" />
          <span v-if="blogItem.hasVideo" class="blog-card__badge">Video</span>
        </div>
        <div class="blog-card__body">
          <time class="blog-card__date" :datetime="blogItem.isoDate">{{ blogItem.blogDate }}</time>
          <h3 class="blog-card__title" v-html="blogItem.blogTitle"></h3>
          <p class="blog-card__excerpt">{{ blogItem.excerpt }}</p>
          <span class="blog-card__more">Weiterlesen <font-awesome-icon icon="arrow-right" /></span>
        </div>
      </button>
    </article>
  </CardTrack>

  <BlogShowModal :blogDetail="blogDetail" @closed="blogDetail = {}" />
</template>

<script>
import { mapState, mapActions } from "pinia";
import { useBlogStore } from "@/stores/blog";
import BlogShowModal from "@/components/landing-page/BlogShowModal.vue";
import CardTrack from "@/components/landing-page/CardTrack.vue";
import placeholderImage from "@/assets/images/BilderLars/1428062250527.png";

const dateFormat = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });

/** HTML eines Beitrags in reinen Text für die Vorschau umwandeln */
function toPlainText(html) {
  // Absatz- und Zeilenumbrüche durch Leerzeichen ersetzen, damit Wörter nicht zusammenkleben
  const spaced = html.replace(/<\/(p|div|li|h\d)>|<br\s*\/?>/gi, '$& ');
  const doc = new DOMParser().parseFromString(spaced, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}

export default {
  name: "Blog",
  components: { BlogShowModal, CardTrack },
  data() {
    return {
      blogDetail: {},
      placeholderImage
    };
  },
  computed: {
    ...mapState(useBlogStore, ['blogPosts']),
    blogArray() {
      return this.blogPosts.map((item) => {
        const hasVideo = /<iframe/i.test(item.blogText);
        const text = toPlainText(item.blogText);
        return {
          id: item.id,
          isoDate: item.blogDate,
          blogDate: dateFormat.format(new Date(item.blogDate)),
          blogText: item.blogText,
          blogTitle: item.blogTitle,
          blogAuthor: item.blogAuthor,
          blogImages: item.blogImages,
          image: item.blogImages.length > 0 ? item.blogImages[0].url : null,
          hasVideo,
          excerpt: text.length > 20 ? text : (hasVideo ? 'Schau dir das Video zu diesem Beitrag an.' : text)
        };
      });
    }
  },
  async created() {
    await this.loadBlogPosts();
  },
  methods: {
    ...mapActions(useBlogStore, ['loadBlogPosts']),
    getDetailBlog(id) {
      this.blogDetail = this.blogArray.find(item => item.id === id);
    }
  }
}
</script>

<style scoped>
.blog-card {
  display: flex;
}
.blog-card__button {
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
  cursor: pointer;
  transition: transform .25s ease, box-shadow .25s ease;
}
.blog-card__button:hover {
  transform: translateY(-4px);
  box-shadow: var(--ghp-shadow-hover);
}
.blog-card__image {
  position: relative;
  aspect-ratio: 16 / 10;
  background: var(--ghp-surface-alt);
  overflow: hidden;
}
.blog-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  display: block;
  transition: transform .5s ease;
}
.blog-card__button:hover .blog-card__image img {
  transform: scale(1.04);
}
.blog-card__image.is-placeholder img {
  object-fit: contain;
  padding: 1.25rem;
}
.blog-card__badge {
  position: absolute;
  top: .75rem;
  left: .75rem;
  padding: .2rem .65rem;
  border-radius: 999px;
  background: var(--ghp-red);
  color: #fff;
  font-size: .75rem;
  font-weight: 700;
}
.blog-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.25rem 1.4rem 1.4rem;
}
.blog-card__date {
  font-size: .8rem;
  font-weight: 600;
  color: var(--ghp-muted);
  margin-bottom: .35rem;
}
.blog-card__title {
  font-size: 1.15rem;
  line-height: 1.35;
  margin-bottom: .6rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.blog-card__excerpt {
  flex: 1;
  font-size: .95rem;
  color: var(--ghp-text);
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.blog-card__more {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  font-weight: 700;
  font-size: .9rem;
  color: var(--ghp-red);
}
.blog-card__more svg {
  transition: transform .2s ease;
}
.blog-card__button:hover .blog-card__more svg {
  transform: translateX(4px);
}
</style>
