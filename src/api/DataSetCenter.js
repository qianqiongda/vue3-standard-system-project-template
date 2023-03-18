// 数据集中心-模块
import { sysApi } from '@/globalSettings'
import http from '@/assets/js/http'
export default {
  // 获取数据源配置列表
  getDsList: function (params) {
    return http.post(`${sysApi}/ml/getDsList`, params)
  },
  // 更新数据源项状态
  updateDsStatus: function (params) {
    return http.post(`${sysApi}/ml/updateDsStatus`, params)
  },
  // 数据集列表页
  getDatasetList: function (params) {
    return http.get(`${sysApi}/ml/queryDatasetList`, params)
  },
  // 获取数据源列表(datasetNo不传表示新增新模型)
  dsConfList: function (params) {
    return http.get(`${sysApi}/ml/dsConfList`, params)
  },
  // 保存数据集
  saveDataset: function (params) {
    return http.post(`${sysApi}/ml/saveDataset`, params)
  },
  // 查看数据集
  getDataset: function (params) {
    return http.get(`${sysApi}/ml/getDataset`, params)
  }
}
