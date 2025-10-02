<template>
  <div class="content-window">
    <router-view />
  </div>
</template>

<script setup lang="ts"></script>

<style>
.content-window {
  flex: 1; /* 占用右侧剩余空间 */
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  background-color: rgb(70, 70, 70);
  color: white;
  font-size: 2rem;
}
</style>
