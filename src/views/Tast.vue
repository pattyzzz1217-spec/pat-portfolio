<template>
  <div class="container">
    <h1>ประวัติส่วนตัว</h1>
    

    <button @click="showMessage">กดเพื่อแสดงข้อความ</button>
    <p v-if="message" style="color: #e67e22; font-weight: bold;">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const message = ref('')
function showMessage() {
  message.value = 'สวัสดีจาก logic! คุณกดปุ่มแล้ว :)'
}
</script>

<style scoped>
.container {
  padding: 2rem;
  text-align: center;
  background: #222;
  color: #fff;
  min-height: 100vh;
}
.profile-img {
  width: 250px;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 1rem;
}
button {
  margin-top: 1rem;
  padding: 8px 20px;
  border-radius: 6px;
  border: none;
  background: #e67e22;
  color: #fff;
  cursor: pointer;
  font-size: 1rem;
}
</style>