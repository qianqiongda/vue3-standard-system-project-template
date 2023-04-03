<template>
  <div class="box">
    <!-- <p class="title">{{ t('home.welcome') }}</p> -->
    <p class="title">{{ translateLang('欢迎登录机器人学习平台') }}</p>
    <el-config-provider>
      <el-table mb-1 :data="[]" />
      <el-pagination :total="100" />
    </el-config-provider>
  </div>
</template>

<script setup lang="ts">
// import { useI18n } from 'vue-i18n'
// const { t } = useI18n()
import { translateLang } from '@/assets/js/i18n'
</script>

<style lang="scss" scoped>
.box {
  min-height: calc(100vh - 190px);
  background-color: #fff;
  padding: 10px;
  .title {
    font-size: 16px;
  }
}
</style>
