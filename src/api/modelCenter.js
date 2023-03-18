// 建模中心-模块
import { sysApi } from '@/globalSettings'
import http from '@/assets/js/http'
export default {
  // 新增模型
  addModelTask: function (params) {
    return http.post(`${sysApi}/model/addModelTask`, params)
  },
  // 报告图表
  getReportPaths: function (params) {
    return http.get(`${sysApi}/model/getReportPaths/${params.modelNo}`)
  },
  // 模型审核 分页
  modelAuditPage: function (params) {
    return http.post(`${sysApi}/model/modelAuditPage`, params)
  },
  // 报告中心 分页
  reportPage: function (params) {
    return http.post(`${sysApi}/model/reportPage`, params)
  },
  // 更新审核状态，送审/通过/拒绝
  updateModelStatus: function (params) {
    return http.post(`${sysApi}/model/updateModelStatus`, params)
  }
}
