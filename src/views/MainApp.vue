<template>
  <div class="main-window">
    <!-- 左侧导航栏 -->
    <NavBar class="navbar-area" />
    <!-- 右侧主窗口 -->
    <div class="body-area">
      <!-- 顶部标题栏 -->
      <div class="tittle-area">
        <HeaderBar title="简历展示" />
      </div>
      <!-- 内容窗口，占剩余高度 -->
      <div class="content-window">
        <ContentWindow />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NavBar from '@/components/NavBar.vue'
import HeaderBar from '@/components/HeadBar.vue'
import ContentWindow from '@/components/ContentWidget.vue'
</script>

<style>
.main-window {
  display: flex; /* 左右布局 */
  width: 100%;
  height: 100%;
}

/* 左侧导航栏 */
.navbar-area {
  width: 8%; /* 可自定义 */
  display: flex;
  flex-direction: column;
}

/* 右侧主窗口 */
.body-area {
  flex: 1; /* 占剩余宽度 */
  display: flex;
  flex-direction: column;
}

/* 顶部标题栏，高度占10% */
.tittle-area {
  height: 10%;
  min-height: 60px; /* 可设置最小高度 */
}

/* 内容窗口，占剩余高度 */
.content-window {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
