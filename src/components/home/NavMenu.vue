<!-- 菜单组件 -->
<template>
  <div v-loading="state.menuLoading">
    <el-scrollbar wrap-class="nav-left-scroll">
      <div class="nav-menu-box" :class="{ 'nav-menu-box-horizontal': props.mode === 'horizontal' }">
          <div class="logo_box" v-if="!state.isCollapse">
            <a v-on:click="linkHome()" class="logo">
              <img src="../../assets/imgs/logo.png" alt="logo" />
            </a>
          </div>
          <!-- S横向配置 占位符-->
          <div :class="{ 'flex-grow': props.mode === 'horizontal' }" />
          <!-- E横向配置 占位符-->
          <el-menu
            class="nav-menu"
            :default-active="state.currentPath"
            background-color="#282c34"
            text-color="#fff"
            active-text-color="#409EFF"
            :collapse="state.isCollapse"
            router
            unique-opened
            :mode="props.mode"
            :ellipsis="false"
            :collapse-transition="false"
          >
            <template v-for="(item, index) in state.menuList">
              <!-- 一级带url可跳转 -->
              <template v-if="item.rightType === 2 && item?.rightUrl">
                <el-menu-item :key="item.id" :index="item.rightUrl">
                  <i :class="`${getMenuIcon(item.rightUrl)}`"></i>
                  <template #title>{{ item.rightName }}</template>
                </el-menu-item>
              </template>

              <template v-else>
                <el-sub-menu :index="index + ''" :key="index + ''" popper-class="nav-menu_popper">
                  <template #title>
                    <i :class="`${getMenuIcon(item.rightUrl)}`"></i>
                    <span class="ml10 menu-name-1" :title="item.rightName">{{ item.rightName }}</span>
                  </template>
                  <!-- <el-menu-item-group> -->
                  <el-menu-item
                    v-for="itemChild in item.treeData"
                    :key="itemChild.id"
                    :index="itemChild.rightUrl"
                  >
                    <span class="menu-name-1-1" :title="itemChild.rightName">{{
                      itemChild.rightName
                    }}</span>
                  </el-menu-item>
                  <!-- <template #title><span>Group One</span></template>
                        <el-menu-item index="1-1">item one</el-menu-item>
                        <el-menu-item index="1-2">item two</el-menu-item> -->
                  <!-- </el-menu-item-group> -->
                </el-sub-menu>
              </template>
            </template>
          </el-menu>
      </div>
      
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
// import User from '@/api/User'
// import SystemSetApi from '@/api/SystemSet'
// import * as menuListJson from '../../../static/data/menuList.json'
import { menuStore } from '@/stores/menuStore'
import { reactive, onMounted, ref, computed, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import utils from '@/assets/js/utils'
const router = useRouter()
// 参数管理
const props = defineProps({
  mode: {
    type: String,
    default: 'vertical'
  }
})

// 菜单状态管理
const MenuStoreId = menuStore()

// 声明初始对象类型
interface Menu {
  id: string
  rightType: number
  rightUrl: string
  rightName: string
  treeData?: Menu[]
}

interface iconRightNameMap {
  [key: string]: string
}
// 状态管理工具
const state = reactive({
  menuLoading: false,
  currentPath: '',
  menuList: [] as Menu[],
  routesList: [],
  // 数组转字符串的权限树
  menuPaths: '',
  iconRightNameMap: {
    '/DataCenter': 'caidan',
    '/FeatureFilterCenter': 'shuju',
    '/ModelingCenter': 'yewujianmogongcheng'
  } as iconRightNameMap,
  isCollapse: computed(() => {
    return MenuStoreId.isHideFullNavMenu
  })
})

// 隐藏不需要显示的左端菜单
// const getHideLeftNav = (path: string) => {
//   if (!path) {
//     return true
//   }
//   const _routes = state.routesList
//   for (let i = 0; i < _routes.length; i++) {
//     if (path === _routes[i].path) {
//       return !_routes[i].meta.hideLeftNav
//     }
//   }
// }

// 跳转到首页
const linkHome = () => {
  router.push('/home')
}
// 匹配路由图标
const getMenuIcon = (routePath: string) => {
  if (!routePath) {
    return ''
  }
  const iconName = state.iconRightNameMap[String(routePath)]
  if (iconName) {
    return 'iconfont iconFontMenu icon-' + iconName
  } else {
    return 'el-icon-question'
  }
}
// 获取菜单配置
const MenuPathInit = (_data: any) => {
  const _menu = _data
  let menuPath = []
  // 储存权限树存在的前端路由
  const rightUrls: any[] = []
  // 广度遍历权限树
  function BFS(tree: any[]) {
    const arr: any[] = []
    tree.forEach((item: { rightUrl: any; treeData: any }, i: number) => {
      if (item.rightUrl) {
        rightUrls.push(item.rightUrl)
      }
      // 将数组拆分成元素Push进新数组
      if (item.treeData) {
        arr.push(...item.treeData)
      }
      // 当前数组遍历完毕
      if (i === tree.length - 1) {
        // 如果没有子类，则跳出循环
        if (!arr.length) return rightUrls
        // 循环递归
        BFS(arr)
      }
    })
    return rightUrls
  }
  menuPath = BFS(_menu)
  return String(menuPath)
}
// 菜单初始化
const getMenuData = () => {
  state.menuList = utils.getLocalStorage('UserPowerTreeData')
  state.menuPaths = MenuPathInit(state.menuList)
  utils.setLocalStorage('UserPermissions', state.menuPaths) // 登记用户权限
  state.currentPath = router.currentRoute.value.path
}
// 监听路由变化
watch(
  () => router.currentRoute.value,
  (to: any) => {
    state.currentPath = to.path
  },
  { immediate: true }
)
// 加载后运行
onMounted(() => {
  MenuStoreId.initNavMenu()
  getMenuData()
})
</script>

<style lang="scss" scoped>
// .nav-left-scroll {
  // .logo_box {
  //   display: inline-block;
  // }
  // .logo_box_block {
  //   display: block;
  // }
// }
// :deep .el-scrollbar__view {
//   display: flex;
//   flex-direction: row;
// }
.nav-menu-box-horizontal {
  display: flex;
  flex-direction: row;
}
:deep .el-menu--horizontal {
  border-bottom: 0;
}
:deep .el-menu--horizontal > .el-sub-menu .el-sub-menu__title {
  border-bottom: 0;
}

.flex-grow {
  flex-grow: 1;
}
// .nav-menu {
//   & .is-active > .el-submenu__title {
//     color: #f4f4f5 !important;
//   }

//   &.el-menu--collapse > .el-submenu.is-active .iconFontMenu {
//     color: #409eff !important;
//   }

//   & .el-submenu .el-menu-item-group,
//   & .el-submenu .el-menu-item {
//     background-color: #043352 !important;
//   }

//   & .el-submenu .el-menu-item {
//     &:hover {
//       background-color: #001a2c !important;
//     }
//   }

//   & .el-menu-item-group__title {
//     font-size: 14px;
//   }

//   & .el-menu-item-group .el-menu-item {
//     padding-left: 50px !important;
//   }

//   &:not(.el-menu--collapse) {
//     width: 200px;
//   }
// }
// 菜单icon是用iconfont生成的
// .nav-left {
//   width: 200px;
//   height: 100%;
//   transition: width 300ms;
//   &.hide-nav-left {
//     width: 64px;
//   }
//   :deep(.el-menu) {
//     border-right: none;
//   }
//   :deep(.el-scrollbar) {
//     height: 100%;
//   }
//   :deep(.el-scrollbar__wrap) {
//     height: 100%;
//     overflow-x: hidden;
//   }
//   :deep(.el-icon-question) {
//     font-style: normal;
//     vertical-align: middle;
//     margin-right: 0;
//     width: 16px;
//     text-align: center;
//     font-size: 16px;
//   }
// }
.nav-left.hide-nav-left {
  :deep(.el-icon-question:before) {
    margin-right: 6px !important;
  }
}

.nav-left-scroll {
  height: 100%;
}

.logo_box {
  // margin: 10px 0;
  a {
    display: block;
    font-size: 24px;
    color: #fff;
    text-align: center;
    font-weight: bold;
    padding: 10px 5px;
  }

  img {
    display: block;
    margin: 0 auto;
    width: 160px;
  }
}

.menu-name-1 {
  display: inline-block;
  max-width: 110px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.menu-group-name-1 {
  display: inline-block;
  max-width: 145px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.menu-name-1-1 {
  display: inline-block;
  max-width: 145px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
