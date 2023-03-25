<!--任务列表-->
<template>
  <div>
    <el-form :model="search" ref="searchForm" :inline="true">
      <el-form-item label="建模状态" prop="modelStatus">
        <el-select v-model="search.modelStatus" placeholder="请选择">
          <el-option label="全部" value=""></el-option>
          <el-option
            v-for="item in $Config.modelingStatus"
            :key="item.val"
            :label="item.name"
            :value="item.val"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="审核状态" prop="auditStatus">
        <el-select v-model="search.auditStatus" placeholder="请选择">
          <el-option label="全部" value=""></el-option>
          <el-option
            v-for="item in $Config.ApproveStatus"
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
      <el-form-item label="建模编号" prop="modelNo">
        <el-input
          v-model="search.modelNo"
          placeholder="请输入建模编号"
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
      <el-table-column label="数据集编号" align="center" width="230">
        <template slot-scope="scope">
          <el-button type="link" @click="viewDataset(scope.row)">{{
            scope.row.datasetNo
          }}</el-button>
        </template>
      </el-table-column>
      <el-table-column label="数据集名称" align="center" prop="datasetName" width="180" />
      <el-table-column label="筛选任务编号" align="center" width="180">
        <template slot-scope="scope">
          <el-button type="link" @click="viewFeatureTask(scope.row)">{{
            scope.row.featureTaskNo
          }}</el-button>
        </template>
      </el-table-column>
      <el-table-column label="筛选任务名称" align="center" prop="featureTaskName" width="180" />
      <el-table-column label="建模编号" align="center" prop="modelNo" width="180" />
      <el-table-column label="模型名称" align="center" prop="modelName" width="150" />
      <el-table-column label="模型类型" align="center" :formatter="modelTypeFormat" width="80" />
      <el-table-column
        label="建模状态"
        align="center"
        :formatter="modelingStatusFormat"
        width="100"
      />
      <el-table-column label="建模创建人" align="center" prop="modelOperator" width="120" />
      <el-table-column label="建模创建时间" align="center" prop="modelTime" width="150" />
      <el-table-column
        label="审核状态"
        align="center"
        :formatter="ApproveStatusFormat"
        width="100"
      />
      <el-table-column label="操作" align="center" fixed="right" width="120">
        <template slot-scope="scope">
          <el-button
            type="link"
            v-if="scope.row.status === 2"
            @click="handleView(scope.row)"
            v-hasPermi="['查看']"
            >查看</el-button
          >
          <el-button
            type="link"
            v-if="scope.row.status === 2 && scope.row.auditStatus === 1"
            @click="giveReview(scope.row)"
            v-hasPermi="['送审']"
            >送审</el-button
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
import API from '@/api/modelCenter'
import * as filters from '@/assets/js/filters'
export default {
  name: 'reportCenter',
  components: {},
  data() {
    return {
      // 遮罩层
      loading: false,
      options: {},
      // 查询参数
      search: {
        auditStatus: '',
        datasetNo: '',
        featureTaskNo: '',
        modelNo: '',
        modelStatus: ''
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
        auditStatus: this.search.auditStatus,
        datasetNo: this.search.datasetNo,
        featureTaskNo: this.search.featureTaskNo,
        modelNo: this.search.modelNo,
        modelStatus: this.search.modelStatus
      }
      API.reportPage(params).then((data) => {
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
    modelTypeFormat(row, column) {
      return filters.optionVal(row.modelType, this.$Config.modelType)
    },
    modelingStatusFormat(row, column) {
      return filters.optionVal(row.status, this.$Config.modelingStatus)
    },
    ApproveStatusFormat(row, column) {
      if (row.status === 2) {
        return filters.optionVal(row.auditStatus, this.$Config.ApproveStatus)
      } else {
        return ''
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
    handleView(row) {
      this.$router.push({ path: `/reportChart?modelNo=${row.modelNo}` })
    },
    // 送审
    giveReview(row) {
      const params = {
        auditStatus: 2,
        modelNo: row.modelNo
      }
      API.updateModelStatus(params).then((data) => {
        if (data.code === 0) {
          this.getList(this.pages.current)
          this.$message({ message: data.msg, type: 'success' })
        } else {
          this.$message({ message: data.msg, type: 'warning' })
        }
      })
    },
    viewDataset(row) {
      this.$router.push({ path: `/ViewDataSet?type=view&datasetNo=${row.datasetNo}` })
    },
    viewFeatureTask(row) {
      this.$router.push({ path: `/featureResultView?id=${row.featureTaskNo}` })
    }
  }
}
</script>
