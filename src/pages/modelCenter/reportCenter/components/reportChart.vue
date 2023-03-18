<template>
  <div style="padding: 0 30px">
    <el-row :gutter="50">
      <el-col :span="12">
        <div class="item">
          <p>结果表</p>
          <el-image
            fit="cover"
            :src="urls.modelResultPath"
            :preview-src-list="[urls.modelResultPath]"
            alt=""
          />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="item">
          <p>AUC曲线图</p>
          <el-image fit="cover" :src="urls.aucPath" :preview-src-list="[urls.aucPath]" alt="" />
        </div>
      </el-col>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="12">
        <div class="item">
          <p>KS曲线图</p>
          <el-image fit="cover" :src="urls.ksPath" :preview-src-list="[urls.ksPath]" alt="" />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="item">
          <p>五折交叉结果图</p>
          <el-image fit="cover" :src="urls.crossPath" :preview-src-list="[urls.crossPath]" alt="" />
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import API from '@/api/modelCenter'

export default {
  data() {
    return {
      urls: {
        aucPath: '',
        crossPath: '',
        ksPath: '',
        modelResultPath: ''
      }
    }
  },
  created() {
    this.init()
  },
  activated() {
    this.init()
  },
  methods: {
    init() {
      API.getReportPaths({ modelNo: this.$route.query.modelNo }).then((data) => {
        if (data.code === 0) {
          this.urls = data.result
        } else {
          this.$message({ message: data.msg, type: 'warning' })
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.item {
  width: 500px;
  max-height: 500px;
  overflow: hidden;
  margin-bottom: 30px;
  p {
    margin: 15px 0;
  }
  image {
    width: 500px;
    height: auto;
  }
}
</style>
