<template>
  <nav
    class="nav-bar"
    :class="{ expanded }"
    @mouseenter="expanded = true"
    @mouseleave="expanded = false"
  >
    <ul>
      <li v-for="item in menuItems" :key="item.path">
        <router-link :to="item.path" class="nav-link">
          <span class="text">{{ item.name }}</span>
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const expanded = ref(false)

const menuItems = [
  { name: '首页', path: '/home' },
  { name: '关于', path: '/about' },
  { name: '服务', path: '/service' },
  { name: '联系', path: '/contact' },
  { name: '详细页', path: '/DetailPage' },
]
</script>

<style>
.nav-bar {
  width: 60px; /* 默认窄宽度 */
  height: 100%;
  background-color: rgba(70, 70, 70, 0.3);
  padding: 20px 0;
  box-sizing: border-box;
  overflow: hidden;
  transition: width 0.9s;
}

.nav-bar.expanded {
  width: 120px; /* 展开宽度 */
}

.nav-bar ul {
  display: flex;
  flex-direction: column;
  list-style: none;
  margin: 0;
  padding: 0;
  height: 100%;
  justify-content: center; /* 垂直居中整个菜单 */
  gap: 20px;
}

.nav-bar li {
  display: flex;
  width: 100%;
}

.nav-link {
  display: flex;
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 默认水平居中 */
  width: 100%;
  color: white;
  text-decoration: none;
  transition:
    justify-content 0.9s,
    padding 0.3s;
}

.nav-bar.expanded .nav-link {
  justify-content: flex-start; /* 展开后文字靠左 */
  padding-left: 33%;
}

.nav-link.router-link-active {
  color: #ffcc00;
}

.nav-link .text {
  white-space: nowrap;
}
</style>
