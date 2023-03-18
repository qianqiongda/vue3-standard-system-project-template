<template>
  <el-dropdown trigger="click" class="international" size="default" @command="handleSetLanguage">
    <div>
      <span class="el-dropdown-link" :style="{ color: textColor }"
        >{{ language }}<i class="el-icon-arrow-down el-icon--right"></i
      ></span>
    </div>
    <el-dropdown-menu slot="dropdown">
      <el-dropdown-item command="zh">中文</el-dropdown-item>
      <el-dropdown-item command="en">English</el-dropdown-item>
      <!--       <el-dropdown-item command="in">Indonesia</el-dropdown-item>-->
    </el-dropdown-menu>
  </el-dropdown>
</template>
<script>
import { mapMutations } from 'vuex'
// import UserApi from '@/api/User'
export default {
  inject: ['reload'],
  props: {
    textColor: {
      type: String,
      default: '#ffffff'
    }
  },
  data() {
    return {
      language: ''
    }
  },
  mounted() {
    if (
      (this.$route.query.language === 'zh' || this.$route.query.language === 'en') &&
      this.$route.query.language !== localStorage.lang
    ) {
      this.handleSetLanguage(this.$route.query.language)
    } else if (localStorage.lang !== 'zh' && localStorage.lang !== 'en') {
      this.handleSetLanguage('en')
    }
    const _lang = localStorage.lang || 'en'
    this.getLanguage(_lang)
  },
  watch: {
    $route(to, form) {
      if (this.$route.query.language) {
        // url语言切换 language='zh' 或 language='en'
        if (this.$route.query.language === 'zh' || this.$route.query.language === 'en') {
          this.handleSetLanguage(this.$route.query.language)
        } else {
          this.$message.error('Illegal language type')
        }
      }
    }
  },
  methods: {
    ...mapMutations(['UPDATE_LANG']),
    handleSetLanguage(lang) {
      this.$i18n.locale = lang
      localStorage.setItem('lang', lang) // 存储到localStorage
      this.reload()
      // 非zh 并且非en 就拦截
      // if (lang !== 'zh' && lang !== 'en') {
      //   return false
      // }
      // const params = {
      //   lang: lang
      // }
      // UserApi.SetAdminLang(params).then(data => {
      //   if (data.code === 0) {
      //     this.$i18n.locale = lang
      //     localStorage.setItem('lang', lang) // 存储到localStorage
      //     this.reload()
      //     // this.$router.go(0)
      //   } else {
      //     this.$message.error(data.msg)
      //   }
      // })
    },
    getLanguage(val) {
      if (val === 'zh') {
        this.language = '中文'
      }
      if (val === 'en') {
        this.language = 'English'
      }
      // if (val === 'in') {
      //   this.language = 'Indonesia'
      // }
      this.UPDATE_LANG(val) // 存储到State
    }
  }
}
</script>
<style scoped>
.international {
  font-size: 14px;
  cursor: pointer;
}
</style>
