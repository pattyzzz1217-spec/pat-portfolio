<template>
  <div class="contact">
    <h1>หน้าคำสั่ง / ติดต่อ</h1>
    <p>หากต้องการฝากคำถามหรือขอคำสั่ง สามารถกรอกได้ที่นี่</p>

    <form @submit.prevent="submitForm" class="form">
      <input v-model="name" placeholder="ชื่อของคุณ" />
      <textarea v-model="message" placeholder="ข้อความ..."></textarea>
      <button type="submit">ส่งข้อความ</button>
    </form>

    <p v-if="submitted">✅ ส่งเรียบร้อยแล้ว ขอบคุณค่ะ!</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
const message = ref('')
const submitted = ref(false)

function submitForm() {
  console.log('ชื่อ:', name.value)
  console.log('ข้อความ:', message.value)
  submitted.value = true
}
</script>

<style scoped>
.contact {
  padding: 2rem;
  text-align: center;
  transition: color 0.3s, background-color 0.3s;
}

.form {
  max-width: 400px;
  margin: 2rem auto;
  display: flex;
  flex-direction: column;
}

input, textarea {
  padding: 8px;
  margin-bottom: 8px;
  border: 1px solid #aaa;
  border-radius: 4px;
  background: transparent;
  color: inherit;
}

button {
  padding: 8px 16px;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  opacity: 0.9;
}
</style>