<!--数据集中心-->
<template>
  <div class="box">
    <p>数据集中心</p>
    <div>
      <button v-has-permission="['查看']">查看</button>
      <button v-has-permission="['删除']">删除</button>
    </div>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
    <p>数据集中心</p>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
onMounted(() => {
  console.log('数据集中心')
})
</script>

<style lang="scss" scoped>
.box {
  p {
    font-size: 150px;
    margin-top: 100px;
  }
}
</style>
