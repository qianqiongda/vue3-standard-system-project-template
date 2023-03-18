// 特征筛选中心-模块
import { sysApi } from '@/globalSettings'
import http from '@/assets/js/http'
export default {
  // 更新特征筛选阀值配置
  featureUpdateConf: function (params) {
    return http.post(`${sysApi}/ml/featureConf/updateConf`, params)
  },
  // 获取特征筛选阀值配置
  featureGetConf: function (params) {
    return http.get(`${sysApi}/ml/featureConf/getConf`, params)
  },
  // 获取特征筛选阀值配置
  queryFeatureList: function (params) {
    return http.get(`${sysApi}/ml/queryFeatureList`, params)
  },
  // 新增特征筛选任务
  addFeatureTask: function (params) {
    return http.post(`${sysApi}/ml/featureTask/addFeatureTask`, params)
  },
  // 根据任务单号查询特征筛选任务
  getFeatureTaskByTaskNo: function (params) {
    return http.get(`${sysApi}/ml/featureTask/getFeatureTaskByTaskNo/${params.taskNo}`)
  },
  // 查询特征筛选任务
  getFeatureTaskList: function (params) {
    return http.post(`${sysApi}/ml/featureTask/getFeatureTaskList`, params)
  },
  // 获取剔除特征数据列表
  getInvalidFeatureList: function (params) {
    return http.post(`${sysApi}/ml/validFeature/getInvalidFeatureList`, params)
  },
  // 获取有效特征数据列表
  getValidFeatureList: function (params) {
    return http.post(`${sysApi}/ml/validFeature/getValidFeatureList`, params)
  }
}
