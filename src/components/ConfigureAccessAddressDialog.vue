<!--配置访问地址弹窗-->
<template>
  <div>
    <el-dialog
      title="访问地址"
      width="500px"
      :visible.sync="visible"
      @close="resetForm('ruleForm')"
      :close-on-click-modal="false"
      append-to-body
    >
      <el-form :model="ruleForm" ref="ruleForm" label-width="100px">
        <el-form-item label="访问地址" prop="accessAddress">
          <el-input
            v-model="ruleForm.userAccessUrl"
            style="width: 300px"
            placeholder="请输入jupyter notebook访问地址"
          ></el-input>
        </el-form-item>
        <el-form-item style="text-align: center" label-width="0">
          <el-button
            type="primary"
            @click="submitForm('ruleForm')"
            :disabled="ruleForm.userAccessUrl === ''"
            >确认</el-button
          >
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import Api from '@/api/UserCenter'
export default {
  name: 'ConfigureAccessAddressDialog',
  props: ['dialogVisible'],
  data() {
    return {
      visible: this.dialogVisible,
      ruleForm: {
        userAccessUrl: '' // 访问地址
      }
    }
  },
  watch: {
    dialogVisible() {
      this.visible = this.dialogVisible
    }
  },
  methods: {
    // 保存
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$emit('update:dialogVisible', false)
          const params = {
            userAccessUrl: this.ruleForm.userAccessUrl
          }
          Api.saveUserAccessConf(params).then((data) => {
            if (data.code === 0) {
              this.$message.success({ message: data.msg })
            } else {
              this.$message({ message: data.msg, type: 'error' })
            }
          })
        } else {
          return false
        }
      })
    },
    // 取消
    resetForm(formName) {
      this.$emit('update:dialogVisible', false)
      this.$refs[formName].resetFields()
    }
  }
}
</script>

<style scoped></style>
