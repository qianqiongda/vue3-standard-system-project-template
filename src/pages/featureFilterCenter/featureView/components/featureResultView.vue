<template>
  <div>
    <el-card class="box-card mb10">
      <feature-filter-condition :type="0"></feature-filter-condition>
    </el-card>
    <el-tabs v-model="activeName" type="border-card">
      <el-tab-pane label="剔除特征" name="first">
        <cull-feature-table></cull-feature-table>
      </el-tab-pane>
      <el-tab-pane label="有效特征" name="second">
        <valid-feature-table></valid-feature-table>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import featureFilterCondition from '@/components/featureFilterCondition'
import cullFeatureTable from './cullFeatureTable'
import validFeatureTable from './validFeatureTable'

export default {
  components: {
    featureFilterCondition,
    cullFeatureTable,
    validFeatureTable
  },
  data() {
    return {
      activeName: 'first'
    }
  },
  created() {},
  activated() {
    this.activeName = 'first'
  },
  methods: {}
}
</script>
