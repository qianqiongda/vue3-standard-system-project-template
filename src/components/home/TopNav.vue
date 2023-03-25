<template>
  <div class="top-nav clearfix">
    <div class="tn-left fl">
      <!-- 菜单展开收起按钮 -->
      <el-button
        class="btn-menu-visible"
        :icon="MenuStoreId.isHideFullNavMenu ? Expand : Fold"
        @click="toggleFullMenu"
        link
      ></el-button>
      <right-bread></right-bread>
    </div>
    <div class="user_box rel fr">
      <!-- 个人信息 -->
      <el-dropdown placement="bottom-start" size="default" split-button>
        {{ state.name }}
        <template #dropdown>
          <el-dropdown-menu>
          <el-dropdown-item @click="configureAccessAddress">配置访问地址</el-dropdown-item>
          <el-dropdown-item @click="resetPwd">修改密码</el-dropdown-item>
          <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
        </el-dropdown-menu>
        </template>
        
      </el-dropdown>
    </div>
    <!-- 修改密码 -->
    <el-dialog
      title="密码修改"
      v-model="state.dialogVisible"
      :close-on-click-modal="state.canCloseDialog"
      :close-on-press-escape="state.canCloseDialog"
      :show-close="state.canCloseDialog"
      width="450px"
      @close="resetPwdFormData(formDataRef)"
      append-to-body
    >
      <el-form :model="state.formData" label-position="left" :rules="rules" ref="formDataRef">
        <el-form-item>
          <p class="fc-warning tc" v-if="!state.canCloseDialog">密码已过期，请设置新密码</p>
        </el-form-item>
        <el-form-item label="原密码" label-width="80px" prop="oldPassword">
          <el-col :span="23">
            <el-input
              type="password"
              v-model="state.formData.oldPassword"
              auto-complete="off"
              :maxlength="20"
              placeholder="请输入原密码"
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="新密码" label-width="80px" prop="newPassword">
          <el-col :span="23">
            <el-input
              type="password"
              v-model="state.formData.newPassword"
              auto-complete="off"
              :maxlength="20"
              placeholder="请输入新密码"
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="确认密码" label-width="80px" prop="cnewPassword">
          <el-col :span="23">
            <el-input
              type="password"
              v-model="state.formData.cnewPassword"
              auto-complete="off"
              :maxlength="20"
              placeholder="请再次输入新密码"
            ></el-input>
          </el-col>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer" style="text-align: center">
        <el-button
          type="primary"
          @click="submitForm(formDataRef)"
          :disabled="state.btnDisabled"
          :loading="state.btnDisabled"
          >确认</el-button
        >
      </div>
      </template>
      
    </el-dialog>
    <!-- 修改密码 -->
    <!--配置访问地址-->
    <configure-access-address-dialog v-model:addressDialogVisible="state.addressDialogVisible"></configure-access-address-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, ref, computed, nextTick } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { Expand, Fold } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { menuStore } from '@/stores/menuStore'
import RightBread from '@/components/home/RightBread.vue'
import User from '@/api/User'
import ConfigureAccessAddressDialog from '@/components/ConfigureAccessAddressDialog.vue'
const router = useRouter()
// 菜单状态管理
const MenuStoreId = menuStore()

const validatePassword = (rule:any, value: any, callback: any) => {
      if (value === '') {
        callback(new Error('请再次输入新密码'))
      } else if (value !== state.formData.newPassword) {
        callback(new Error('两次新密码不一致'))
      } else {
        callback()
      }
    }
const formDataRef = ref<FormInstance>()
const rules = reactive<FormRules>({
  oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 18, message: '密码长度在6到18个字符', trigger: 'blur' }
  ],
  cnewPassword: [{ required: true, validator: validatePassword, trigger: 'blur' }]
})
// 状态管理
const state = reactive({
      userInfo: '',
      name: '',
      menuList: '',
      menuPaths: '',
      activeIndex: '0',
      path: '',
      dialogVisible: false, // 修改密码弹窗
      addressDialogVisible: false, // 配置访问地址弹窗
      btnDisabled: false, // 修改密码按钮
      formData: {
        oldPassword: '', // 旧密码
        newPassword: '', // 新密码
        cnewPassword: '', // 确认密码
        phone: '' // 坐席电话
      },
      canCloseDialog: true
})

