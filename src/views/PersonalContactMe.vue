<script setup>
import { ref } from 'vue'

const message = ref('')
const messageSent = ref(false)

function sendMessage() {
  if (message.value.trim()) {
    messageSent.value = true
    message.value = ''

    setTimeout(() => {
      messageSent.value = false
    }, 4000)
  }
}
</script>

<template>
  <div class="contact-container">
    <!-- Contact Info Section -->
    <div class="contact-info">
      <h2>My Contact</h2>
      <p>Email: hamizan_47@live.com</p>
      <p>Mobile: +673 8796362</p>
      <p>LinkedIn: Syahmi Hamizan</p>
    </div>

    <!-- Message Form -->
    <div class="message-form">
      <textarea
        v-model="message"
        rows="4"
        placeholder="Send me a message :D"
      ></textarea>
      <button @click="sendMessage">Send Message</button>

      <!-- Confirmation stays in place (invisible unless shown) -->
      <p class="confirmation" :class="{ show: messageSent }">Message Sent</p>
    </div>
  </div>
</template>

<style scoped>
.contact-container {
  width: 90%;
  max-width: 1000px;
  margin: 2rem auto;
  padding: 2rem;
  border: 2px solid #444;
  background-color: #1f1f1f; /* Dark box background */
  color: #eaeaea;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  border-radius: 6px;
}

.contact-info {
  text-align: left;
  font-size: 1.1rem;
  font-weight: 500;
}

.message-form textarea {
  width: 100%;
  padding: 1rem;
  font-size: 1rem;
  border: 2px solid #444;
  background-color: #2a2a2a; /* Dark textarea */
  color: #eaeaea;
  resize: vertical;
  margin-bottom: 1rem;
  border-radius: 4px;
}

.message-form button {
  display: block;
  margin: 0 auto;
  padding: 0.7rem 1.5rem;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  background-color: #2a2a2a;
  color: #eaeaea;
  border: 2px solid #666;
  transition: background 0.3s;
  border-radius: 4px;
}

.message-form button:hover {
  background-color: #444;
}

/* Confirmation message, hidden space preserved */
.confirmation {
  height: 1.5rem;
  text-align: center;
  font-weight: bold;
  color: #00ff99;
  visibility: hidden;
}

.confirmation.show {
  visibility: visible;
}
</style>
