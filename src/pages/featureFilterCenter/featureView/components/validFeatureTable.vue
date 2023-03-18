<template>
  <div>
    <el-table
      class="mt10"
      border
      stripe
      v-loading="loading"
      :data="tableList"
      @sort-change="sortChange"
    >
      <el-table-column type="index" width="50" label="序号" />
      <el-table-column label="特征名称" align="center" prop="featureName" />
      <el-table-column label="训练集覆盖率" align="center" sortable="custom" prop="coverTrain" />
      <el-table-column label="测试集覆盖率" align="center" sortable="custom" prop="coverTest" />
      <el-table-column label="训练集KS" align="center" sortable="custom" prop="ksTrain" />
      <el-table-column label="测试集KS" align="center" sortable="custom" prop="ksTest" />
      <el-table-column label="训练集IV" align="center" sortable="custom" prop="ivTrain" />
      <el-table-column label="测试集IV" align="center" sortable="custom" prop="ivTest" />
      <el-table-column label="PSI" align="center" sortable="custom" prop="psiTrainTest" />
    </el-table>
    <el-pagination
      class="tc mt20"
      v-show="pages.total > 0"
      layout="prev, pager, next, jumper, sizes, total"
      :page-size="pages.pageSize"
      :current-page="pages.current"
      :total="pages.total"
      :page-sizes="[50, 100, 500]"
      @current-change="changePage"
      @size-change="changePageSize"
    >
    </el-pagination>
  </div>
</template>

<script>
import API from '@/api/featureFilterCenter'
export default {
  components: {},
  data() {
    return {
      // 遮罩层
      loading: false,
      options: {},
      confirmDialog: {
        visible: false
      },
      pages: {
        current: 1,
        total: 0,
        pageSize: 50,
        orderBy: 'cover_train',
        sortOrder: false
      },
      // 表格数据
      tableList: []
    }
  },
  watch: {
    $route(to, from) {
      if (this.$route.query.id) {
        this.getList(1)
      }
    }
  },
  created() {
    this.getList(1)
  },
  methods: {
    /** 查询列表 */
    getList(page) {
      this.loading = true
      const params = {
        page: page,
        pageSize: this.pages.pageSize,
        sortOrder: this.pages.sortOrder,
        featureTaskNo: this.$route.query.id,
        orderBy: this.pages.orderBy
      }
      API.getValidFeatureList(params).then((data) => {
        this.loading = false
        if (data.code === 0) {
          this.tableList = data.result.records
          this.pages.total = data.result.total
          this.pages.current = data.result.current
        } else {
          this.$message({ message: data.msg, type: 'warning' })
        }
      })
    },
    // 分页
    changePage(curPage) {
      this.getList(curPage)
    },
    // 分页
    changePageSize(pageSize) {
      this.pages.pageSize = pageSize
      this.getList(1)
    },
    sortChange(obj) {
      if (obj.order === 'ascending') {
        this.pages.sortOrder = true
      } else if (obj.order === 'descending') {
        this.pages.sortOrder = false
      }
      this.pages.orderBy = this.strHandle(obj.prop)
      this.getList(this.pages.current)
    },
    // 处理驼峰字符串 code -> code, strCode-> str_code
    strHandle(str) {
      const arr = str.match(/[A-Z]?[a-z]{1,}/g)
      if (arr) {
        return arr.reduce((pre, cur, index) => {
          return pre + (index > 0 ? '_' : '') + cur.toLowerCase()
        }, '')
      } else {
        return str
      }
    }
  }
}
</script>

<style scoped></style>
