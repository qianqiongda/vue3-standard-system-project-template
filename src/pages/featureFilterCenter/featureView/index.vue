<!--任务列表-->
<template>
  <div>
    <el-form :model="search" ref="searchForm" :inline="true">
      <el-form-item label="特征筛选状态" prop="status">
        <el-select v-model="search.status" placeholder="请选择">
          <el-option label="全部" value=""></el-option>
          <el-option
            v-for="item in $Config.featureFilterStatus"
            :key="item.val"
            :label="item.name"
            :value="item.val"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="数据集编号" prop="datasetNo">
        <el-input
          v-model="search.datasetNo"
          placeholder="请输入数据集编号"
          clearable
          @keyup.enter.native="handlesearch"
        />
      </el-form-item>
      <el-form-item label="筛选任务编号" prop="featureTaskNo">
        <el-input
          v-model="search.featureTaskNo"
          placeholder="请输入筛选任务编号"
          clearable
          @keyup.enter.native="handlesearch"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" @click="handlesearch">查询</el-button>
        <el-button icon="el-icon-refresh" @click="resetsearch">清空</el-button>
      </el-form-item>
    </el-form>
    <el-table class="mt10" border stripe v-loading="loading" :data="tableList">
      <el-table-column type="index" width="50" label="序号" />
      <el-table-column label="数据集单号" align="center" prop="datasetNo" width="230" />
      <el-table-column label="数据集名称" align="center" prop="datasetName" />
      <el-table-column label="筛选任务单号" align="center" prop="featureTaskNo" width="200" />
      <el-table-column label="筛选任务名称" align="center" prop="featureTaskName" />
      <el-table-column
        label="特征筛选状态"
        align="center"
        prop="status"
        :formatter="featureFilterStatus"
      />
      <el-table-column label="特征筛选时间" align="center" prop="selectionTime" width="150" />
      <el-table-column label="特征筛选完成时间" align="center" prop="finishTime" width="150" />
      <el-table-column label="特征筛选创建人" align="center" prop="featureOperator" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            type="text"
            @click="handleView(scope.row)"
            v-if="scope.row.status === 2"
            v-hasPermi="['查看']"
            >查看</el-button
          >
        </template>
      </el-table-column>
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
import * as filters from '@/assets/js/filters'
export default {
  name: 'featureView',
  components: {},
  data() {
    return {
      // 遮罩层
      loading: false,
      // 查询参数
      search: {
        datasetNo: '',
        featureTaskNo: '',
        status: ''
      },
      pages: {
        current: 1,
        total: 0,
        pageSize: 50
      },
      // 表格数据
      tableList: []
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
        ...this.search
      }
      API.getFeatureTaskList(params).then((data) => {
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
    featureFilterStatus(row, column) {
      return filters.optionVal(row.status, this.$Config.featureFilterStatus)
    },
    /** 搜索按钮操作 */
    handlesearch() {
      this.search.pageNum = 1
      this.getList(1)
    },
    /** 重置按钮操作 */
    resetsearch() {
      this.$refs.searchForm.resetFields()
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.$router.push({ path: `/featureResultView?id=${row.featureTaskNo}` })
    }
  }
}
</script>
