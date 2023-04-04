<!--数据集中心-->
<template>
  <div>
    <p>数据集中心</p>
    <div>
      <button v-has-permission="['查看']">查看</button>
      <button v-has-permission="['删除']">删除</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
onMounted(() => {
  console.log('数据集中心')
})
</script>

<style scoped></style>
