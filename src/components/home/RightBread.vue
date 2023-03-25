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
import { reactive, onMounted, ref, computed, nextTick } from 'vue'
import { useRoute, onBeforeRouteUpdate } from 'vue-router'
const route = useRoute()
const state = reactive({
  currentPathName: '',
  currentPathNameParent: '',
  currentPathNameParentParent: ''
})

onMounted(() => {
  state.currentPathName = route.meta.title as string
  state.currentPathNameParentParent = route.matched[0].meta.title as string
})

onBeforeRouteUpdate((to: any) => {
  state.currentPathName = to.meta.title as string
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
