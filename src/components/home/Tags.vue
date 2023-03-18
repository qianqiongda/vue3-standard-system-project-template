<template>
  <div class="box rel" v-if="showTags">
    <!--    <div>{{getterKeepAliveInclude}}</div>-->
    <div class="tags-box">
      <div class="scroll-wrapper" ref="personWrap">
        <!-- BScroll构造函数传入的盒子元素 -->
        <ul class="scroll-content">
          <!-- 内层盒子元素，必须为inline-block -->
          <li
            class="tags-li rel"
            v-for="(item, index) in getterTagsList"
            :class="{ active: isActive(item.fullPath), 'tags-li-right': isNoClose(item.fullPath) }"
            :key="index"
          >
            <router-link :to="item.fullPath" class="tags-li-title">{{ item.title }}</router-link>
            <span class="abs tags-li-icon" @click="closeTags(index)" v-if="item.path !== '/home'"
              ><i class="el-icon-close"></i
            ></span>
          </li>
        </ul>
      </div>
    </div>
    <div class="tags-close-box">
      <el-dropdown @command="handleTags">
        <el-button size="mini" icon="el-icon-menu"></el-button>
        <template #dropdown>
          <el-dropdown-menu size="small">
            <el-dropdown-item command="refresh" icon="el-icon-refresh">刷新当前</el-dropdown-item>
            <el-dropdown-item command="close" icon="el-icon-switch-button"
              >关闭当前</el-dropdown-item
            >
            <el-dropdown-item command="other" icon="el-icon-delete">关闭其他</el-dropdown-item>
            <el-dropdown-item command="all" icon="el-icon-folder-delete">关闭所有</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>
