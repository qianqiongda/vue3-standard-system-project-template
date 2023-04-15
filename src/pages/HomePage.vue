<template>
  <div class="box">
    <!-- <p class="title">{{ t('home.welcome') }}</p> -->
    <p class="title">{{ translateLang('欢迎登录机器人学习平台') }}</p>
    <el-config-provider>
      <el-table mb-1 :data="[]" />
      <el-pagination :total="100" />
    </el-config-provider>

    <el-row class="mb-4">
      <el-button>Default</el-button>
      <el-button type="primary">Primary</el-button>
      <el-button type="success">Success</el-button>
      <el-button type="info">Info</el-button>
      <el-button type="warning">Warning</el-button>
      <el-button type="danger">Danger</el-button>
    </el-row>

    <el-row class="mb-4">
      <el-button plain>Plain</el-button>
      <el-button type="primary" plain>Primary</el-button>
      <el-button type="success" plain>Success</el-button>
      <el-button type="info" plain>Info</el-button>
      <el-button type="warning" plain>Warning</el-button>
      <el-button type="danger" plain>Danger</el-button>
    </el-row>

    <el-row class="mb-4">
      <el-button round>Round</el-button>
      <el-button type="primary" round>Primary</el-button>
      <el-button type="success" round>Success</el-button>
      <el-button type="info" round>Info</el-button>
      <el-button type="warning" round>Warning</el-button>
      <el-button type="danger" round>Danger</el-button>
    </el-row>
  </div>
</template>

<script setup lang="ts">
// import { useI18n } from 'vue-i18n'
// const { t } = useI18n()
import { translateLang } from '@/assets/js/i18n'
</script>

<style lang="scss" scoped>
.box {
  height: 1500px;
  background-color: #fff;
  padding: 10px;
  .title {
    font-size: 16px;
  }
}
</style>
