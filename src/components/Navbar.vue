<template>
  <nav
    :style="{
      background: theme === 'light' ? '#4a90e2' : '#333',
      color: 'white',
      padding: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }"
  >
    <div>
      <RouterLink to="/" style="margin-right: 20px; color: white; text-decoration: none;">หน้าแรก</RouterLink>
      <RouterLink to="/test" style="margin-right: 20px; color: white; text-decoration: none;">ประวัติส่วนตัว</RouterLink>
      <RouterLink to="/Educational records" style="margin-right: 20px; color: white; text-decoration: none;">ประวัติการศึกษา</RouterLink>
      <RouterLink to="/contact" style="color: white; text-decoration: none;">หน้าคำสั่ง / ติดต่อ</RouterLink>
    </div>

    <button
      @click="$emit('toggle-theme')"
      style="background:none; border:1px solid white; color:white; border-radius:6px; padding:4px 10px; cursor:pointer;"
    >
      {{ theme === 'light' ? '🌙 โหมดมืด' : '☀️ โหมดสว่าง' }}
    </button>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'
defineProps(['theme'])
</script>