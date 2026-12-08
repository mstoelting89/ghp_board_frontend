<template>
  <footer class="site-footer">
    <div class="ghp-container site-footer__grid">
      <div class="site-footer__col">
        <img class="site-footer__logo" src="@/assets/images/BilderLars/1548x1026.png" alt="The Guitar Hearts Project" />
        <address class="site-footer__address">
          {{ address.name }}<br>
          {{ address.street }}, {{ address.city }}, {{ address.country }}<br>
          <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
        </address>
      </div>

      <div class="site-footer__col">
        <h2 class="site-footer__heading">Unsere Partner</h2>
        <ul class="partners">
          <li v-for="partner in partners" :key="partner.url">
            <a :href="partner.url" target="_blank" rel="noopener" :title="partner.name">
              <img :src="partner.logo" :alt="partner.name" :class="{ 'is-fill': partner.fill }" loading="lazy" />
            </a>
          </li>
        </ul>
      </div>

      <div class="site-footer__col">
        <h2 class="site-footer__heading">Verein</h2>
        <ul class="site-footer__links">
          <li><router-link to="/satzung">Satzung</router-link></li>
          <li><router-link to="/impressum">Impressum</router-link></li>
          <li><a :href="`mailto:${contactEmail}`">Kontakt</a></li>
        </ul>
        <div class="site-footer__social">
          <a
              v-for="link in socialLinks"
              :key="link.name"
              :href="link.url"
              target="_blank"
              rel="noopener"
              :aria-label="link.name"
              :title="link.name"
          >
            <font-awesome-icon :icon="link.icon" />
          </a>
        </div>
      </div>
    </div>

    <div class="site-footer__bottom">
      <div class="ghp-container">
        ©2020 The Guitar Hearts Project e.V.
      </div>
    </div>
  </footer>
</template>

<script>
import { address, contactEmail, socialLinks } from "@/config/site";
import cordial from "@/assets/images/partner/IMG_20200219_091315_880.jpg";
import kma from "@/assets/images/partner/KMA_LOGO.jpg";
import vipGuitar from "@/assets/images/partner/124285556_384635166235082_8949292051946795198_n.jpg";
import meineMusikschule from "@/assets/images/partner/IMG_2540.jpg";
import meinGitarrenkurs from "@/assets/images/partner/IMG_2541.jpg";

export default {
  name: "SiteFooter",
  data() {
    return {
      address,
      contactEmail,
      socialLinks,
      partners: [
        { name: 'Cordial Cables', url: 'https://www.cordial-cables.com', logo: cordial },
        { name: 'KMA Machines', url: 'https://www.kma-machines.com', logo: kma },
        { name: 'VIP Guitar', url: 'https://www.vip-guitar.de', logo: vipGuitar },
        { name: 'Meine Musikschule', url: 'https://www.meinemusikschule.net', logo: meineMusikschule },
        { name: 'Mein Gitarrenkurs', url: 'https://www.meingitarrenkurs.de', logo: meinGitarrenkurs, fill: true }
      ]
    }
  }
}
</script>

<style scoped>
.site-footer {
  background: #141414;
  color: rgba(255, 255, 255, .78);
  text-align: left;
  font-size: .95rem;
}
.site-footer a {
  color: #fff;
  text-decoration: none;
}
.site-footer a:hover {
  color: #fff;
  text-decoration: underline;
}
.site-footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.4fr) minmax(0, .8fr);
  gap: clamp(2rem, 5vw, 4rem);
  padding-block: clamp(3rem, 6vw, 4.5rem);
}
.site-footer__logo {
  width: 11rem;
  height: auto;
  padding: .75rem 1rem;
  background: #fff;
  border-radius: var(--ghp-radius-sm);
  margin-bottom: 1.25rem;
}
.site-footer__address {
  font-style: normal;
  line-height: 1.8;
  margin: 0;
}
.site-footer__heading {
  color: #fff;
  font-size: .8rem;
  letter-spacing: .14em;
  text-transform: uppercase;
  margin-bottom: 1.1rem;
}
.partners {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(7.5rem, 1fr));
  gap: .75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}
.partners a {
  display: block;
  height: 5rem;
  overflow: hidden;
  padding: .5rem;
  background: #fff;
  border-radius: var(--ghp-radius-sm);
  transition: transform .2s ease, box-shadow .2s ease;
}
.partners a:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, .35);
}
.partners img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
/* Logo-Datei mit viel Weißraum: Kachel ausfüllen statt einpassen */
.partners img.is-fill {
  object-fit: cover;
}
.site-footer__links {
  list-style: none;
  margin: 0 0 1.5rem;
  padding: 0;
  line-height: 2.1;
  font-size: 1rem;
}
.site-footer__social {
  display: flex;
  gap: .6rem;
}
.site-footer__social a {
  display: grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, .1);
  font-size: 1.1rem;
  transition: background-color .2s ease;
}
.site-footer__social a:hover {
  background: var(--ghp-red);
  text-decoration: none;
}
.site-footer__bottom {
  border-top: 1px solid rgba(255, 255, 255, .1);
  padding-block: 1.25rem;
  font-size: .85rem;
  color: rgba(255, 255, 255, .55);
}
@media (max-width: 991.98px) {
  .site-footer__grid {
    grid-template-columns: 1fr 1fr;
  }
  .site-footer__grid > :nth-child(2) {
    grid-column: 1 / -1;
    order: 3;
  }
}
@media (max-width: 575.98px) {
  .site-footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
