<script setup>
import { ref } from 'vue'

import KampungAyerImage from '@/assets/media/KampungAyerAdventure.png'
import HometownRehab from '@/assets/media/HometownRehab.png'
import PotatoHabit from '@/assets/media/PotatoHabit.png'

const selectedImage = ref(null)

function openImage(imgUrl) {
  selectedImage.value = imgUrl
}

function closeImage() {
  selectedImage.value = null
}
</script>

<template>
  <div class="projects-container">
<h2 style="font-size: 32px; text-align: center; color: white; font-weight: bold;">
  My Projects
</h2>

    <div class="project-wrapper">
      <div class="project-card">
        <h3 class="project-title">Kampung Ayer Historical Adventure VR</h3>
        <div class="project-image" @click="openImage(KampungAyerImage)">
          <img :src="KampungAyerImage" alt="Kampung Ayer VR" class="project-img" />
        </div>
        <p class="project-description">
          A narrative-driven historical virtual reality project designed to introduce the history of Kampung Ayer.
          The project features a dialogue between two tourists as they explore.
        </p>
      </div>

      <div class="project-card">
        <h3 class="project-title">Hometown Rehab VR</h3>
        <div class="project-image" @click="openImage(HometownRehab)">
          <img :src="HometownRehab" alt="Hometown Rehab VR" class="project-img" />
        </div>
        <p class="project-description">
          A narrative-driven rehabilitation VR project designed to help users regain joint mobility.
          The narrative features a boy and his grandfather talking through the phone.
        </p>
      </div>

      <div class="project-card">
        <h3 class="project-title">Potato Habit 3D Animation</h3>
        <div class="project-image" @click="openImage(PotatoHabit)">
          <img :src="PotatoHabit" alt="Potato Habit Animation" class="project-img" />
        </div>
        <p class="project-description">
          A fun 3D animation for Potato Habit's festive greeting campaign.
        </p>
      </div>
    </div>

    <div v-if="selectedImage" class="image-modal" @click.self="closeImage">
      <img :src="selectedImage" class="modal-img" />
    </div>
  </div>
</template>

<style scoped>
.projects-container {
  padding: 2rem;
  background-color: transparent;
  border: 2px solid #444;
  margin: 2rem auto;
  width: 90%;
  max-width: 1200px;
  color: #e0e0e0;
}

.projects-heading {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.5rem;
  color: #f0f0f0;
}

.project-wrapper {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.project-card {
  border: 2px solid #666;
  padding: 1rem;
  background-color: #2a2a2a;
  color: #e0e0e0;
  text-align: center;
  width: 100%;
  max-width: 300px;
  flex: 1;
}

.project-title {
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

.project-image {
  width: 100%;
  height: 150px;
  border: 2px solid #888;
  background-color: #1e1e1e;
  margin-bottom: 1rem;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

.project-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.project-description {
  font-size: 1rem;
  color: #ccc;
}

.image-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.modal-img {
  max-width: 80%;
  max-height: 80%;
  box-shadow: 0 0 20px #000;
  border: 4px solid #888;
  background-color: #222;
}
</style>

<style scoped>
/* Container for all projects */
.projects-container {
  padding: 2rem;
  background-color: #1f1f1f; /* Outer dark background */
  border: 2px solid #444;
  margin: 2rem auto;
  width: 90%;
  max-width: 1200px;
  color: #e0e0e0;
}

/* Section heading */
.projects-heading {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.5rem;
  color: #ffffff;
}

/* Layout container for project cards */
.project-wrapper {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

/* Individual card styling */
.project-card {
  border: 2px solid #666;
  padding: 1rem;
  background-color: #3b3b3b; /* CONTRAST BOX COLOR */
  color: #e0e0e0;
  text-align: center;
  width: 100%;
  max-width: 300px;
  flex: 1;
  transition: background-color 0.3s;
}

/* Optional hover effect */
.project-card:hover {
  background-color: #4a4a4a;
}

/* Project title */
.project-title {
  margin-bottom: 1rem;
  font-size: 1.2rem;
  font-weight: bold;
}

/* Image box */
.project-image {
  width: 100%;
  height: 150px;
  border: 2px solid #888;
  background-color: #222;
  margin-bottom: 1rem;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

/* Scaled image inside box */
.project-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* Description text */
.project-description {
  font-size: 1rem;
  color: #ccc;
}

/* Modal overlay */
.image-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

/* Enlarged image inside modal */
.modal-img {
  max-width: 80%;
  max-height: 80%;
  box-shadow: 0 0 20px #000;
  border: 4px solid #888;
  background-color: #222;
}
</style>


