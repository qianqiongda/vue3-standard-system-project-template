import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'

import layout from '@/pages/layout.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'login',
      meta: { title: '登录' },
      component: () => import('@/pages/login.vue')
    },
    {
      path: '/',
      component: layout,
      meta: { title: '首页' },
      children: [
        {
          path: '/home',
          component: () => import('@/pages/home.vue'),
          name: 'home',
          meta: { title: '' }
        }
      ]
    }
  ]
})

export default router
