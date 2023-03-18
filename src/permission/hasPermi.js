/**
 * 操作权限处理
 * Copyright (c) 20220301
 */

// import store from '@/store'
import Utils from '@/assets/js/Utils'
import router from '@/router'
export default {
  inserted(el, binding, vnode) {
    const { value } = binding
    const getChildrenArr = Utils.getChildrenPower(router.currentRoute.path)
    if (getChildrenArr) {
      let hasPermissions = ''
      try {
        value.forEach((item, index) => {
          hasPermissions = Utils.HavePowerFn(getChildrenArr, item)
          if (hasPermissions) {
            throw new Error('')
          }
        })
      } catch (e) {
        return true
        // throw new Error(e)
      }
      if (!hasPermissions) {
        el.parentNode && el.parentNode.removeChild(el)
      }
    } else {
      throw new Error('请设置操作权限标签值')
    }
  }
}
