<template>
  <el-dropdown trigger="click" class="international" size="small" @command="handleSetLanguage">
    <div>
      <span class="el-dropdown-link" :style="{ color: props.textColor }"
        >{{ state.language }}<el-icon><ArrowRight /></el-icon> ></span
      >
    </div>
    <el-dropdown-menu>
      <template #dropdown>
        <el-dropdown-item v-for="(item, index) in languageArr" :command="item.value" :key="index">{{
          item.name
        }}</el-dropdown-item>
      </template>
    </el-dropdown-menu>
  </el-dropdown>
</template>
<script setup lang="ts">
import { reactive, onMounted, ref, watch, inject } from 'vue'
import { ArrowRight } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { globalConfig } from '@/globalSettings'
const router = useRouter()
// const route = useRoute()
// const reload: any = inject('reload')
const {
  setting: { defaultLang }
} = globalConfig
// 参数管理
const props = defineProps({
  textColor: {
    type: String,
    default: '#666666'
  }
})
// 状态管理
const state = reactive({
  language: ''
})
// 语言配置
const languageArr = ref([
  { name: '中文', value: 'zh' },
  { name: 'English', value: 'en' }
])
// 设置语言
const { locale } = useI18n()
const handleSetLanguage = (lang: string) => {
  state.language = lang
  localStorage.setItem('lang', lang) // 存储到localStorage
  locale.value = lang
  reload()
}
// 获取语言配置
const getLanguage = () => {
  const _lang = localStorage.lang || defaultLang
  const exist = languageArr.value.some((i) => i.value === _lang)
  if (exist) {
    handleSetLanguage(_lang)
  }
}

// 刷新网页
const reload = () => {
  console.log('reload')
  // router.go(0)
}

// 监听路由变化
// watch(
//   () => router.currentRoute.value,
//   () => {
//     getLanguage()
//   },
//   { immediate: true }
// )

onMounted(() => {
  getLanguage()
})
</script>
<style scoped lang="scss">
.international {
  font-size: 14px;
  cursor: pointer;
}
</style>
