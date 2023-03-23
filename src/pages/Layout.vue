<template>
  <div>
    <div v-if="state.showRouterPages">
      <el-row class="panel">
        <el-col :span="24" class="panel-center">
          <NavMenu class="nav-aside"></NavMenu>
          <section class="panel-r" :class="{ 'nav-menu_hide': MenuStoreId.isHideFullNavMenu }">
            <top-nav></top-nav>
            <Tags></Tags>
            <div class="panel-r-c clearfix">
              <el-col :span="24">
                <!--                <router-view v-if="isRouterViewAlive"></router-view>-->
                <transition name="fade-transform" mode="out-in">
                  <keep-alive :include="TagsStoreId.keepAliveInclude">
                    <router-view v-if="state.isRouterViewAlive"></router-view>
                  </keep-alive>
                </transition>
                <!--                <router-view v-if="!$route.meta.keepAlive"></router-view>-->
              </el-col>
            </div>
          </section>
        </el-col>
      </el-row>
      <!-- 内容块增加回到顶部按钮 -->
      <el-backtop target=".panel-r">
        <i class="el-icon-top"></i>
      </el-backtop>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, provide, inject, ref, computed, nextTick } from 'vue'
import { sysDomainCode } from '@/globalSettings'
import User from '@/api/User'
import TopNav from '../components/home/TopNav.vue'
import NavMenu from '../components/home/NavMenu.vue'
import Tags from '../components/home/Tags.vue'
import { menuStore } from '@/stores/menuStore'
import { tagsStore } from '@/stores/tags'
// 状态管理
const state = reactive({
  isRouterViewAlive: true,
  showRouterPages: false
})
// 菜单状态管理
const MenuStoreId = menuStore()
//标签状态管理
const TagsStoreId = tagsStore()
// 刷新二级路由页面
const reloadRouter = async () => {
  state.isRouterViewAlive = false
  await nextTick()
  state.isRouterViewAlive = true
}
provide('reloadRouter', reloadRouter)
// URL携带UserLoginToken-直接登录
const initLogin = async () => {
  console.log('initLogin')
  // const token = this.$route.query.UserLoginToken
  //     if (token) {
  //       this.$Utils.setCookie('UserLoginToken', token, '720') // 设置登录token过期时间一个月，相当于交给后端去判断token是否过期
  //       const params = {
  //         token: token
  //       }
  //       await User.currentUser(params).then((data) => {
  //         const { code, result, msg } = data
  //         if (code === 0) {
  //           User.saveInfo(JSON.stringify(result.user)) // 保存用户信息
  //         } else {
  //           this.$message({ message: msg, type: 'error' })
  //         }
  //       })
  //     } else {
  //       // cookie中是否存储用户token
  //       const token = this.$Utils.getCookie('UserLoginToken')
  //       if (!token) {
  //         this.$router.replace('/login')
  //       }
  //     }
}

const getMenu = async () => {
  console.log('getMenu')
  // const params = { domainCode: sysDomainCode}
  // await User.getUserMenuList(params)
  //   .then((data) => {
  //     const { code, result, msg } = data
  //     if (code === 0) {
  //       this.$Utils.setLocalStorage('UserPowerTreeData', result) // 存储当前登录用户的权限到localhost
  //       this.showRouterPages = true // 显示页面
  //     } else {
  //       this.$message({ message: msg, type: 'error' })
  //     }
  //   })
  //   .catch((err) => {
  //     console.error(err)
  //   })
}

// 获取用户权限菜单
onMounted(async () => {
  await initLogin()
  await getMenu()
})
// export default {
//   components: {
//     TopNav,
//     Tags,
//     NavMenu
//   },

//   data() {
//     return {
//       isRouterViewAlive: true,
//       showRouterPages: false
//     }
//   },
//   computed: {
//     ...mapState(['navMenu']),
//     ...mapGetters(['getterKeepAliveInclude'])
//   },
//   created() {},
//   async mounted() {

//   },
//   methods: {

//     async initLogin() {

//     },

//     async getMenu() {

//     }
//   }
// }
</script>

<style lang="scss" scoped>
.panel {
  position: absolute;
  top: 0px;
  bottom: 0px;
  min-width: 1200px;
  width: 100%;
}
.panel-top {
  height: 60px;
  line-height: 60px;
  color: #c0ccda;
  background: #0472e3;
  z-index: 100;
}
.panel-center {
  background: #fff;
  position: absolute;
  top: 0px;
  bottom: 0px;
  overflow: hidden;
}

.panel-r {
  /*background: #fff;*/
  position: absolute;
  right: 0px;
  top: 0px;
  bottom: 0px;
  left: 199px;
  background-color: #f0f2f5;
  overflow-y: auto;
  transition: left 300ms;
}
.panel-r.nav-menu_hide {
  left: 64px;
}

.panel-r-c {
  position: relative;
  padding: 20px;
  margin: 15px;
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04);
  min-height: calc(100vh - 155px);
}

.nav-aside {
  height: 100%;
  background: #00243c;
  overflow: hidden;
}
</style>
