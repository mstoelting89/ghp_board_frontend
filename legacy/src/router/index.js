import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Satzung from "@/components/sites/Satzung.vue";
import Impressum from "@/components/sites/Impressum.vue";

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/satzung',
    name: 'Satzung',
    component: Satzung
  },
  {
    path: '/impressum',
    name: 'Impressum',
    component: Impressum
  },
  // Login und Mitgliederbereich gibt es ohne Backend nicht mehr – alte Links und unbekannte Pfade landen auf der Startseite
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    document.getElementById('app').scrollIntoView({ behavior: 'smooth' });
  }
})

export default router
