<template>
  <div class="top-nav clearfix">
    <div class="tn-left fl">
      <!-- 菜单展开收起按钮 -->
      <el-button
        class="btn-menu-visible"
        type="text"
        :icon="`el-icon-s-${navMenu.isHideFullNavMenu === true ? 'unfold' : 'fold'}`"
        @click="toggleFullMenu"
      ></el-button>
      <right-bread></right-bread>
    </div>
    <div class="user_box rel fr">
      <!-- 个人信息 -->
      <el-dropdown placement="bottom-start" size="small" split-button>
        {{ name }}
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item @click.native="configureAccessAddress">配置访问地址</el-dropdown-item>
          <el-dropdown-item @click.native="resetPwd">修改密码</el-dropdown-item>
          <el-dropdown-item @click.native="logout">退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <!-- 修改密码 -->
    <el-dialog
      title="密码修改"
      :visible.sync="dialogVisible"
      :close-on-click-modal="canCloseDialog"
      :close-on-press-escape="canCloseDialog"
      :show-close="canCloseDialog"
      width="450px"
      @close="resetPwdFormData"
      append-to-body
    >
      <el-form :model="formData" label-position="left" :rules="rules" ref="formData">
        <el-form-item>
          <p class="fc-warning tc" v-if="!canCloseDialog">密码已过期，请设置新密码</p>
        </el-form-item>
        <el-form-item label="原密码" label-width="80px" prop="oldPassword">
          <el-col :span="23">
            <el-input
              type="password"
              v-model="formData.oldPassword"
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
              v-model="formData.newPassword"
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
              v-model="formData.cnewPassword"
              auto-complete="off"
              :maxlength="20"
              placeholder="请再次输入新密码"
            ></el-input>
          </el-col>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer" style="text-align: center">
        <el-button
          type="primary"
          @click="submitForm('formData')"
          :disabled="btnDisabled"
          :loading="btnDisabled"
          >确认</el-button
        >
      </div>
    </el-dialog>
    <!-- 修改密码 -->
    <!--配置访问地址-->
    <configure-access-address-dialog
      :dialogVisible.sync="addressDialogVisible"
    ></configure-access-address-dialog>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import RightBread from '@/components/home/RightBread.vue'
import User from '../../api/User'
import ConfigureAccessAddressDialog from '@/components/ConfigureAccessAddressDialog.vue'
export default {
  components: { RightBread, ConfigureAccessAddressDialog },
  data() {
    const validatePassword = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入新密码'))
      } else if (value !== this.formData.newPassword) {
        callback(new Error('两次新密码不一致'))
      } else {
        callback()
      }
    }
    return {
      userInfo: '',
      name: '',
      menuList: '',
      menuPaths: '',
      activeIndex: '0',
      path: '',
      dialogVisible: false, // 修改密码弹窗
      dialogVisibledh: false, // 修改密码弹窗
      addressDialogVisible: false, // 配置访问地址弹窗
      btnDisabled: false, // 修改密码按钮
      formData: {
        oldPassword: '', // 旧密码
        newPassword: '', // 新密码
        cnewPassword: '', // 确认密码
        phone: '' // 坐席电话
      },
      rules: {
        oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
        newPassword: [
          { required: true, message: '请输入新密码', trigger: 'blur' },
          { min: 6, max: 18, message: '密码长度在6到18个字符', trigger: 'blur' }
        ],
        cnewPassword: [{ required: true, validator: validatePassword, trigger: 'blur' }]
      },
      canCloseDialog: true
    }
  },
  computed: {
    ...mapState(['navMenu'])
  },
  watch: {},
  mounted() {
    this.init()
  },
  methods: {
    ...mapMutations(['updateIsShowFullNavMenu']),
    init() {
      this.path = this.$route.path
      const userInfo = User.getInfo()
      this.name = userInfo.userName
      this.userInfo = userInfo
      // this.needToChangePwdFn() // 检验是否需要修改密码
    },
    linkHome() {
      this.activeIndex = '0'
      this.$bus.$emit('checkLeftNav', this.path, this.menuList[0].treeData)
      this.$router.push(this.menuPaths.split(',')[0])
      // this.$router.push('/home')
    },
    // 退出登录
    logout() {
      this.$confirm('确认退出吗?', '提示', {
        type: 'warning'
      })
        .then(() => {
          User.delInfo()
          this.$router.replace('/login')
        })
        .catch(() => {
          return false
        })
    },
    resetPwdFormData() {
      this.$refs.formData.resetFields()
    },
    resetPwd() {
      this.dialogVisible = true
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const params = {
            oldPassword: this.formData.oldPassword,
            newPassword: this.formData.newPassword
          }
          this.btnDisabled = true
          User.resetPassWord(params).then((data) => {
            this.btnDisabled = false
            if (data.code === 0) {
              this.$confirm('用户密码修改成功, 是否退出重新登录?', '提示', {
                type: 'success'
              })
                .then(() => {
                  User.delInfo()
                  this.$router.replace('/login')
                })
                .catch(() => {
                  return false
                })
              // this.dialogVisible = false
            } else {
              this.$message({ message: data.msg, type: 'error' })
            }
          })
        } else {
          return false
        }
      })
    },
    // 展开收起导航
    toggleFullMenu() {
      if (this.navMenu.isHideFullNavMenu === true) {
        this.updateIsShowFullNavMenu(false)
      } else {
        this.updateIsShowFullNavMenu(true)
      }
    },
    // 配置访问地址
    configureAccessAddress() {
      this.addressDialogVisible = true
    }
    // needToChangePwdFn () {
    //   User.needToChangePwd().then(data => {
    //     if (data.code === 0) {
    //       if (data.result.needToChange === true) {
    //         this.dialogVisible = true
    //         this.canCloseDialog = false
    //       }
    //     } else {
    //       this.$message({ message: data.msg, type: 'error' })
    //     }
    //   })
    // }
  }
}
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
  height: 50px;
  line-height: 50px;
  padding-right: 20px;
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
