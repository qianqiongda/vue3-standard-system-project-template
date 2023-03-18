<template>
  <el-breadcrumb class="bread-crumb" separator="/">
    <el-breadcrumb-item>首页</el-breadcrumb-item>
    <el-breadcrumb-item
      v-if="currentPathNameParentParent != '' && currentPathNameParentParent != '首页'"
    >
      {{ currentPathNameParentParent }}
    </el-breadcrumb-item>
    <el-breadcrumb-item v-if="currentPathName != ''">{{ currentPathName }}</el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script>
export default {
  data() {
    return {
      currentPathName: '',
      currentPathNameParent: '',
      currentPathNameParentParent: ''
    }
  },
  watch: {
    $route(to, from) {
      // 监听路由改变
      this.currentPathName = to.meta.title
      this.currentPathNameParentParent = this.$route.matched[0].meta.title
    }
  },
  mounted() {
    this.currentPathName = this.$route.meta.title
    this.currentPathNameParentParent = this.$route.matched[0].meta.title
  },
  methods: {}
}
</script>

<style lang="scss" scoped>
.bread-crumb {
  display: inline-block;
  vertical-align: middle;
  margin-left: 25px;
  ::v-deep .el-breadcrumb__separator {
    margin: 0 5px;
  }

  ::v-deep .el-breadcrumb__item + .el-breadcrumb__item {
    .el-breadcrumb__inner {
      color: #97a8be;
    }
  }
}
</style>
