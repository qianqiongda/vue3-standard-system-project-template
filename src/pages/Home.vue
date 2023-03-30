<template>
  <div class="box">
    <p class="title">{{ t('home.welcome') }}</p>
    <el-config-provider>
      <el-table mb-1 :data="[]" />
      <el-pagination :total="100" />
    </el-config-provider>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style lang="scss" scoped>
.box {
  min-height: 777px;
  .title {
    font-size: 16px;
  }
}
</style>
