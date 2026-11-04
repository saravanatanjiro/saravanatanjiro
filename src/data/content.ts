// Single source of truth for all site copy. Never invent facts here.

export const PROFILE = {
  name: 'Saravanakumar V',
  headline:
    'Computer Science & Design Undergraduate | Systems, Edge AI & Embedded Systems Developer',
  location: 'Chennai, Tamil Nadu, India',
  degree: 'B.E. Computer Science and Design',
  college: 'Easwari Engineering College, Chennai',
  expected: 'Expected 2029',
  github: 'https://github.com/saravanatanjiro',
  linkedin: 'https://www.linkedin.com/in/saravanakumar-v-386352381',
  // Email is assembled at click time so it is never scrapable plain text.
  emailUser: 'saravanakumarkumaran08',
  emailHost: 'gmail.com',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ROLES = [
  'Systems Programmer',
  'Edge AI Developer',
  'Embedded Systems Builder',
  'AR & Android Developer',
];

export const ORBIT_TECH = ['Kotlin', 'Python', 'C++', 'Arduino', 'ARCore', 'Ollama'];

export const EVENTS = [
  'Meta \u00d7 PyTorch \u00d7 Hugging Face OpenEnv',
  'Scaler School of Technology',
  'Vibe-a-Thon 2026',
  'TCS Day',
  'SSN Hackathon',
  'Tarang \u201925',
];

export const ABOUT_CARDS = [
  {
    icon: 'brain',
    title: 'Local AI & Agents',
    text: 'Multi-agent systems, local LLMs with Ollama, and reinforcement learning with OpenEnv and Unsloth.',
    tags: ['Ollama', 'OpenRouter', 'OpenEnv', 'Unsloth', 'RL'],
  },
  {
    icon: 'cpu',
    title: 'Systems & Embedded',
    text: 'Hardware-software integration with Arduino, AD8232 bio-amplifiers and Bluetooth HID APIs, developed on Linux.',
    tags: ['Arduino', 'AD8232', 'Bluetooth HID', 'Ubuntu', 'Zorin OS'],
  },
  {
    icon: 'phone',
    title: 'Mobile & AR',
    text: 'Native Android with Kotlin and Jetpack Compose, plus Unity as a Library and ARCore for offline-first spatial apps.',
    tags: ['Kotlin', 'Compose', 'UaaL', 'ARCore', 'Room DB'],
  },
];

export const STATS = [
  { to: 80, prefix: '', suffix: '+', label: 'LeetCode problems', sub: 'C, C++ & Python' },
  { to: 800, prefix: 'Top ', suffix: '', label: 'OpenEnv finalist', sub: 'Meta \u00d7 PyTorch \u00d7 HF' },
  { to: 3, prefix: '', suffix: 'rd', label: 'Vibe-a-Thon 2026', sub: 'of 500+ teams' },
  { to: 94, prefix: '', suffix: '%', label: 'NPTEL Elite + Gold', sub: 'Joy of Computing, Python' },
  { to: 1, prefix: '', suffix: 'st', label: 'TCS Day', sub: 'Technical competition' },
];

export const SKILL_TABS = [
  {
    id: 'languages',
    icon: 'code',
    items: ['C', 'C++', 'Python', 'Kotlin', 'Java', 'Dart', 'SQL', 'Bash', 'HTML/CSS'],
  },
  {
    id: 'ai-ml',
    icon: 'brain',
    items: [
      'Multi-Agent Systems',
      'Local LLMs (Ollama)',
      'OpenRouter',
      'OpenEnv',
      'Unsloth',
      'Reinforcement Learning',
    ],
  },
  {
    id: 'mobile',
    icon: 'phone',
    items: [
      'Jetpack Compose',
      'Android SDK',
      'Unity as a Library (UaaL)',
      'ARCore',
      'Room DB',
      'FastAPI',
    ],
  },
  {
    id: 'systems',
    icon: 'cpu',
    items: [
      'Linux (Ubuntu, Zorin OS)',
      'Arduino',
      'AD8232 Bio-Amplifiers',
      'Bluetooth HID APIs',
      'Hardware TRNG Systems',
    ],
  },
  {
    id: 'tools',
    icon: 'wrench',
    items: ['Git', 'VS Code', 'Android Studio', 'Figma'],
  },
];

export const ACHIEVEMENTS = [
  {
    icon: 'rocket',
    badge: '2026',
    title: 'Top 800 Finalist',
    text: 'Qualified nationwide at the Meta \u00d7 PyTorch \u00d7 Hugging Face OpenEnv Hackathon and presented Cloud Arena RL at the grand finale at Scaler School of Technology, Bangalore.',
    featured: true,
  },
  {
    icon: 'trophy',
    badge: 'Winner',
    title: '1st Place \u2014 TCS Day',
    text: 'Won the TCS Day technical competition conducted at Easwari Engineering College.',
  },
  {
    icon: 'medal',
    badge: '2026',
    title: '3rd Place \u2014 Vibe-a-Thon',
    text: 'Placed 3rd out of 500+ competing teams with ResQ-AI, built within a 48-hour timeline.',
  },
  {
    icon: 'grad',
    badge: '2026',
    title: 'NPTEL Elite + Gold',
    text: 'The Joy of Computing using Python \u2014 certified with a score of 94%.',
  },
  {
    icon: 'award',
    badge: '2025\u20132026',
    title: 'Hackathon Awards',
    text: 'Technical awards at the SSN and Tarang \u201925 hackathons.',
  },
  {
    icon: 'code',
    badge: 'Ongoing',
    title: '80+ LeetCode Problems',
    text: 'Algorithmic problem solving across C, C++ and Python.',
  },
];
