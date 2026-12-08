import "bootstrap/dist/css/bootstrap.min.css"
import "@fontsource-variable/open-sans"
import "./assets/styles/main.css"

import { library } from '@fortawesome/fontawesome-svg-core'
import {
    faArrowRight, faCheck, faChevronLeft, faChevronRight, faCircleNotch,
    faCopy, faEnvelope, faHandHoldingHeart, faXmark
} from '@fortawesome/free-solid-svg-icons'
import { faFacebookF, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'

import "bootstrap/dist/js/bootstrap.bundle"

library.add(
    faArrowRight, faCheck, faChevronLeft, faChevronRight, faCircleNotch,
    faCopy, faEnvelope, faHandHoldingHeart, faXmark,
    faFacebookF, faInstagram, faWhatsapp
)

createApp(App)
    .component("font-awesome-icon", FontAwesomeIcon)
    .directive("reveal", reveal)
    .use(createPinia())
    .use(router)
    .mount('#app')
