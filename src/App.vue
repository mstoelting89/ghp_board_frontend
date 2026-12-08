<template>
  <Navigation />
  <main>
    <router-view />
  </main>
  <SocialLinks />
  <SiteFooter />
</template>

<script>
import Navigation from "./components/navigation/Navigation.vue";
import SiteFooter from "./components/SiteFooter.vue";
import SocialLinks from "./components/SocialLinks.vue";

export default {
  components: { Navigation, SiteFooter, SocialLinks }
}
</script>
