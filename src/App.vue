<template>
  <RouterView />
</template>
<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
onMounted(() => {
  console.info('系统环境变量：', import.meta.env)
})
</script>
<style scoped lang="scss"></style>
