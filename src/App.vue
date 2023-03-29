<template>
  <RouterView v-if="state.isRouterAlive" />
</template>
<script setup lang="ts">
import { onMounted, provide, nextTick, reactive } from 'vue'
import { RouterView } from 'vue-router'

// 状态管理
const state = reactive({
  isRouterAlive: true
})

// 重新加载路由
const reload = async (): Promise<void> => {
  console.log('reload')
  state.isRouterAlive = false
  await nextTick()
  state.isRouterAlive = true
}
provide('reload', reload)

onMounted(() => {
  console.info('系统环境变量：', import.meta.env)
})
</script>
<style scoped lang="scss"></style>
