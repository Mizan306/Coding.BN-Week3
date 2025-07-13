<template>
  <div class="about-container">
    <div class="about-box">
      <h2 class="about-heading">About Me</h2>
      <p>
        I’m an amateur 3D model artist and game developer who enjoys building interactive experiences with purpose.
        I primarily use Blender to model assets specifically for my own game projects, focusing on creating props,
        environments, and visuals that fit my games’ needs. For game development, I usually work in Unity,
        creating educational games that aim to teach or inform players. Occasionally, I experiment with new mechanics
        and systems as part of my upskilling journey, learning through hands-on development.
      </p>

      <p>
        In addition to game creation, I use Filmora to edit videos related to my work, including educational breakdowns
        of game mechanics, festive greetings, and short gameplay clips or trailers. For visual design, I tend to use
        Adobe Illustrator, mainly for creating logos, buttons, and UI elements for my games, as well as personal vector art.
        Every tool I use supports my goal of learning, improving, and expressing ideas through game development and design.
      </p>
    </div>
  </div>
</template>

<style scoped>
.about-container {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 2rem 1.5rem;
  background-color: #2a2a2a; /* Previously inside box color, now outer */
  min-height: 85vh;
}

.about-box {
  background-color: #1f1f1f; /* Previously outer container color, now inner box */
  border: 2px solid #333;
  padding: 2rem 3rem;
  width: 100%;
  max-width: 1200px;
  box-sizing: border-box;
  font-size: 1.15rem;
  line-height: 1.75;
  color: #eaeaea;
  border-radius: 4px;
}

.about-heading {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  text-align: center;
  color: #ffffff;
}

.about-box p {
  margin-bottom: 1rem;
  text-align: justify;
}

@media (max-width: 768px) {
  .about-box {
    padding: 1.5rem;
    font-size: 1rem;
  }
}
</style>
