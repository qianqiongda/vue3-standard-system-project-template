<template>
  <el-dialog width="500px" title="建模" :visible.sync="visible" :before-close="closeDialog" center>
    <el-form :model="formData" ref="ruleForm" label-width="130px" :rules="rules">
      <el-form-item label="模型名称：" prop="modelName">
        <el-input
          v-model="formData.modelName"
          type="textarea"
          autosize
          clearable
          maxlength="50"
          style="width: 250px"
        />
      </el-form-item>
      <el-form-item label="模型类型：" prop="modelType">
        <el-radio-group v-model="formData.modelType">
          <el-radio v-for="item in $Config.modelType" :key="item.val" :label="item.name">{{
            item.name
          }}</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="confirm('ruleForm')">建 模</el-button>
      <el-button @click="closeDialog">取 消</el-button>
    </div>
  </el-dialog>
</template>

<script>
import API from '@/api/modelCenter'
export default {
  props: ['dialogVisible', 'rowData'],
  data() {
    return {
      visible: false,
      formData: {
        modelName: '',
        modelType: ''
      },
      rules: {
        modelName: [{ required: true, message: '请输入模型名称', trigger: 'blur' }],
        modelType: [{ required: true, message: '请选择模型类型', trigger: 'change' }]
      }
    }
  },
  watch: {
    dialogVisible(val, oldVal) {
      this.visible = val
    }
  },
  methods: {
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const params = {
            datasetName: this.rowData.datasetName,
            datasetNo: this.rowData.datasetNo,
            featureTaskName: this.rowData.featureTaskName,
            featureTaskNo: this.rowData.featureTaskNo,
            modelName: this.formData.modelName,
            modelType: this.formData.modelType
          }
          API.addModelTask(params).then((data) => {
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
