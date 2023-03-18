<template>
  <div>
    <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="150px">
      <el-form-item label="数据集名称：" prop="datasetName">
        <el-input
          v-model="ruleForm.datasetName"
          maxlength="100"
          style="width: 500px"
          :disabled="type === 'view'"
        ></el-input>
      </el-form-item>
      <el-form-item label="首复借标签：" prop="reloanTag">
        <el-checkbox-group v-model="ruleForm.reloanTag" :disabled="type === 'view'">
          <el-checkbox label="0">首借</el-checkbox>
          <el-checkbox label="1">复借</el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="额外授信：" prop="extraCreditTag">
        <el-radio-group v-model="ruleForm.extraCreditTag" :disabled="type === 'view'">
          <el-radio label="1">是</el-radio>
          <el-radio label="0">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="渠道：" prop="client">
        <el-input
          v-model="ruleForm.client"
          style="width: 500px"
          :disabled="type === 'view'"
        ></el-input>
      </el-form-item>
      <el-form-item label="产品期限：" prop="productPeriod">
        <el-checkbox-group v-model="ruleForm.productPeriod" :disabled="type === 'view'">
          <el-checkbox label="0">3期</el-checkbox>
          <el-checkbox label="1">6期</el-checkbox>
          <el-checkbox label="2">12期</el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="逾期标签：" prop="overdueTag">
        <el-radio-group
          v-model="ruleForm.overdueTag"
          class="radio"
          @change="changeOverdueTag(ruleForm.overdueTag)"
          :disabled="type === 'view'"
        >
          <el-radio label="1">前1期逾期>=</el-radio>
          <el-form-item label="" prop="overdueDays1" style="display: inline-block">
            <el-input
              class="input"
              v-model="ruleForm.overdueDays1"
              :rules="rules.overdueDays1"
              :disabled="ruleForm.overdueTag !== '1' || type === 'view'"
            ></el-input>
          </el-form-item>
          <el-radio label="2">前2期逾期>=</el-radio>
          <el-form-item label="" prop="overdueDays2" style="display: inline-block">
            <el-input
              class="input"
              v-model="ruleForm.overdueDays2"
              :rules="rules.overdueDays2"
              :disabled="ruleForm.overdueTag !== '2' || type === 'view'"
            ></el-input>
          </el-form-item>
          <el-radio label="3">前3期逾期>=</el-radio>
          <el-form-item label="" prop="overdueDays3" style="display: inline-block">
            <el-input
              class="input"
              v-model="ruleForm.overdueDays3"
              :rules="rules.overdueDays3"
              :disabled="ruleForm.overdueTag !== '3' || type === 'view'"
            ></el-input>
          </el-form-item>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="数据源：" class="rel">
        <span class="start" style="left: -78px">*</span>
        <table class="data_soucre">
          <tr v-for="item in ruleForm.dataSourceArr" :key="item.dsCode">
            <td width="150">{{ item.dsName }}</td>
            <td>
              <el-checkbox
                v-for="i in item.mlDsItemConfDtoList"
                :key="i.dsItemCode"
                v-model="i.itemFlag"
                :disabled="type === 'view'"
                >{{ i.dsItemName }}</el-checkbox
              >
            </td>
          </tr>
        </table>
      </el-form-item>
      <el-form-item label="放款时间段：" class="rel">
        <span class="start">*</span>
        <el-form-item label="测试集" prop="testSet" label-width="62px" class="no_start">
          <el-date-picker
            v-model="ruleForm.testSet"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            format="yyyy-MM-dd HH:mm:ss"
            value-format="yyyy-MM-dd HH:mm:ss"
            :default-time="['00:00:00', '23:59:59']"
            :disabled="type === 'view'"
            align="right"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="训练集" prop="trainSet" label-width="62px" class="no_start">
          <el-date-picker
            v-model="ruleForm.trainSet"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            format="yyyy-MM-dd HH:mm:ss"
            value-format="yyyy-MM-dd HH:mm:ss"
            :default-time="['00:00:00', '23:59:59']"
            :disabled="type === 'view'"
            align="right"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="验证集" prop="validationSet" label-width="62px" class="no_start">
          <el-date-picker
            v-model="ruleForm.validationSet"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            format="yyyy-MM-dd HH:mm:ss"
            value-format="yyyy-MM-dd HH:mm:ss"
            :default-time="['00:00:00', '23:59:59']"
            :disabled="type === 'view'"
            align="right"
          >
          </el-date-picker>
        </el-form-item>
      </el-form-item>
      <el-form-item style="text-align: center" label-width="0">
        <el-button
          type="primary"
          @click="submitForm('ruleForm')"
          v-if="type === 'add'"
          :disabled="isLock"
          >完成</el-button
        >
        <el-button @click="resetForm('ruleForm')" v-if="type === 'add'">取消</el-button>
        <el-button @click="returnBack" v-if="type === 'view'">返回</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import Api from '@/api/DataSetCenter'
