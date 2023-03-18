<!--任务列表-->
<template>
  <div>
    <el-card class="box-card">
      <feature-filter-condition
        :type="1"
        @callback="featureFilterCallback"
      ></feature-filter-condition>
    </el-card>
    <el-card class="box-card mt10">
      <el-form :model="search" ref="searchForm" :inline="true">
        <el-form-item label="数据集编号" prop="datasetNo">
          <el-input
            v-model="search.datasetNo"
            placeholder="请输入数据集编号"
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
        <el-table-column label="数据集编号" align="center" prop="datasetNo" />
        <el-table-column label="数据集名称" align="center" prop="datasetName" />
        <el-table-column
          label="数据集状态"
          align="center"
          prop="status"
          :formatter="datasetStatus"
        />
        <el-table-column label="数据集完成时间" align="center" prop="finishTime" />
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button type="text" @click="handleView(scope.row)" v-hasPermi="['特征筛选']"
              >特征筛选</el-button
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
    </el-card>
    <confirm-dialog
      :dialogVisible.sync="confirmDialog.visible"
      :row-data="confirmDialog.data"
    ></confirm-dialog>
  </div>
</template>

<script>
import API from '@/api/featureFilterCenter'
import * as filters from '@/assets/js/filters'
import featureFilterCondition from '@/components/featureFilterCondition'
import confirmDialog from '@/pages/featureFilterCenter/featureFilter/components/confirmDialog'
export default {
  components: {
    featureFilterCondition,
    confirmDialog
  },
  data() {
    return {
      // 遮罩层
      loading: false,
      // 查询参数
      search: {
        datasetNo: ''
      },
      confirmDialog: {
        visible: false,
        data: {}
      },
      featureConf: {},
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
        pageNum: page,
        pageSize: this.pages.pageSize,
        datasetNo: this.search.datasetNo
      }
      API.queryFeatureList(params).then((data) => {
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
    datasetStatus(row, column) {
      return filters.optionVal(row.status, this.$Config.dataSetStatus)
    },
    featureFilterCallback(obj) {
      if (obj.flag) {
        this.featureConf = obj.data
      }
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
    /** 新增按钮操作 */
    handleAdd() {},
    /** 查看按钮操作 */
    handleView(row) {
      this.confirmDialog.data = {
        datasetNo: row.datasetNo,
        selectionConf: this.featureConf
      }
      this.confirmDialog.visible = true
    }
  }
}
</script>
