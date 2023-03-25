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
    },
    {
      path: '/',
      component: layout,
      meta: { title: '数据集中心' },
      children: [
        {
          path: '/DataSetCenter',
          component: () => import('@/pages/dataSetCenter/dataSetCenter.vue'),
          name: 'DataSetCenter',
          meta: { title: '数据集中心', keepAlive: true }
        },
        {
          path: '/DataSourceConfigure',
          component: () => import('@/pages/dataSetCenter/dataSourceConfigure.vue'),
          meta: { title: '数据源配置' }
        },
        {
          path: '/AddDataSet',
          component: () => import('@/pages/dataSetCenter/addDataSet.vue'),
          meta: { title: '添加数据集' }
        },
        {
          path: '/ViewDataSet',
          component: () => import('@/pages/dataSetCenter/viewDataSet.vue'),
          meta: { title: '查看数据集详情' }
        }
      ]
    },
    {
      path: '/',
      component: layout,
      meta: { title: '特征筛选中心' },
      children: [
        {
          path: '/featureFilter',
          component: () => import('@/pages/featureFilterCenter/featureFilter/index.vue'),
          meta: { title: '特征筛选' }
        },
        {
          path: '/featureView',
          component: () => import('@/pages/featureFilterCenter/featureView/index.vue'),
          name: 'featureView',
          meta: { title: '特征查看', keepAlive: true }
        },
        {
          path: '/featureResultView',
          component: () =>
            import('@/pages/featureFilterCenter/featureView/components/featureResultView.vue'),
          meta: { title: '特征结果查看' }
        }
      ]
    },
    {
      path: '/',
      component: layout,
      meta: { title: '建模中心' },
      children: [
        {
          path: '/modeling',
          component: () => import('@/pages/modelCenter/modeling/index.vue'),
          name: 'modeling',
          meta: { title: '建模', keepAlive: true }
        },
        {
          path: '/reportCenter',
          component: () => import('@/pages/modelCenter/reportCenter/index.vue'),
          name: 'reportCenter',
          meta: { title: '报告中心', keepAlive: true }
        },
        {
          path: '/reportChart',
          component: () => import('@/pages/modelCenter/reportCenter/components/reportChart.vue'),
          meta: { title: '报告图表' }
        },
        {
          path: '/modelReview',
          component: () => import('@/pages/modelCenter/modelReview/index.vue'),
          name: 'modelReview',
          meta: { title: '模型审核', keepAlive: true }
        },
        {
          path: '/JupyterNotebook',
          component: () => import('@/pages/modelCenter/jupyterNotebook.vue'),
          meta: { title: 'JupyterNotebook' }
        }
      ]
    },
    {
      path: '/nofind',
      component: () => import('@/pages/noFind.vue')
    },
    {
      path: '/:catchAll(.*)',
      redirect: '/nofind'
    }
  ]
})

export default router
