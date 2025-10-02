<template>
  <div class="DetailPage">
    <ScrollArea>
      <div class="item" v-for="i in 30" :key="i">内容项 {{ i }}</div>
    </ScrollArea>
  </div>
</template>

<script setup lang="ts">
import ScrollArea from '@/components/ScrollArea.vue'
</script>

<style>
.content-window {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: rgb(70, 70, 70);
  color: white;
}

.item {
  background-color: rgba(255, 255, 255, 0.1);
  padding: 15px;
  border-radius: 6px;
  min-height: 50px;
}
</style>
