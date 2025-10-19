<template>
  <div :class="theme" id="app">
    <Navbar :theme="theme" @toggle-theme="toggleTheme" />
    <transition name="fade" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import Navbar from './components/Navbar.vue'

const theme = ref(localStorage.getItem('theme') || 'light')

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  localStorage.setItem('theme', theme.value)
}

onMounted(() => {
  document.body.className = theme.value
})

watch(theme, (val) => {
  document.body.className = val
})
</script>

<style>
body {
  font-family: "Segoe UI", sans-serif;
  margin: 0;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.light {
  background-color: #fafafa;
  color: #222;
}

.dark {
  background-color: #121212;
  color: #ddd;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>