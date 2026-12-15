import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import axios from './api/index.js'
import api from './api/api.js'
import $ from 'jquery'
import 'swiper/dist/css/swiper.min.css'
import './assets/css/reset.min.css'
import './assets/css/bootstrap.min.css'
import 'animate.css/animate.min.css'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import GoTop from './components/GoTop.vue'

window.$ = window.jQuery = $

async function bootstrap() {
  await import('./assets/js/bootstrap.min.js')
  const app = createApp(App)
  app.config.globalProperties.http = axios
  app.config.globalProperties.api = api
  app.component(Header.name, Header)
  app.component(Footer.name, Footer)
  app.component(GoTop.name, GoTop)
  router.beforeEach(to => {
    if (to.meta.title) document.title = to.meta.title
  })
  app.use(router)
  await router.isReady()
  app.mount('#app')
}
bootstrap().catch(console.error)
