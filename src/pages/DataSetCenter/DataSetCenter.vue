<!--数据集中心-->
<template>
  <div>
    <div class="search-bar">
      <el-form :model="search" size="small" inline ref="searchForm">
        <el-form-item label="数据集编号:" prop="datasetNo">
          <el-input
            v-model="search.datasetNo"
            placeholder="请输入数据集编号"
            style="width: 250px"
          ></el-input>
        </el-form-item>
        <el-form-item label="数据集状态:" prop="status">
          <el-select v-model="search.status" placeholder="请选择">
            <el-option value="" label="全部"></el-option>
            <el-option
              v-for="item in $Config.dataSetStatus"
              :key="item.val"
              :label="item.name"
              :value="item.val"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="searchFn">查询</el-button>
          <el-button @click="clearSearch('searchForm')">清空</el-button>
        </el-form-item>
        <el-form-item class="fr">
          <el-button
            type="primary"
            icon="el-icon-circle-plus-outline"
            v-if="isHaveAdd"
            @click="addDataSet"
            >新增数据集</el-button
          >
        </el-form-item>
      </el-form>
    </div>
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
      <el-table-column prop="datasetNo" label="数据集编号"></el-table-column>
      <el-table-column prop="datasetName" label="数据集名称"></el-table-column>
      <el-table-column label="数据集状态" width="120">
        <template slot-scope="scope">
          {{ scope.row.status | optionVal($Config.dataSetStatus) }}
        </template>
      </el-table-column>
      <el-table-column prop="operator" label="创建人" width="120"></el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="200"></el-table-column>
      <el-table-column prop="finishTime" label="完成时间" width="200"></el-table-column>
      <el-table-column label="操作" width="120">
        <template slot-scope="scope">
          <el-button type="text" v-if="isHaveView" @click="view(scope.row.datasetNo)"
            >查看</el-button
          >
        </template>
      </el-table-column>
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
  name: 'DataSetCenter',
  data() {
    return {
      search: {
        datasetNo: '', // 数据集编号
        status: '' // 数据集状态
      },
      loading: false,
      pageSize: 50,
      page: 1,
      totalCount: 0,
      tableData: [],
      tableHeaderStyle: {
        'text-align': 'center'
      },
      isCache: false // 是否缓存
    }
  },
  computed: {
    getChildrenArr() {
      return this.$Utils.getChildrenPower(this.$route.matched[1].path)
    },
    isHaveView() {
      return this.$Utils.HavePowerFn(this.getChildrenArr, '查看') // 查看
    },
    isHaveAdd() {
      return this.$Utils.HavePowerFn(this.getChildrenArr, '新增数据集按钮') // 新增数据集
    }
  },
  created() {
    // if (this.$Utils.getLocalStorage('cacheObj') !== null && this.$Utils.getLocalStorage('cacheObj').isCache) {
    //   // 点击查看跳转到详情页 再返回列表页 保持原有的选择
    //   this.search.datasetNo = this.$Utils.getLocalStorage('cacheObj').datasetNo
    //   this.search.status = this.$Utils.getLocalStorage('cacheObj').status
    //   this.pageSize = this.$Utils.getLocalStorage('cacheObj').pageSize
    //   this.page = this.$Utils.getLocalStorage('cacheObj').page
    //   this.totalCount = this.$Utils.getLocalStorage('cacheObj').totalCount
    //   this.tableData = this.$Utils.getLocalStorage('cacheObj').tableData
    // } else {
    //   this.getList()
    // }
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
    getList() {
      this.loading = true
      const params = {
        pageNum: this.page,
        pageSize: this.pageSize,
        datasetNo: this.search.datasetNo,
        status: this.search.status
      }
      Api.getDatasetList(params).then((data) => {
        this.loading = false
        if (data.code === 0) {
          this.tableData = data.result.records
          this.totalCount = data.result.total
        } else {
          this.$message({ message: data.msg, type: 'error' })
        }
      })
    },
    // 清除过滤条件
    clearSearch(formName) {
      this.$refs[formName].resetFields()
    },
    // 查询
    searchFn() {
      this.page = 1
      this.getList()
    },
    // 新增
    addDataSet() {
      this.$router.push({ path: '/AddDataSet', query: { type: 'add' } })
    },
    // 查看
    view(datasetNo) {
      // this.isCache = true
      // const obj = {
      //   datasetNo: this.search.datasetNo,
      //   status: this.search.status,
      //   pageSize: this.pageSize,
      //   page: this.page,
      //   totalCount: this.totalCount,
      //   tableData: this.tableData,
      //   isCache: this.isCache
      // }
      // this.$Utils.setLocalStorage('cacheObj', obj)
      this.$router.push({ path: '/ViewDataSet', query: { type: 'view', datasetNo: datasetNo } })
    }
  }
}
</script>

<style scoped></style>
