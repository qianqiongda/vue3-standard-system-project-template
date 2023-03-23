import { createRouter, createWebHistory } from 'vue-router'

import Layout from '../pages/Layout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: () => import('../pages/Login.vue')
    },
    {
      path: '/',
      component: Layout,
      meta: { title: '首页' },
      children: [
        {
          path: '/home',
          component: () => import('../pages/Home.vue'),
          name: 'home',
          meta: { title: '' }
        }
      ]
    }
  ]
})

export default router
