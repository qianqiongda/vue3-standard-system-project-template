<template>
  <div class="box">
    <el-icon @click="toggleDrawer" color="#333"><Setting /></el-icon>
    <el-drawer v-model="state.drawer" direction="rtl" :title="state.title">
      <span>Hi, there!</span>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { Setting } from '@element-plus/icons-vue'
// import { ElMessage } from 'element-plus'
// 状态管理
const state = reactive({
  title: '主题配置',
  drawer: false
})
// 展开收起
const toggleDrawer = () => {
  state.drawer = true
}
</script>
<style lang="scss" scoped>
.box {
  display: inline-block;
  margin-right: 20px;
  cursor: pointer;
}
</style>
