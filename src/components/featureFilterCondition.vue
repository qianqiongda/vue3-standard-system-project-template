<template>
  <div class="box">
    <div class="mr10">特征筛选条件：</div>
    <el-form :model="search" ref="searchForm" :inline="true" :rules="type === 1 ? rules : noRules">
      <el-form-item label="覆盖率阈值：" prop="coverageThreshold">
        <el-input v-model="search.coverageThreshold" :disabled="!editType" clearable />
      </el-form-item>
      <el-form-item label="psi阈值：" prop="psiThreshold">
        <el-input v-model="search.psiThreshold" :disabled="!editType" clearable />
      </el-form-item>
      <el-form-item label="ks阈值：" prop="ksThreshold">
        <el-input v-model="search.ksThreshold" :disabled="!editType" clearable />
      </el-form-item>
      <el-form-item label="iv阈值：" prop="ivThreshold">
        <el-input v-model="search.ivThreshold" :disabled="!editType" clearable />
      </el-form-item>
      <el-form-item v-if="type === 1">
        <el-button type="primary" v-show="editType === 0" v-hasPermi="['修改']" @click="edit"
          >修改</el-button
        >
        <el-button
          type="primary"
          v-show="editType === 1"
          v-hasPermi="['保存']"
          @click="save('searchForm')"
          >保存</el-button
        >
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import API from '@/api/featureFilterCenter'
export default {
  // type 0-查看 1-修改
  props: ['type'],
  data() {
    const filterNumber = (rule, value, callback) => {
      if (!value && value !== 0) {
        return callback(new Error(rule.msg))
      } else {
        setTimeout(() => {
          const reg = /^\d*\.{0,1}\d{0,4}$/
          if (!reg.test(value)) {
            callback(new Error('只可填入数字及小数点,且小数点后面最多保留4位小数'))
          } else {
            callback()
          }
        }, 300)
      }
    }
    return {
      // 查询参数
      search: {
        coverageThreshold: '',
        psiThreshold: '',
        ksThreshold: '',
        ivThreshold: ''
      },
      editType: 0,
      noRules: {},
      rules: {
        coverageThreshold: [
          { required: true, validator: filterNumber, msg: '请输入覆盖率阈值', trigger: 'change' }
        ],
        psiThreshold: [
          { required: true, validator: filterNumber, msg: '请输入psi阈值', trigger: 'change' }
        ],
        ksThreshold: [
          { required: true, validator: filterNumber, msg: '请输入ks阈值', trigger: 'change' }
        ],
        ivThreshold: [
          { required: true, validator: filterNumber, msg: '请输入iv阈值', trigger: 'change' }
        ]
      }
    }
  },
  created() {
    this.init()
  },
  activated() {
    this.init()
  },
  methods: {
    init() {
      if (this.type === 0) {
        this.getFeatureConfig()
      } else {
        API.featureGetConf().then((data) => {
          if (data.code === 0) {
            this.search = data.result
            this.$emit('callback', {
              flag: true,
              data: {
                coverageThreshold: data.result.coverageThreshold,
                psiThreshold: data.result.psiThreshold,
                ksThreshold: data.result.ksThreshold,
                ivThreshold: data.result.ivThreshold
              }
            })
          } else {
            this.$message({ message: data.msg, type: 'warning' })
          }
        })
      }
    },
    getFeatureConfig() {
      if (this.$route.query.id) {
        API.getFeatureTaskByTaskNo({ taskNo: this.$route.query.id }).then((res) => {
          if (res.code === 0) {
            this.search = JSON.parse(res.result.selectionConf)
          }
        })
      }
    },
    edit() {
      this.editType = 1
    },
    save(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const params = {
            id: this.search.id,
            coverageThreshold: this.search.coverageThreshold,
            psiThreshold: this.search.psiThreshold,
            ksThreshold: this.search.ksThreshold,
            ivThreshold: this.search.ivThreshold
          }
          API.featureUpdateConf(params).then((data) => {
            if (data.code === 0) {
              this.$message({ message: data.msg, type: 'success' })
              this.init()
            } else {
              this.$message({ message: data.msg, type: 'warning' })
            }
          })
          this.editType = 0
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    /** 重置按钮操作 */
    resetsearch() {
      this.$refs.searchForm.resetFields()
    }
  }
}
</script>

<style scoped>
.box {
  display: flex;
  flex-direction: row;
  align-items: center;
}
/deep/ .el-form-item--mini.el-form-item {
  margin-bottom: 0;
}
/deep/ .el-input--mini .el-input__inner {
  width: 130px;
}
</style>
