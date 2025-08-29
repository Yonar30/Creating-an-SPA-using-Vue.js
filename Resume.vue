<template>
  <div class="resume">
    <header>
      <h1>Yonar SC</h1>
      <p class="title">Frontend Developer — Vue.js • JavaScript • HTML & CSS</p>
      <button class="btn" @click="toggleTheme">
        Switch to {{ darkMode ? 'Light' : 'Dark' }} Mode
      </button>
    </header>

    <section class="summary">
      <h2>Summary</h2>
      <p>
        Passionate frontend developer building responsive web interfaces using
        Vue.js and modern tooling.
      </p>
    </section>

    <section class="experience">
      <h2>Experience</h2>
      <div v-for="(job, index) in jobs" :key="index" class="job">
        <h3 @click="toggleJob(index)" class="job-title">
          {{ job.title }}
          <span>{{ expandedJob === index ? '▲' : '▼' }}</span>
        </h3>
        <p class="date">{{ job.date }}</p>
        <ul v-if="expandedJob === index">
          <li v-for="(task, tIndex) in job.tasks" :key="tIndex">{{ task }}</li>
        </ul>
      </div>
    </section>

    <section class="education">
      <h2>Education</h2>
      <p>B.S. in Web Development — Holy Angel University</p>
    </section>

    <section class="skills">
      <h2>Skills</h2>
      <button class="btn" @click="toggleSkills">
        {{ showSkills ? 'Hide Skills' : 'Show Skills' }}
      </button>
      <ul v-if="showSkills" class="skills-list">
        <li v-for="(skill, index) in skills" :key="index">{{ skill }}</li>
      </ul>
    </section>

    <footer>
      <p>Contact: yonar@gmail.com • GitHub: github.com/yonar30</p>
    </footer>
  </div>
</template>

<script src="./script.js"></script>
