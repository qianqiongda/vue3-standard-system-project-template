<template>
  <div class="top-nav flex_row flex_column_center">
    <div class="top-left">
      <!-- 菜单展开收起按钮 -->
      <shrink-button></shrink-button>
      <!-- 面包屑 -->
      <right-bread></right-bread>
    </div>
    <div class="top-right flex_row_right flex_column_center">
      <!-- 用户名称 -->
      <user-name></user-name>
      <!-- 满屏操作 -->
      <full-screen></full-screen>
      <!-- 主题设置 -->
      <setup-drawer></setup-drawer>
      <!-- 消息提示 -->
      <message-prompt></message-prompt>
      <!-- 语言切换 -->
      <lang-select></lang-select>
    </div>
  </div>
</template>

<script setup lang="ts">
import RightBread from '@/components/top/RightBread.vue'
import ShrinkButton from '@/components/top/ShrinkButton.vue'
import UserName from '@/components/top/UserName.vue'
import FullScreen from '@/components/top/FullScreen.vue'
import SetupDrawer from '@/components/top/SetupDrawer.vue'
import MessagePrompt from '@/components/top/MessagePrompt.vue'
import LangSelect from '@/components/top/LangSelect.vue'
</script>

<style lang="scss" scoped>
.top-nav {
  background-color: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  z-index: 1;
  height: 60px;
}
.top-left {
  margin-left: 15px;
}
.top-right {
  flex-grow: 1;
}

// .user_name_box {
//   display: inline-block;
//   height: 20px;
//   line-height: 20px;
//   border: 1px solid #1b87f5;
//   background: #7fd9d6;
//   padding: 5px 10px 5px 15px;
//   color: #303133;
//   cursor: pointer;
// }

// .user_name_box_down {
//   margin-right: 5px;
// }

// .set-language {
//   color: #303133;
//   cursor: pointer;
//   margin: 0 15px;
//   padding: 0 15px;
// }
</style>
