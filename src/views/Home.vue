<template>
  <Slider />

  <section id="willkommen" class="ghp-section">
    <div class="ghp-container" v-reveal>
      <IntroText introTextFirstWord="Willkommen" introTextTitle="beim Guitar Hearts Project">
        <p>Im März 2015 hat Lars die Idee, zwei seiner Gitarren für einen wohltätigen Zweck zu verschenken. Seine Aktion postet er bei Facebook und hunderte Menschen schrieben ihn an.</p>
        <p>Es melden sich aber nicht nur Leute, die diese Gitarren haben wollen – sondern auch viele, die selbst alte Instrumente, Verstärker und Equipment für Bands verschenken oder sonst irgendwie diese tolle Idee unterstützen möchten. Und so wird aus einer Idee ein Projekt und aus dem Projekt letztendlich ein eingetragener, gemeinnütziger Verein (e.V.).</p>
      </IntroText>
    </div>
  </section>

  <section class="ghp-section ghp-section--alt">
    <div class="ghp-container text-cards">
      <div v-reveal="'left'">
        <TextCard
            textCardFirstWord="Wie"
            textCardTitle="bewerbe ich mich auf ein Instrument vom Guitar Hearts Project?"
            :textCardImgSource="textCardImageApply"
            textCardImgAlt="Lars und Unterstützer mit gespendeten Gitarren"
        >
          <p>Klicke auf die Schaltfläche "Bewerben" oben auf dieser Website. So bekommst du einen direkten Kontakt zu uns. Schreibe uns eine Nachricht, in welcher du uns erzählst, warum genau DU eines unserer Instrumente bekommen solltest.
          Erzähl uns von deiner Leidenschaft zur Musik und natürlich auch ein bisschen was über dich.</p>
          <p>Alle Vereinsmitglieder entscheiden gemeinsam, wer die Spende bekommt und planen die Übergaben. Wir verschicken keine Gitarren auf dem Postweg, sondern übergeben alle Instrumente persönlich, weil wir diese gut untergebracht wissen möchten.</p>
          <template #action>
            <button type="button" class="ghp-btn ghp-btn--outline" @click="openPanel('apply')">Jetzt bewerben</button>
          </template>
        </TextCard>
      </div>
      <div v-reveal="'right'">
        <TextCard
            textCardFirstWord="Welches"
            textCardTitle="Ziel verfolgt das Guitar Hearts Project?"
            :textCardImgSource="textCardImageGoal"
            textCardImgAlt="Gespendete Gitarren am Infostand des Vereins"
        >
          <p>Wir bekamen den Namen Guitar Hearts Project und organisieren uns seit April 2017 als eingetragener gemeinnütziger Verein. Wir sammeln nun offiziell nicht mehr benötigte Gitarren, E-Bässe, sowie Amps und Equipment, richten diese in Eigenleistung wieder her und spenden die Instrumente an gemeinnützige Organisationen, Schulen, soziale Projekte und bedürftige Privatpersonen. Schon in den ersten Wochen bekamen wir knapp zwei Dutzend Instrumente und Equipment gespendet.</p>
        </TextCard>
      </div>
    </div>
  </section>

  <section id="blog" class="ghp-section">
    <div class="ghp-container" v-reveal>
      <Blog />
    </div>
  </section>

  <section class="ghp-section ghp-section--alt">
    <div class="ghp-container" v-reveal>
      <TextElement textElementFirstWord="Wie" textElementTitle="funktioniert das Guitar Hearts Project?">
        <p>Ein solches Projekt erfordert nicht nur einen großen organisatorischen Aufwand. Die gespendeten Gitarren müssen zum größten Teil optimiert, eingestellt oder oft auch repariert werden, bevor sie weiter gespendet werden können.</p>
        <p>Das bedeutet natürlich Arbeit, die Beschaffung von Ersatzteilen, Werkzeug, Saiten und so weiter.
          Bisher wurden alle damit verbundenen Kosten privat gedeckt. Langfristig erhoffen wir uns eine Finanzierung durch Geldspenden.</p>
        <template #action>
          <button type="button" class="ghp-btn" @click="openPanel('donate')">
            <font-awesome-icon icon="hand-holding-heart" /> Jetzt spenden
          </button>
        </template>
      </TextElement>
    </div>
  </section>

  <section id="instrumente" class="ghp-section">
    <div class="ghp-container" v-reveal>
      <Instruments />
    </div>
  </section>
</template>

<script>
import Slider from "@/components/landing-page/Slider.vue";
import IntroText from "@/components/landing-page/IntroText.vue";
import TextCard from "@/components/landing-page/TextCard.vue";
import TextElement from "@/components/landing-page/TextElement.vue";
import Blog from "@/components/landing-page/Blog.vue";
import Instruments from "@/components/landing-page/Instruments.vue";
import textCardImageApply from "@/assets/images/BilderLars/IMG_20150318_174532_HDR_zugeschnitten_small.png";
import textCardImageGoal from "@/assets/images/BilderLars/IMG_20190323_125518_small.png";
import { openPanel } from "@/config/panels";

export default {
  name: 'Home',
  components: {
    Instruments,
    Blog,
    TextElement,
    TextCard,
    IntroText,
    Slider
  },
  data() {
    return {
      textCardImageApply,
      textCardImageGoal
    }
  },
  methods: {
    openPanel
  }
}
</script>

<style scoped>
.text-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 3vw, 2.5rem);
}
@media (max-width: 991.98px) {
  .text-cards {
    grid-template-columns: 1fr;
    max-width: 40rem;
  }
}
</style>
