import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import './assets/css/base.scss'
import Utils from '@/assets/js/Utils'

const app = createApp(App)
//挂载全局方法；
app.config.globalProperties.$Utils = Utils

app.use(createPinia())
app.use(router)

app.use(ElementPlus)

app.mount('#app')
