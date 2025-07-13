<template>
  <div class="home-container">
    <h1 class="name">SYAHMI HAMIZAN</h1>
    <h2 class="title">3D Artist &amp; Game Developer</h2>
    <p class="subtitle">
      Creating educational and experimental games with custom 3D assets.
    </p>

    <div class="button-group">
      <RouterLink to="/projects" class="home-button">View My Work</RouterLink>
      <RouterLink to="/about" class="home-button">About me</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.home-container {
  background-color: #1f1f1f;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  color: #fff;
  text-align: center;
}

.name {
  font-size: 2.8rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

.subtitle {
  font-size: 1.1rem;
  color: #ddd;
  margin-bottom: 2rem;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.home-button {
  padding: 0.7rem 1.8rem;
  font-size: 1rem;
  font-weight: 500;
  color: #f0f0f0;
  background-color: transparent;
  border: 2px solid #888;
  border-radius: 5px;
  text-decoration: none;
  transition: 0.3s ease;
}

.home-button:hover {
  background-color: #222;
  color: #00ffff;
  border-color: #00ffff;
}

@media (max-width: 600px) {
  .name {
    font-size: 2.2rem;
  }

  .title {
    font-size: 1.2rem;
  }

  .home-button {
    width: 100%;
    text-align: center;
  }
}
</style>
