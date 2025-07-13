<script setup>
import { RouterView, RouterLink } from 'vue-router';
</script>

<template>
  <div id="app">
    <!-- Custom Portfolio Navigation Bar -->
    <nav class="navbar">
      <div class="logo"><strong>PORTFOLIO</strong></div>
      <ul class="nav-links">
        <RouterLink to="/"><li>Home</li></RouterLink>
        <RouterLink to="/about"><li>About Me</li></RouterLink>
        <RouterLink to="/projects"><li>My Projects</li></RouterLink>
        <RouterLink to="/skills"><li>My Skills</li></RouterLink>
        <RouterLink to="/contact"><li>Contact Me</li></RouterLink>
      </ul>
    </nav>

    <!-- This renders the current page -->
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
/* Basic Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* App Container */
#app {
  min-height: 100vh;
  font-family: Arial, sans-serif;
  background-color: #1e1e1e; /* Dark background */
  color: #e0e0e0; /* Light text */
}

/* Custom Navbar */
.navbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background-color: #2a2a2a; /* Dark grey navbar */
  border-bottom: 2px solid #444;
  width: 100%;
  box-sizing: border-box;
}

/* Logo */
.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffffff;
  padding: 0.5rem 0;
}

/* Nav Links List */
.nav-links {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  gap: 0.4rem;
  padding: 0;
  margin: 0;
}

/* Make RouterLink behave like buttons */
.nav-links a {
  display: block;
  padding: 0.6rem 1rem;
  background-color: #444;
  color: #f0f0f0;
  border: 1px solid #666;
  text-decoration: none;
  transition: background-color 0.2s;
  border-radius: 4px;
}

/* Hover effect */
.nav-links a:hover {
  background-color: #555;
}

/* Active link style */
.router-link-active {
  font-weight: bold;
  background-color: #666 !important;
  color: #fff !important;
}

/* Page Content Area */
.main-content {
  padding: 2rem;
  background-color: #2a2a2a;
  border-top: 1px solid #444;
  border-radius: 8px;
}
</style>
