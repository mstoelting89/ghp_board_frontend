import "bootstrap/dist/css/bootstrap.min.css"

import { library } from '@fortawesome/fontawesome-svg-core'
import { faCircleCheck, faCircleXmark, faCircleNotch } from '@fortawesome/free-solid-svg-icons'
import { faFacebookF, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

import "bootstrap/dist/js/bootstrap.bundle"

library.add(faCircleCheck, faCircleXmark, faCircleNotch, faFacebookF, faInstagram, faWhatsapp)

createApp(App)
    .component("font-awesome-icon", FontAwesomeIcon)
    .use(createPinia())
    .use(router)
    .mount('#app')
