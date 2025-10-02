<template>
  <div class="scroll-area">
    <slot />
  </div>
</template>

<script setup lang="ts"></script>

<style>
.scroll-area {
  flex: 1; /* 占父容器剩余空间 */
  overflow-y: auto; /* 垂直滚动 */
  overflow-x: hidden; /* 禁止水平滚动 */
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
