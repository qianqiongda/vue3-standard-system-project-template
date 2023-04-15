import { createRouter, createWebHashHistory } from 'vue-router'
// 定义路由 元信息的 类型
declare module 'vue-router' {
  interface RouteMeta {
    title: string
    keepAlive: boolean
  }
}
const layoutBox = () => import('@/components/layoutBox/index.vue')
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
      meta: { title: '登录', keepAlive: false },
      component: () => import('@/pages/LoginPage.vue')
    },
    {
      path: '/',
      component: layoutBox,
      meta: { title: '首页', keepAlive: false },
      children: [
        {
          path: '/home',
          name: 'home',
          component: () => import('@/pages/HomePage.vue'),
          meta: { title: '', keepAlive: false }
        }
      ]
    },
    {
      path: '/',
      component: layoutBox,
      meta: { title: '数据集中心', keepAlive: false },
      children: [
        {
          path: '/DataSetCenter',
          name: 'DataSetCenter',
          component: () => import('@/pages/dataSetCenter/DataSetCenter.vue'),
          meta: { title: '数据集中心', keepAlive: false }
        },
        {
          path: '/DataSourceConfigure',
          name: 'DataSourceConfigure',
          component: () => import('@/pages/dataSetCenter/dataSourceConfigure.vue'),
          meta: { title: '数据源配置', keepAlive: false }
        },
        {
          path: '/AddDataSet',
          name: 'AddDataSet',
          component: () => import('@/pages/dataSetCenter/addDataSet.vue'),
          meta: { title: '添加数据集', keepAlive: false }
        },
        {
          path: '/ViewDataSet',
          name: 'ViewDataSet',
          component: () => import('@/pages/dataSetCenter/viewDataSet.vue'),
          meta: { title: '查看数据集详情', keepAlive: false }
        }
      ]
    },
    {
      path: '/',
      component: layoutBox,
      meta: { title: '特征筛选中心', keepAlive: false },
      children: [
        {
          path: '/featureFilter',
          name: 'featureFilter',
          component: () => import('@/pages/featureFilterCenter/featureFilter/index.vue'),
          meta: { title: '特征筛选', keepAlive: false }
        },
        {
          path: '/featureView',
          name: 'featureView',
          component: () => import('@/pages/featureFilterCenter/featureView/index.vue'),
          meta: { title: '特征查看', keepAlive: true }
        },
        {
          path: '/featureResultView',
          name: 'featureResultView',
          component: () =>
            import('@/pages/featureFilterCenter/featureView/components/featureResultView.vue'),
          meta: { title: '特征结果查看', keepAlive: false }
        }
      ]
    },
    {
      path: '/',
      component: layoutBox,
      meta: { title: '建模中心', keepAlive: false },
      children: [
        {
          path: '/modeling',
          name: 'modeling',
          component: () => import('@/pages/modelCenter/modeling/index.vue'),
          meta: { title: '建模', keepAlive: true }
        },
        {
          path: '/reportCenter',
          name: 'reportCenter',
          component: () => import('@/pages/modelCenter/reportCenter/index.vue'),
          meta: { title: '报告中心', keepAlive: true }
        },
        {
          path: '/reportChart',
          name: 'reportChart',
          component: () => import('@/pages/modelCenter/reportCenter/components/reportChart.vue'),
          meta: { title: '报告图表', keepAlive: false }
        },
        {
          path: '/modelReview',
          name: 'modelReview',
          component: () => import('@/pages/modelCenter/modelReview/index.vue'),
          meta: { title: '模型审核', keepAlive: true }
        },
        {
          path: '/JupyterNotebook',
          name: 'JupyterNotebook',
          component: () => import('@/pages/modelCenter/jupyterNotebook.vue'),
          meta: { title: 'JupyterNotebook', keepAlive: false }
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
