<template>
  <header class="header-bar">
    <h1>{{ title }}</h1>
  </header>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps<{
  title: string
}>()
</script>

<style>
.header-bar {
  height: 60px;
  width: 100%;
  background-color: rgb(70, 70, 70); /* 全局背景 */
  color: white;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  font-size: 1.5rem;
  font-weight: bold;

  border-bottom: 2px solid #ccc6c6c9; /* 白色半透明分割线 */
}
</style>
