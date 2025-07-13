<template>
  <div class="skills-box">
    <div class="skills-container">
      <h2>Skills &amp; Tools</h2>
      <p class="description">
        An amateur 3D model artist and game developer who enjoys building interactive experiences with purpose. I primarily use <strong>Blender</strong> to create props, environments, and visuals that fit my games’ needs. For game development, I usually work using Unity to create educational games that teach or inform players. Sometimes, I experiment with new mechanics and systems as part of upskilling journey, learning through hands-on development and design. For visual design, I tend to use <strong>Adobe Illustrator</strong> mainly for creating logos, buttons, and UI elements for my games, as well as personal vector art. Every tool I use supports my goal of learning, improving, and expressing ideas through game development and design.
      </p>

      <div class="skill-card">
        <div class="card-header game-dev">Game Development</div>
        <div class="card-body dark-card">
          <img src="@/assets/media/Unity.png" alt="Unity logo" />
          <ul>
            <li>Game development, educational games, gameplay prototyping</li>
            <li>C# scripting in Unity</li>
          </ul>
        </div>
      </div>

      <div class="skill-card">
        <div class="card-header modeling">3D Modeling</div>
        <div class="card-body dark-card">
          <img src="@/assets/media/Blender.png" alt="Blender logo" />
          <ul>
            <li>3D modeling for games: props, environments, simple characters</li>
            <li>Basic rigging and animation</li>
          </ul>
        </div>
      </div>

      <div class="skill-card">
        <div class="card-header design">Graphic &amp; UI Design</div>
        <div class="card-body dark-card">
          <img src="@/assets/media/Illustrator.png" alt="Illustrator logo" />
          <ul>
            <li>UI elements (buttons, icons), logos</li>
            <li>Personal vector art</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skills-box {
  width: 95%;
  max-width: 1100px;
  margin: 2rem auto;
  padding: 2rem;
  background-color: #1f1f1f; /* Dark outer background */
  border: 2px solid #444;
  box-sizing: border-box;
  color: #f0f0f0;
}

.skills-container {
  font-family: Arial, sans-serif;
}

h2 {
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 1.5rem;
  color: #ffffff;
}

.description {
  text-align: justify;
  margin-bottom: 2rem;
  line-height: 1.6;
  font-size: 1rem;
  color: #ddd;
}

/* Skill Cards */
.skill-card {
  border: 1px solid #555;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  overflow: hidden;
}

/* Card Headers with unique color */
.card-header {
  color: white;
  font-weight: bold;
  padding: 0.8rem 1rem;
}

.card-header.game-dev {
  background-color: #2563eb; /* Darker blue */
}

.card-header.modeling {
  background-color: #ea580c; /* Deep orange */
}

.card-header.design {
  background-color: #6b7280; /* Grayish tone */
}

/* Shared dark card body styling */
.dark-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background-color: #2b2b2b;
}

.card-body img {
  width: 50px;
  height: 50px;
  object-fit: contain;
}

.card-body ul {
  list-style-type: disc;
  padding-left: 1.2rem;
}

.card-body li {
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
  color: #ccc;
}
</style>