// 跳转到首页
// const linkHome = () => {
//       state.activeIndex = '0'
//       // this.$bus.$emit('checkLeftNav', state.path, state.menuList[0].treeData)
//       router.push(state.menuPaths.split(',')[0])
//       // this.$router.push('/home')
// }

// 退出登录
const logout = () => {
  ElMessageBox.confirm('确认退出吗?', '提示', {
    type: 'warning',
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(() => {
        User.delInfo()
        router.replace('/login')
  })
  .catch(() => {
        return false
  })
}
// 重置表单
const resetPwdFormData = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
}
// 修改密码
const resetPwd = () => {
      state.dialogVisible = true
}
// 修改密码表单提交
const submitForm = (formName: FormInstance | undefined) => {
  if (!formName) return
  formName.validate((valid) => {
    if (valid) {
      const params = {
            oldPassword: state.formData.oldPassword,
            newPassword: state.formData.newPassword
          }
          state.btnDisabled = true
          User.resetPassWord(params).then((data) => {
            state.btnDisabled = false
            if (data.code === 0) {
              ElMessageBox.confirm('用户密码修改成功, 是否退出重新登录?', '提示', {
                type: 'success',
                confirmButtonText: '确定',
                cancelButtonText: '取消'
              }).then(() => {
                  User.delInfo()
                  router.replace('/login')
                }).catch(() => {
                  return false
                })
            } else {
              ElMessage({ message: data.msg, type: 'error' })
            }
          })
    } else {
      console.log('error submit!')
      return false
    }
  })
}
// 展开收起导航
const toggleFullMenu = () => {
    if (MenuStoreId.isHideFullNavMenu === true) {
      MenuStoreId.updateIsShowFullNavMenu(false)
    } else {
      MenuStoreId.updateIsShowFullNavMenu(true)
    }
}
// 配置访问地址
const configureAccessAddress =() => {
  state.addressDialogVisible = true
}

// 初始化
const init = () => {
      state.path = router.currentRoute.value.path
      const userInfo = User.getInfo()
      state.name = userInfo.userName
      state.userInfo = userInfo
}

onMounted(() => {
  init()
})
</script>

<style lang="scss" scoped>
.top-nav {
  position: relative;
  /*background-color: #0c8ffb;*/
  background-color: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  z-index: 1;
}
.logo_box {
  height: 60px;
  width: 187px;
  cursor: pointer;
  img {
    margin-top: 5px;
    width: 100%;
    vertical-align: middle;
  }
}

.menu_box {
  height: 60px;
  overflow: hidden;
}

.user_box {
  height: 32px;
  padding: 9px 20px 9px 0;
}

.user_pic {
  display: inline-block;
  width: 40px;
  height: 40px;
  border-radius: 20px;
  margin: 10px 0px 10px 10px;
}

.tip-logout i {
  cursor: pointer;
}

.user_name_box {
  display: inline-block;
  height: 20px;
  line-height: 20px;
  border: 1px solid #1b87f5;
  background: #7fd9d6;
  padding: 5px 10px 5px 15px;
  color: #303133;
  cursor: pointer;
}

.user_name_box_down {
  margin-right: 5px;
}

.set-language {
  color: #303133;
  cursor: pointer;
  margin: 0 15px;
  padding: 0 15px;
}

.tn-left {
  margin-left: 15px;
  line-height: 50px;
}

.btn-menu-visible {
  color: #303133;
  font-size: 24px;
  vertical-align: middle;
  &:hover,
  &:active,
  &:focus {
    color: #303133;
  }
}
</style>