<script>
import BScroll from '@better-scroll/core'
import { mapGetters } from 'vuex'
export default {
  inject: ['reloadRouter'],
  data() {
    return {
      scroll: '',
      showTags: true // 显示标签菜单栏
    }
  },
  computed: {
    ...mapGetters(['getterTagsList', 'getterKeepAliveInclude'])
  },
  watch: {
    $route(to, from) {
      this.setTags(to.path, to.fullPath)
      this.toKeepAlive(to, from)
    }
  },
  mounted() {
    this.init()
    // 关闭当前页面的标签页-跳转到指定页
    // this.$store.commit('closeCurrentTag', {
    //   $router: this.$router,
    //   fromPath: this.$route.path,
    //   toPath: '/propList' // 传就跳转到自定页， 不传就跳转到上一页
    // })
  },
  methods: {
    // 初始化
    init() {
      this.setTags(this.$route.path, this.$route.fullPath)
      this.toKeepAlive(this.$route)
    },
    // 滚动初始化
    scrollInit() {
      this.$nextTick(() => {
        if (!this.scroll) {
          this.scroll = new BScroll(this.$refs.personWrap, {
            // probeType: 3,
            scrollX: true,
            scrollY: false,
            useTransition: false,
            click: true,
            taps: false,
            swipeTime: 1000,
            bounce: {
              bottom: false,
              left: false,
              right: false,
              top: false
            }
          })
        } else {
          // refresh better-scroll API
          // 有个时候，滚动区域的内容并不是写死的，会发生变化，
          // 当DOM结构发生改变时应重新计算 BetterScroll 以确保滚动正常工作。
          this.scroll.refresh()
          // 滚动到最右端
          // this.scroll.scrollTo(this.scroll.maxScrollX, 0)
        }
      })
    },
    // 判断是否是首页
    isNoClose(fullPath) {
      return fullPath !== '/home'
    },
    // 判断当前路由
    isActive(fullPath) {
      return fullPath === this.$route.fullPath
    },
    // 关闭当前标签
    closeTags(index) {
      const delItem = this.getterTagsList[index]
      this.$store.commit('delTagsItem', { index }) // 删除对应标签
      this.$store.commit('clearKeepAlive', { name: this.$route.name }) // 清空对应缓存
      // 关闭当前标签-跳转到上一个标签或者首页
      const item = this.getterTagsList[index]
        ? this.getterTagsList[index]
        : this.getterTagsList[index - 1]
      if (item) {
        // delItem.path === this.$route.fullPath && this.$router.push(item.path)
        delItem.path === this.$route.path && this.$router.push(item.fullPath)
      } else {
        this.$router.push('/home')
      }
      this.scrollInit()
    },
    // 操作菜单关闭
    handleTags(command) {
      // 刷新当前页面
      if (command === 'refresh') {
        this.$store.commit('clearKeepAlive', { name: this.$route.name }) // 清空对应缓存
        this.reloadRouter() // 刷新
        this.$nextTick(() => {
          this.toKeepAlive(this.$route) // 加入缓存
        })
      }
      // 关闭当前页面
      if (command === 'close') {
        let _index = -1
        const _isExist = this.getterTagsList.some((item, index) => {
          if (item.path === this.$route.path) {
            _index = index
          }
          return item.path === this.$route.path
        })
        if (this.$route.path === '/home') {
          this.$message({ message: '不能关闭首页' })
          return
        }
        if (_isExist) {
          this.closeTags(_index)
        }
      }
      // 关闭所有-回到首页
      if (command === 'all') {
        this.$store.commit('clearTags')
        if (this.$route.path !== '/home') {
          this.$router.push('/home')
        }
        this.scrollInit()
      }
      // 关闭其他-保留首页
      if (command === 'other') {
        let curItem = this.getterTagsList.filter((item) => {
          return item.fullPath === this.$route.fullPath
        })
        if (curItem[0].fullPath === '/home') {
          curItem = []
        }
        this.$store.commit('closeTagsOther', curItem)
        const _route = this.$route
        this.$store.commit('clearOtherKeepAlive', _route)
        this.scrollInit()
      }
    },
    // 设置标签
    setTags(path, fullPath) {
      // some() 方法会依次执行数组的每个元素
      // 如果有一个元素满足条件，则表达式返回true , 剩余的元素不会再执行检测
      // 如果没有满足条件的元素，则返回false
      const isExist = this.getterTagsList.some((item) => {
        return item.fullPath === fullPath
      })
      if (!isExist) {
        if (this.getterTagsList.length >= 50) {
          this.$store.commit('delTagsItem', { index: 0 })
        }
        this.$store.commit('setTagsItem', {
          path: path,
          fullPath: fullPath,
          title: this.$route.meta.title,
          name: this.$route.name
        })
        this.scrollInit()
      } else {
        this.reloadRouter()
      }
    },
    // 设置进入的路由加入缓存
    toKeepAlive(to) {
      const _data = {
        to
      }
      this.$store.commit('setKeepAlive', _data)
    }
  }
}
</script>
<style lang="scss" scoped>
.box {
  background: #fff;
  .tags-box {
    position: relative;
    height: 34px;
    overflow: hidden;
    background: #fff;
    margin-right: 50px;
    box-shadow: 0 5px 10px #ddd;
    .scroll-wrapper {
      flex-grow: 1;
      height: 34px;
      white-space: nowrap;
      .scroll-content {
        display: inline-block;
        padding-right: 20px;
      }
      .tags-li {
        display: inline-block;
        margin: 5px 0 2px 8px;
        border-radius: 3px;
        font-size: 12px;
        overflow: hidden;
        cursor: pointer;
        height: 23px;
        line-height: 23px;
        border: 1px solid #e9eaec;
        background: #fff;
        padding: 0 10px;
        vertical-align: middle;
        color: #666;
        -webkit-transition: all 0.3s ease-in;
        -moz-transition: all 0.3s ease-in;
        transition: all 0.3s ease-in;
        .tags-li-icon {
          display: inline-block;
          text-align: center;
          line-height: 14px;
          width: 10px;
          height: 20px;
          right: 8px;
          top: 4px;
          font-size: 12px;
        }
      }
      .tags-li-right {
        padding: 0 20px 0 10px;
      }

      .tags-li:not(.active):hover {
        background: #f8f8f8;
      }

      .tags-li.active {
        color: #409eff;
        background: #ecf5ff;
        border-color: #b3d8ff;
        animation: bounce-in 0.25s;
      }
      .tags-li-title {
        float: left;
        max-width: 80px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        /*margin-right: 5px;*/
        color: #666;
      }
      .tags-li.active .tags-li-title {
        color: #409eff;
      }
    }
  }
  .tags-close-box {
    position: absolute;
    right: 0;
    top: 0;
    box-sizing: border-box;
    padding-top: 1px;
    text-align: center;
    width: 50px;
    height: 34px;
    background: #fff;
    box-shadow: -3px 0 15px 3px rgba(0, 0, 0, 0.1);
    z-index: 10;
  }
  @keyframes bounce-in {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.25);
    }
    100% {
      transform: scale(1);
    }
  }
}
</style>
