/**
 * Creation time:2021/9/28
 * des：常量配置项
 */
export default {
  // 活动上线状态
  onLineStatus: [
    { name: '未发布（草稿）', val: 0 },
    { name: '已发布', val: 1 },
    { name: '已下线', val: 2 }
  ],
  // 活动开放状态
  openStatus: [
    { name: '未开始', val: 0 },
    { name: '进行中', val: 1 },
    { name: '已结束', val: 2 }
  ],
  // 任务列表-任务类型
  taskType: [{ name: '领券', val: 0 }],
  // 任务列表-任务完成条件
  taskFinishCondition: [{ name: '参与即完成', val: 0 }],
  // 任务列表-库存类型字典
  stockType: [{ name: '总库存', val: 0 }],
  // 任务列表-有效期类型字典
  validityTimeType: [{ name: '固定时间', val: 1 }],
  // 特征筛选查看-特征筛选状态
  featureFilterStatus: [
    { name: '处理中', val: 1 },
    { name: '成功', val: 2 },
    { name: '失败', val: 3 }
  ],
  // 建模中心-模型类型
  modelType: [
    { name: 'xgb', val: 1 },
    { name: 'lgb', val: 2 },
    { name: 'svm', val: 3 },
    { name: 'lr', val: 4 }
  ],
  // 建模中心-建模状态
  modelingStatus: [
    { name: '处理中', val: 1 },
    { name: '成功', val: 2 },
    { name: '失败', val: 3 }
  ],
  // 建模中心-审核状态
  ApproveStatus: [
    { name: '待审核', val: 1 },
    { name: '审核中', val: 2 },
    { name: '审核通过', val: 3 },
    { name: '审核拒绝', val: 4 }
  ],
  // 数据集状态
  dataSetStatus: [
    { name: '处理中', val: 1 },
    { name: '成功', val: 2 },
    { name: '失败', val: 3 }
  ]
}
