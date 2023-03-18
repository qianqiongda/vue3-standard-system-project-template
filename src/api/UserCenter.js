// 用户中心-模块
import { sysApi } from '@/globalSettings'
import http from '@/assets/js/http'
export default {
  // 用户个人中心访问地址查看接口
  getUserAccessConf: function (params) {
    return http.get(`${sysApi}/ml/getUserAccessConf`, params)
  },
  // 用户个人中心访问地址保存接口
  saveUserAccessConf: function (params) {
    return http.get(`${sysApi}/ml/saveUserAccessConf`, params)
  }
}
