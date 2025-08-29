export default {
  name: 'Resume',
  data() {
    return {
      darkMode: false,
      showSkills: true,
      expandedJob: null,
      skills: ['Vue 3', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Git & GitHub'],
      jobs: [
        {
          title: 'Junior Web Developer — Cloudstaff',
          date: '2026 — 2027',
          tasks: [
            'Developed internal tools using Vue.js and Node.js.',
            'Worked with senior developers to optimize frontend performance.',
          ],
        },
        {
          title: 'IT Support Intern — ENTECH',
          date: '2025 — 2026',
          tasks: [
            'Provided technical support for hardware and software issues.',
            'Assisted in setting up and maintaining company networks.',
          ],
        },
        {
          title: 'Freelance Web Developer',
          date: '2024 — 2025',
          tasks: [
            'Designed and deployed responsive portfolio websites for clients.',
            'Customized WordPress themes and integrated third-party plugins.',
          ],
        },
      ],
    };
  },
  methods: {
    toggleTheme() {
      this.darkMode = !this.darkMode;
      document.body.classList.toggle('dark', this.darkMode);
    },
    toggleSkills() {
      this.showSkills = !this.showSkills;
    },
    toggleJob(index) {
      this.expandedJob = this.expandedJob === index ? null : index;
    },
  },
};
