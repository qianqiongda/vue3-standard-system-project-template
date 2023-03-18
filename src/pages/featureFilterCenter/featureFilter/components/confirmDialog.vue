<template>
  <el-dialog
    width="600px"
    title="特征筛选"
    :visible.sync="visible"
    :before-close="closeDialog"
    center
  >
    <el-form :model="formData" ref="ruleForm" label-width="150px" :rules="rules">
      <el-form-item label="筛选任务名称：" prop="featureTaskName">
        <el-input
          v-model="formData.featureTaskName"
          clearable
          :maxlength="50"
          style="width: 350px"
        />
      </el-form-item>
      <el-form-item label="覆盖率阈值：">
        <span>{{ selectionConf.coverageThreshold }}</span>
      </el-form-item>
      <el-form-item label="psi阈值：">
        <span>{{ selectionConf.psiThreshold }}</span>
      </el-form-item>
      <el-form-item label="ks阈值：">
        <span>{{ selectionConf.ksThreshold }}</span>
      </el-form-item>
      <el-form-item label="iv阈值：">
        <span>{{ selectionConf.ivThreshold }}</span>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="confirm('ruleForm')" :loading="loadBtn">确 认</el-button>
      <el-button @click="closeDialog">取 消</el-button>
    </div>
  </el-dialog>
</template>

<script>
import API from '@/api/featureFilterCenter'

export default {
  props: ['dialogVisible', 'rowData'],
  data() {
    return {
      visible: false,
      loadBtn: false,
      formData: {
        featureTaskName: ''
      },
      selectionConf: {},
      rules: {
        featureTaskName: [{ required: true, message: '请输入筛选任务名称', trigger: 'blur' }]
      }
    }
  },
  watch: {
    dialogVisible(val, oldVal) {
      this.visible = val
      if (val) {
        this.selectionConf = this.rowData.selectionConf
      }
    }
  },
  methods: {
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const params = {
            featureTaskName: this.formData.featureTaskName,
            ...this.rowData
          }
          this.loadBtn = true
          API.addFeatureTask(params).then((data) => {
            this.loadBtn = false
            if (data.code === 0) {
              this.closeDialog()
              this.$message({ message: data.msg, type: 'success' })
            } else {
              this.$message({ message: data.msg, type: 'warning' })
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    closeDialog() {
      this.$refs.ruleForm.resetFields()
      this.$emit('update:dialogVisible', false)
    }
  }
}
</script>

<style scoped></style>
