import { createApp } from 'vue'
import 'element-plus/dist/index.css'

import '@/assets/main.scss'

import App from './App.vue'
import router from './router'
import pinia from '@/stores/index.js'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)

app.use(router)
app.use(pinia)
app.mount('#app')
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
