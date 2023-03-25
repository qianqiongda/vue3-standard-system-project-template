import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import './assets/css/base.scss'
import './assets/css/transition.scss'
import './assets/font/iconfont.css'
import utils from './assets/js/utils'

const app = createApp(App)
//挂载全局方法；
app.config.globalProperties.$Utils = utils

app.use(createPinia())
app.use(router)

app.use(ElementPlus)

app.mount('#app')
