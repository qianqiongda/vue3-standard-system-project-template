<template>
  <div class="nav-left" :class="{ 'hide-nav-left': isCollapse }" v-loading="menuLoading">
    <el-scrollbar wrap-class="nav-left-scroll">
      <div class="logo_box" v-if="!isCollapse">
        <a v-on:click="linkHome()" class="logo">
          <img src="../../assets/img/logo.png" alt="logo" />
        </a>
      </div>
      <el-menu
        class="nav-menu"
        :default-active="currentPath"
        background-color="#00243c"
        text-color="#bfcbd9"
        active-text-color="#409EFF"
        :collapse="isCollapse"
        router
        unique-opened
        :collapse-transition="false"
      >
        <template v-for="(item, index) in menuList">
          <!-- 一级带url可跳转 -->
          <el-menu-item
            :key="item.id"
            :index="item.rightUrl"
            v-if="item.rightType === 2 && item.rightUrl"
          >
            <!--            <template slot="title">-->
            <i :class="`${getMenuIcon(item.rightUrl)}`"></i>
            <span class="ml10 menu-name-1" :title="item.rightName">{{ item.rightName }}</span>
            <!--            </template>-->
          </el-menu-item>
          <!-- 一级不带url可展开 -->
          <template v-else>
            <el-submenu :index="index + ''" :key="index + ''" popper-class="nav-menu_popper">
              <template slot="title">
                <i :class="`${getMenuIcon(item.rightUrl)}`"></i>
                <span class="ml10 menu-name-1" slot="title" :title="item.rightName">{{
                  item.rightName
                }}</span>
              </template>
              <el-menu-item
                v-for="itemChild in item.treeData"
                :key="itemChild.id"
                :index="itemChild.rightUrl"
              >
                <span class="menu-name-1-1" :title="itemChild.rightName">{{
                  itemChild.rightName
                }}</span>
              </el-menu-item>
            </el-submenu>
          </template>
        </template>
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script>
// import User from '@/api/User'
// import SystemSetApi from '@/api/SystemSet'
// import * as menuListJson from '../../../static/data/menuList.json'
import { mapState, mapMutations } from 'vuex'
export default {
  data() {
    return {
      menuLoading: false,
      currentPath: '',
      menuList: '',
      routesList: [],
      // 数组转字符串的权限树
      menuPaths: '',
      iconRightNameMap: {
        '/yonghu': 'yonghu',
        '/biaoqian': 'biaoqian',
        '/liaotianduihua': 'liaotianduihua',
        '/fabusekuai': 'fabusekuai',
        '/xitong': 'xitong'
      }
    }
  },
  computed: {
    ...mapState(['navMenu']),
    isCollapse() {
      return this.navMenu.isHideFullNavMenu
    }
  },
  created() {
    this.initNavMenu()
    this.getMenuData()
  },
  methods: {
    ...mapMutations(['initNavMenu']),
    getMenuData() {
      this.menuList = this.$Utils.getLocalStorage('UserPowerTreeData')
      this.menuPaths = this.MenuPathInit(this.menuList)
      this.$Utils.setLocalStorage('UserPermissions', this.menuPaths) // 登记用户权限
      // if (this.$route.path === '/home') {
      //   this.$router.push(this.menuPaths.split(',')[0]) // 跳转到第一个菜单
      // } else {
      //   this.currentPath = this.$route.path
      // }
      this.currentPath = this.$route.path
    },
    MenuPathInit(_data) {
      const _menu = _data
      let menuPath = []

      // 储存权限树存在的前端路由
      const rightUrls = []
      // 广度遍历权限树
      function BFS(tree) {
        const arr = []
        tree.forEach((data, i) => {
          if (data.rightUrl) {
            rightUrls.push(data.rightUrl)
          }
          // 将数组拆分成元素Push进新数组
          if (data.treeData) {
            arr.push(...data.treeData)
          }
          // 当前数组遍历完毕
          if (i === tree.length - 1) {
            // 如果没有子类，则跳出循环
            if (!arr.length) return rightUrls
            // 循环递归
            BFS(arr, rightUrls)
          }
        })
        return rightUrls
      }

      menuPath = BFS(_menu)

      return String(menuPath)
    },
    // 隐藏不需要显示的左端菜单
    getHideLeftNav(path) {
      if (!path) {
        return true
      }
      const _routes = this.routesList
      for (let i = 0; i < _routes.length; i++) {
        if (path === _routes[i].path) {
          return !_routes[i].meta.hideLeftNav
        }
      }
    },
    linkHome() {
      // this.activeIndex = '0'
      // this.$bus.$emit('checkLeftNav', this.path, this.menuList[0].treeData)
      // this.$router.push(this.menuPaths.split(',')[0])
      this.$router.push('/home')
    },
    getMenuIcon(routePath) {
      const iconName = this.iconRightNameMap[routePath]
      if (iconName) {
        return 'iconfont iconFontMenu icon-' + iconName
      } else {
        return 'el-icon-question'
      }
    }
  },
  watch: {
    $route(to, from) {
      // 监听路由改变
      this.currentPath = to.path
    }
  }
}
</script>

<style lang="scss" scoped>
.nav-menu {
  & .is-active > .el-submenu__title {
    color: #f4f4f5 !important;
  }

  &.el-menu--collapse > .el-submenu.is-active .iconFontMenu {
    color: #409eff !important;
  }

  & .el-submenu .el-menu-item-group,
  & .el-submenu .el-menu-item {
    background-color: #043352 !important;
  }

  & .el-submenu .el-menu-item {
    &:hover {
      background-color: #001a2c !important;
    }
  }

  & .el-menu-item-group__title {
    font-size: 14px;
  }

  & .el-menu-item-group .el-menu-item {
    padding-left: 50px !important;
  }

  &:not(.el-menu--collapse) {
    width: 200px;
  }
}
// 菜单icon是用iconfont生成的
.nav-left {
  width: 200px;
  height: 100%;
  transition: width 300ms;
  &.hide-nav-left {
    width: 64px;
  }
  ::v-deep .el-menu {
    border-right: none;
  }
  ::v-deep .el-scrollbar {
    height: 100%;
  }
  ::v-deep .el-scrollbar__wrap {
    height: 100%;
    overflow-x: hidden;
  }
  ::v-deep .el-icon-question {
    font-style: normal;
    vertical-align: middle;
    margin-right: 0;
    width: 16px;
    text-align: center;
    font-size: 16px;
  }
}
.nav-left.hide-nav-left {
  ::v-deep .el-icon-question:before {
    margin-right: 6px !important;
  }
}

.nav-left-scroll {
  height: 100%;
}

.logo_box {
  margin: 10px 0;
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