export default {
  name: 'AddOrViewDataSet',
  data() {
    const validatorOverLabel = (rule, value, callback) => {
      if (!this.$Utils.regExp.number.test(value)) {
        callback(new Error('逾期天数只能输入正整数'))
      } else {
        callback()
      }
    }
    const validatorChannel = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('渠道不能为空'))
      } else if (!this.$Utils.regExp.channel.test(value)) {
        callback(
          new Error(
            '请输入数字或大写字母，用英文逗号隔开则代表多个渠道，输入大写"ALL"则代表全部渠道'
          )
        )
      } else {
        callback()
      }
    }
    return {
      type: this.$route.query.type, // add 新增 view 查看
      ruleForm: {
        datasetName: '', // 数据集名称
        reloanTag: [], // 首复借标签
        extraCreditTag: '', // 额外授信
        client: '', // 渠道
        productPeriod: [], // 产品期限
        overdueTag: '', // 逾期标签
        overdueDays: '', // 逾期天数
        overdueDays1: '', // 1期逾期天数
        overdueDays2: '', // 2期逾期天数
        overdueDays3: '', // 3期逾期天数
        dataSourceArr: [], // 数据源
        testSet: '', // 测试集
        trainSet: '', // 训练集
        validationSet: '' // 验证集
      },
      isLock: false, // 控制完成按钮,避免重复提交
      rules: {
        datasetName: [{ required: true, message: '数据集名称不能为空', trigger: 'blur' }],
        reloanTag: [
          { type: 'array', required: true, message: '请选择首复借标签', trigger: 'change' }
        ],
        extraCreditTag: [{ required: true, message: '请选择额外授信', trigger: 'change' }],
        client: [{ required: true, validator: validatorChannel, trigger: 'blur' }],
        productPeriod: [
          { type: 'array', required: true, message: '请选择产品期限', trigger: 'change' }
        ],
        overdueTag: [{ required: true, message: '请选择逾期标签', trigger: 'change' }],
        testSet: [{ required: true, message: '请选择测试集时间段', trigger: 'change' }],
        trainSet: [{ required: true, message: '请选择训练集时间段', trigger: 'change' }],
        validationSet: [{ required: true, message: '请选择验证集时间段', trigger: 'change' }],
        overdueDays1: [{ validator: validatorOverLabel, trigger: 'blur' }],
        overdueDays2: [{ validator: validatorOverLabel, trigger: 'blur' }],
        overdueDays3: [{ validator: validatorOverLabel, trigger: 'blur' }]
      }
    }
  },
  created() {
    this.dsConfList()
    if (this.type === 'view') {
      this.getDataset()
    }
  },
  methods: {
    // 获取数据源
    dsConfList() {
      const params = {
        datasetNo: this.$route.query.datasetNo
      }
      Api.dsConfList(params).then((data) => {
        if (data.code === 0) {
          this.ruleForm.dataSourceArr = data.result
        } else {
          this.$message({ message: data.msg, type: 'error' })
        }
      })
    },
    // 改变逾期标签
    changeOverdueTag(tag) {
      const n = Number(tag)
      switch (n) {
        case 1:
          this.ruleForm.overdueDays2 = ''
          this.ruleForm.overdueDays3 = ''
          break
        case 2:
          this.ruleForm.overdueDays1 = ''
          this.ruleForm.overdueDays3 = ''
          break
        case 3:
          this.ruleForm.overdueDays1 = ''
          this.ruleForm.overdueDays2 = ''
          break
        default:
      }
    },
    // 获取逾期天数
    getOverdueDays(tag) {
      const n = Number(tag)
      switch (n) {
        case 1:
          this.ruleForm.overdueDays = this.ruleForm.overdueDays1
          break
        case 2:
          this.ruleForm.overdueDays = this.ruleForm.overdueDays2
          break
        case 3:
          this.ruleForm.overdueDays = this.ruleForm.overdueDays3
          break
        default:
      }
    },
    // 保存数据集
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 时间段是否有交叉
          const testSetStart = this.ruleForm.testSet[0]
          const testSetEnd = this.ruleForm.testSet[1]
          const trainSetStart = this.ruleForm.trainSet[0]
          const trainSetEnd = this.ruleForm.trainSet[1]
          const validationSetStart = this.ruleForm.validationSet[0]
          const validationSetEnd = this.ruleForm.validationSet[1]
          let begin = [testSetStart, trainSetStart, validationSetStart]
          let over = [testSetEnd, trainSetEnd, validationSetEnd]
          begin = begin.sort()
          over = over.sort()
          for (let i = 1; i < begin.length; i++) {
            if (begin[i] <= over[i - 1]) {
              this.$message.error('测试集，训练集，验证集，三个时间段不可交叉重叠')
              return false
            }
          }
          const dsItemCodeArr = []
          for (let i = 0; i < this.ruleForm.dataSourceArr.length; i++) {
            for (let k = 0; k < this.ruleForm.dataSourceArr[i].mlDsItemConfDtoList.length; k++) {
              if (this.ruleForm.dataSourceArr[i].mlDsItemConfDtoList[k].itemFlag) {
                dsItemCodeArr.push(this.ruleForm.dataSourceArr[i].mlDsItemConfDtoList[k].dsItemCode)
              }
            }
          }
          if (dsItemCodeArr.length === 0) {
            this.$message.error('请选择数据源')
          } else {
            this.getOverdueDays(this.ruleForm.overdueTag)
            const params = {
              client: this.ruleForm.client, // 渠道--多个用逗号隔开
              datasetName: this.ruleForm.datasetName, // 数据集名称
              datasetNo: this.ruleForm.datasetNo, // 数据集编号
              dsItemCode: dsItemCodeArr.join(','), // 选中的数据源项编码,多个用逗号隔开
              extraCreditTag: this.ruleForm.extraCreditTag, // 额外授信标签,0:否,1:是
              overdueTag: this.ruleForm.overdueTag, // 1:前1期逾期,2:前2期逾期,3:前3期逾期
              overdueDays: this.ruleForm.overdueDays, // 逾期天数
              productPeriod: this.ruleForm.productPeriod.join(','), // 产品期限,0:3期,1:6期,2:12期-多选用逗号隔开
              reloanTag: this.ruleForm.reloanTag.join(','), // 首复借标签,0:首借,1:复借 -多选用逗号隔开
              testsetEndTime: this.ruleForm.testSet ? this.ruleForm.testSet[1] : '', // 测试集结束时间
              testsetStartTime: this.ruleForm.testSet ? this.ruleForm.testSet[0] : '', // 测试集开始时间yyyy-MM-dd HH:mm:ss
              trainsetEndTime: this.ruleForm.trainSet ? this.ruleForm.trainSet[1] : '', // 训练集结束时间
              trainsetStartTime: this.ruleForm.trainSet ? this.ruleForm.trainSet[0] : '', // 训练集开始时间yyyy-MM-dd HH:mm:ss
              verifysetEndTime: this.ruleForm.validationSet ? this.ruleForm.validationSet[1] : '', // 验证集结束时间:yyyy-MM-dd HH:mm:ss
              verifysetStartTime: this.ruleForm.validationSet ? this.ruleForm.validationSet[0] : '' // 验证集开始时间:yyyy-MM-dd HH:mm:ss
            }
            Api.saveDataset(params).then((data) => {
              this.isLock = true
              if (data.code === 0) {
                this.$message.success({ message: data.result })
                setTimeout(() => {
                  this.$router.push({ path: '/DataSetCenter' })
                }, 2000)
              } else {
                this.$message({ message: data.result, type: 'error' })
              }
            })
          }
        } else {
          return false
        }
      })
    },
    // 取消
    resetForm(formName) {
      this.$refs[formName].resetFields()
      this.$router.push({ path: '/DataSetCenter' })
    },
    // 返回
    returnBack() {
      this.$router.push({ path: '/DataSetCenter' })
    },
    // 查看初始化
    getDataset() {
      const params = {
        datasetNo: this.$route.query.datasetNo
      }
      Api.getDataset(params).then((data) => {
        if (data.code === 0) {
          const res = data.result
          this.ruleForm.client = res.client
          this.ruleForm.datasetName = res.datasetName
          this.ruleForm.productPeriod = res.productPeriod.split(',')
          this.ruleForm.reloanTag = res.reloanTag.split(',')
          this.ruleForm.overdueTag = res.overdueTag.toString()
          this.ruleForm.extraCreditTag = res.extraCreditTag.toString()
          this.ruleForm.testSet = [res.testsetStartTime, res.testsetEndTime]
          this.ruleForm.trainSet = [res.trainsetStartTime, res.trainsetEndTime]
          this.ruleForm.validationSet = [res.verifysetStartTime, res.verifysetEndTime]
          const n = Number(this.ruleForm.overdueTag)
          switch (n) {
            case 1:
              this.ruleForm.overdueDays1 = res.overdueDays
              break
            case 2:
              this.ruleForm.overdueDays2 = res.overdueDays
              break
            case 3:
              this.ruleForm.overdueDays3 = res.overdueDays
              break
            default:
          }
        } else {
          this.$message({ message: data.result, type: 'error' })
        }
      })
    }
  }
}
</script>

<style scoped>
.data_soucre {
  width: 1000px;
  border: 1px solid #dcdfe6;
  border-collapse: collapse;
}
.data_soucre td {
  height: 32px;
  padding-left: 10px;
  border: 1px solid #dcdfe6;
  font-size: 14px;
  color: #606266;
}
/deep/ .no_start.el-form-item.is-required:not(.is-no-asterisk) > .el-form-item__label:before {
  display: none;
}
.start {
  position: absolute;
  top: 0;
  left: -105px;
  color: #f56c6c;
}
/deep/ .radio .el-radio {
  margin-right: 0;
}
.input {
  width: 60px;
  margin: 0 30px 0 2px;
}
</style>
