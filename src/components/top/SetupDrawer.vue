<template>
  <div class="box">
    <el-icon @click="toggleDrawer" color="#333"><Setting /></el-icon>
    <el-drawer v-model="state.drawer" direction="rtl" :title="state.title" size="280px">
      <el-scrollbar class="theme-scrollbar">
      <div class="el-drawer__body">
        <el-form ref="form" :model="state.theme" label-position="left" label-width="40px">
          <el-divider content-position="left">
            <el-icon><Tools /></el-icon>常用设置
          </el-divider>
          <el-form-item>
            <template #label>
              <label class="el-form-item__label">布局</label>
            </template>
            <el-select v-model="theme.layout">
              <el-option v-for="item in layoutArr" :key="item.value" :value="item.value" :label="item.name"/>
            </el-select>
          </el-form-item>
          <el-form-item label="主题">
            <el-select v-model="theme.themeName" @change="setTheme">
              <el-option v-for="item in themeArr" :key="item.value" :value="item.value" :label="item.name"/>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
    </el-scrollbar>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Setting, Tools } from '@element-plus/icons-vue'
import { globalConfig } from '@/globalSettings'
// import { ElMessage } from 'element-plus'
const { theme } = globalConfig
// 状态管理
const state = reactive({
  title: '主题配置',
  drawer: false,
  theme: theme
})
// 布局数据
const layoutArr = ref([
  {name: '纵向', value: 'vertical'},
  {name: '横向', value: 'horizontal'},
  {name: '分栏', value: 'column'}
])
// 主题数据
const themeArr = ref([
  {name: '默认', value: 'default'},
  {name: '海洋之心', value: 'ocean'},
  {name: '绿荫草场', value: 'green'},
  {name: '碰触纯白', value: 'white'},
])

// 主题切换
const setTheme = () => {
  console.log('setTheme')
}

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
