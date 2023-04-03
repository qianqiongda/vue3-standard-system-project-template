<!-- 面包屑组件 -->
<template>
  <el-breadcrumb class="bread-crumb" separator="/">
    <el-breadcrumb-item>首页</el-breadcrumb-item>
    <el-breadcrumb-item
      v-if="state.currentPathNameParentParent != '' && state.currentPathNameParentParent != '首页'"
    >
      {{ state.currentPathNameParentParent }}
    </el-breadcrumb-item>
    <el-breadcrumb-item v-if="state.currentPathName != ''">{{
      state.currentPathName
    }}</el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import { reactive, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()
const state = reactive({
  currentPathName: '',
  currentPathNameParent: '',
  currentPathNameParentParent: ''
})
// 监听路由变化
watch(
  () => router.currentRoute.value,
  (to: any) => {
    state.currentPathName = to.meta.title as string
    state.currentPathNameParentParent = route.matched[0].meta.title as string
  },
  { immediate: true }
)
// 加载后运行
onMounted(() => {
  state.currentPathName = route.meta.title as string
  state.currentPathNameParentParent = route.matched[0].meta.title as string
})
</script>
<style lang="scss" scoped>
.bread-crumb {
  display: inline-block;
  vertical-align: middle;
  margin-left: 15px;
  :deep(.el-breadcrumb__separator) {
    margin: 0 5px;
  }

  :deep(.el-breadcrumb__item + .el-breadcrumb__item) {
    .el-breadcrumb__inner {
      color: #97a8be;
    }
  }
}
</style>
