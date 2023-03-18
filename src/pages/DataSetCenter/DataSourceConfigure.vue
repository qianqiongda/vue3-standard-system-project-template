<!--数据源配置-->
<template>
  <div>
    <el-table
      ref="multipleTable"
      v-loading="loading"
      :data="tableData"
      class="mt20"
      tooltip-effect="dark"
      size="mini"
      border
      stripe
      :header-cell-style="tableHeaderStyle"
      :cell-style="tableHeaderStyle"
    >
      <el-table-column type="index" label="序号" width="100"></el-table-column>
      <el-table-column prop="dsName" label="数据源模块"></el-table-column>
      <el-table-column prop="dsItemName" label="数据源名称"></el-table-column>
      <el-table-column label="是否启用">
        <template slot-scope="scope">
          <el-switch
            v-model="scope.row.status"
            active-color="#13ce66"
            inactive-color="#ff4949"
            :active-value="1"
            :inactive-value="0"
            @change="updateStatus(scope.row.dsItemCode, scope.row.status)"
          >
          </el-switch>
        </template>
      </el-table-column>
      <el-table-column prop="operator" label="修改人"></el-table-column>
      <el-table-column prop="createTime" label="创建时间"></el-table-column>
      <el-table-column prop="updateTime" label="更新时间"></el-table-column>
    </el-table>
    <!--分页 S-->
    <div class="pt30 pb10 tc">
      <el-pagination
        background
        layout="prev, pager, next, jumper, sizes, total"
        :page-size="pageSize"
        :current-page="page"
        :total="totalCount"
        :page-sizes="[50, 100, 500]"
        @current-change="changePage"
        @size-change="changePageSize"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import Api from '@/api/DataSetCenter'
export default {
  name: 'DataSourceConfigure',
  data() {
    return {
      loading: false,
      pageSize: 50,
      page: 1,
      totalCount: 0,
      tableData: [],
      tableHeaderStyle: {
        'text-align': 'center'
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    // 分页
    changePage(val) {
      this.page = val
      this.getList()
    },
    changePageSize(pageSize) {
      this.pageSize = pageSize
      this.getList()
    },
    // 数据源列表
    getList() {
      this.loading = true
      const params = {
        pageNum: this.page,
        pageSize: this.pageSize
      }
      Api.getDsList(params).then((data) => {
        this.loading = false
        if (data.code === 0) {
          this.tableData = data.result.records
          this.totalCount = data.result.total
        } else {
          this.$message({ message: data.msg, type: 'error' })
        }
      })
    },
    // 更新数据源
    updateStatus(dsItemCode, status) {
      const params = {
        dsItemCode,
        status
      }
      Api.updateDsStatus(params).then((data) => {
        if (data.code === 0) {
          this.$message({ message: '更改成功', type: 'success' })
          this.getList()
        } else {
          this.$message({ message: data.msg, type: 'error' })
        }
      })
    }
  }
}
</script>

<style scoped></style>
