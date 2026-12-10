/**
 * Centralized portfolio configuration for T. Thirta Chandra.
 * Edit contact placeholders, projects, or stack entries here without touching components.
 */

export const siteProfile = {
  monogram: 'TTC',
  fullName: 'T. Thirta Chandra',
  title: 'FULL-STACK DEVELOPER',
  subtitle: 'Software Developer in Development',
  status: {
    active: true,
    label: 'Building systems & web applications',
  },
  year: '2026',
};

export const navLinks = [
  { id: 'home', index: '00', label: 'Home', href: '#top' },
  { id: 'about', index: '01', label: 'About', href: '#about' },
  { id: 'stack', index: '02', label: 'Stack', href: '#stack' },
  { id: 'work', index: '03', label: 'Work', href: '#work' },
  { id: 'certifications', index: '04', label: 'Certifications', href: '#certifications' },
  { id: 'contact', index: '05', label: 'Contact', href: '#contact' },
];

export const heroContent = {
  eyebrow: 'T. Thirta Chandra // Full-Stack Developer',
  headlineLines: [
    { text: 'BUILDING', style: 'display' },
    { text: 'DIGITAL', style: 'display', indent: true },
    {
      parts: [{ text: 'systems & interfaces.', style: 'serif-accent' }],
    },
  ],
  intro:
    'Developer focused on building interactive digital experiences, exploring software architecture, and understanding how systems work beneath the interface.',
  primaryCta: {
    label: 'Explore My Work',
    href: '#work',
  },
  secondaryCta: {
    label: 'Contact Me',
    href: '#contact',
  },
  focusPanel: {
    index: 'SYSTEMS // FOCUS',
    title: 'Active Exploration',
    summary:
      'Working across JavaScript, React, backend & database fundamentals, Linux environments, and local LLM workflows.',
    highlights: [
      { label: 'Web Engineering', value: 'React · JavaScript · Node.js' },
      { label: 'Systems & AI', value: 'Kali / Hyprland · Ollama' },
    ],
  },
};

export const marqueeItems = [
  'FULL-STACK DEVELOPMENT',
  'JAVASCRIPT ARCHITECTURE',
  'REACT & VITE',
  'DATA STRUCTURES & ALGORITHMS',
  'LINUX & HYPRLAND',
  'LOCAL AI EXPERIMENTATION',
];

export const aboutContent = {
  index: '01',
  eyebrow: 'About Me',
  titleLead: 'Understanding software',
  titleAccent: 'beneath',
  titleTail: 'the interface.',
  paragraphs: [
    'I’m T. Thirta Chandra, a developer interested in building interactive digital experiences, exploring software architecture, and creating practical applications from the ground up.',
    'My core foundation is rooted in JavaScript—working hands-on with objects, closures, object-oriented architecture, DOM manipulation, and component-driven interfaces in React and Vite. Alongside frontend craft, I’m expanding into backend development and relational databases using Node.js, SQL, MySQL, and Oracle Database.',
    'Outside the browser, I spend time configuring Linux environments (Kali Linux Rolling, Hyprland, Bash, WSL, and GCC) and experimenting with local AI models via Ollama and OpenCode—always driven by curiosity about how tools and systems operate under the hood.',
  ],
  pillars: [
    {
      code: '01',
      title: 'Web & UI Engineering',
      detail: 'Interactive interfaces, semantic structure, and modular React components.',
    },
    {
      code: '02',
      title: 'Backend & Data Foundations',
      detail: 'Developing practical skills in Node.js, SQL, and relational database modeling.',
    },
    {
      code: '03',
      title: 'Systems & CLI Craft',
      detail: 'Linux customization, shell workflows, and low-level environment tooling.',
    },
    {
      code: '04',
      title: 'Learning by Building',
      detail: 'Testing ideas through focused code projects and local AI experimentation.',
    },
  ],
};

export const stackData = {
  index: '02',
  eyebrow: 'Technical Stack',
  titleLead: 'Tools, concepts &',
  titleAccent: 'systems',
  titleTail: 'explored.',
  categories: [
    {
      id: 'frontend',
      index: '01',
      title: 'Frontend',
      levelNote: 'Core Practice',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'React',
        'Vite',
        'DOM Manipulation',
        'Responsive Web Design',
        'Component-Based Development',
        'JavaScript OOP',
      ],
    },
    {
      id: 'backend',
      index: '02',
      title: 'Backend',
      levelNote: 'Developing',
      items: ['Node.js', 'Backend Development', 'Server-Side Fundamentals'],
    },
    {
      id: 'databases',
      index: '03',
      title: 'Databases',
      levelNote: 'Developing',
      items: ['MySQL', 'Oracle Database', 'SQL', 'Relational Database Concepts'],
    },
    {
      id: 'linux',
      index: '04',
      title: 'Linux & Systems',
      levelNote: 'Practical Environment',
      items: [
        'Kali Linux Rolling',
        'Hyprland',
        'JaKooLit Configuration',
        'Waypaper',
        'swww',
        'Bash Scripting',
        'WSL',
        'GCC',
        'Windows 11',
        'CLI Experimentation',
      ],
    },
    {
      id: 'ai',
      index: '05',
      title: 'AI Tools',
      levelNote: 'Local Experimentation',
      items: [
        'Ollama 0.40.18',
        'Qwen 3.5 4B (Q4_K_M)',
        'OpenCode 1.19.6',
        'Local LLM Deployment',
        'CPU-Based Inference',
        'Context Window Tuning',
        'AI-Assisted Workflows',
      ],
    },
  ],
  concepts: {
    javascript: {
      title: 'JavaScript Concepts',
      subtitle: 'Language Mechanics & Architecture',
      items: [
        'Objects',
        'Factory Functions',
        'Constructor Functions',
        'Classes',
        'Closures',
        'Scope & IIFEs',
        'ES Modules',
        'Public & Private Properties',
        'Inheritance',
        'this Keyword',
        'Array Data Management',
        'crypto.randomUUID()',
        'DOM & Event Handling',
      ],
    },
    dsaGroups: [
      {
        group: 'Trees & Range Structures',
        topics: ['Red-Black Trees', 'Tries', 'Skip Lists', 'Segment Trees', 'Fenwick Trees'],
      },
      {
        group: 'Hashing & Disjoint Sets',
        topics: [
          'Hash Tables',
          'Collision Resolution',
          'Disjoint Sets',
          'Union by Rank',
          'Path Compression',
        ],
      },
      {
        group: 'Graph Algorithms',
        topics: [
          "Kruskal's",
          "Prim's",
          "Dijkstra's",
          'Bellman-Ford',
          'Floyd-Warshall',
          "Warshall's",
        ],
      },
    ],
  },
  interests: {
    title: 'Additional Interests & Exploration',
    note: 'Areas of active curiosity distinct from completed practical builds',
    items: [
      'Cybersecurity',
      'Ethical Hacking',
      'Web Security',
      'Bug Bounty Hunting',
      'ESP32',
      'IoT',
      'Interactive Web Applications',
      'Browser-Based Software',
    ],
  },
};

export const projectCategories = ['All', 'Web & JS', 'Systems & AI'];

export const projects = [
  {
    id: 'js-library-management',
    index: '01',
    title: 'JavaScript Library Management',
    category: 'Web & JS',
    status: 'Completed Study Project',
    featured: true,
    visualType: 'library',
    summary:
      'An object-oriented JavaScript library management application built while exploring classes, factory functions, constructors, and structured state management.',
    overview:
      'Created to practice object-oriented JavaScript architecture in a real browser workflow without external frameworks. Focuses on encapsulation, clean instance creation, and deterministic ID generation.',
    highlights: [
      'Structured with JavaScript classes, factory functions, and constructor patterns',
      'Encapsulated state using private class properties',
      'Managed collection entries inside myLibrary[] with crypto.randomUUID() identifiers',
    ],
    stack: ['JavaScript', 'OOP Classes', 'Private Properties', 'crypto.randomUUID()', 'DOM'],
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: 'react-vite-video-editor',
    index: '02',
    title: 'React + Vite Video Editor Exploration',
    category: 'Web & JS',
    status: 'Exploration / Work in Progress',
    featured: false,
    visualType: 'timeline',
    summary:
      'An early browser-based video editor interface exploration inspired by Filmora, studying multi-track layout ergonomics in React and Vite.',
    overview:
      'An ongoing UI and architecture exploration investigating how complex timeline tools and responsive media workspaces can be structured cleanly in modern browser applications.',
    highlights: [
      'Component-based workspace layout modeled after desktop non-linear editors',
      'Built on Vite and React for fast iteration on interactive controls',
      'Focused on interface architecture rather than commercial media rendering',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'CSS3'],
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: 'local-ai-experimentation',
    index: '03',
    title: 'Local AI Experimentation',
    category: 'Systems & AI',
    status: 'Active Experimentation',
    featured: false,
    visualType: 'ai',
    summary:
      'Hands-on testing with running quantized language models completely locally under real hardware and CPU-inference constraints.',
    overview:
      'Set up and benchmarked a local coding assistant workflow using Ollama 0.40.18, Qwen 3.5 4B (Q4_K_M), and OpenCode 1.19.6 to understand offline inference trade-offs.',
    highlights: [
      'Configured Ollama 0.40.18 serving Qwen 3.5 4B Q4_K_M locally',
      'Integrated OpenCode 1.19.6 for terminal-based AI-assisted coding workflows',
      'Tested CPU-based inference throughput and context window memory limits',
    ],
    stack: ['Ollama 0.40.18', 'Qwen 3.5 4B Q4_K_M', 'OpenCode 1.19.6', 'CPU Inference'],
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: 'linux-customization',
    index: '04',
    title: 'Linux Customization & Environment',
    category: 'Systems & AI',
    status: 'Environment Configuration',
    featured: false,
    visualType: 'terminal',
    summary:
      'Custom Wayland desktop and command-line workflow built on Kali Linux Rolling with Hyprland, JaKooLit dotfiles, and Bash automation.',
    overview:
      'Configured a tailored Linux development environment across Kali Linux Rolling and Windows 11/WSL to streamline window management, theming, and C/web tooling.',
    highlights: [
      'Tuned Hyprland tiling workflows via JaKooLit configuration',
      'Integrated Waypaper and swww for dynamic Wayland wallpaper management',
      'Automated environment routines using Bash scripting and GCC tooling',
    ],
    stack: ['Kali Linux Rolling', 'Hyprland', 'JaKooLit', 'Bash', 'Waypaper', 'swww'],
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: 'personal-developer-portfolio',
    index: '05',
    title: 'Personal Developer Portfolio',
    category: 'Web & JS',
    status: 'Active Build',
    featured: false,
    visualType: 'portfolio',
    summary:
      'This personal developer portfolio engineered with modular React components, custom CSS design tokens, and Motion choreography.',
    overview:
      'Designed and built to present my actual engineering work, CS foundations, systems experiments, and verified certification in a dark, typographically focused layout.',
    highlights: [
      'Centralized configuration architecture separating data from UI components',
      'Fluid clamp() typography, asymmetric CSS Grid, and accessible dialog patterns',
      'Reduced-motion-aware transitions powered by Motion and Vite',
    ],
    stack: ['React', 'JavaScript', 'Vite', 'CSS3', 'Motion'],
    repoUrl: null,
    liveUrl: null,
  },
];

export const certificationsData = {
  index: '04',
  eyebrow: 'Certifications',
  titleLead: 'Verified',
  titleAccent: 'credentials.',
  items: [
    {
      id: 'fcc-rwd',
      title: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
      credentialId: 'fcc-c5ee3a91-3477-40e7-b72e-cd7cc7b29058',
      verifyUrl:
        'https://www.freecodecamp.org/certification/fcc-c5ee3a91-3477-40e7-b72e-cd7cc7b29058/responsive-web-design-v9',
      summary:
        'Covers semantic HTML5, modern CSS layout systems (Flexbox and Grid), typography, accessibility fundamentals, and responsive design across viewports.',
    },
  ],
};

export const educationData = {
  index: 'EDU',
  eyebrow: 'Education',
  institution: 'KLE Technological University',
  department: 'Computer Science and Engineering',
  semester: '3rd Semester',
  division: 'Division F',
};

export const contactData = {
  index: '05',
  eyebrow: 'Contact',
  titleLead: 'Let’s connect &',
  titleAccent: 'build',
  titleTail: 'something.',
  subcopy:
    'Open to technical conversations, collaborating on software projects, and exchanging ideas on web engineering, Linux, and systems.',
  channels: [
    {
      id: 'email',
      label: 'Email',
      value: 't.thirtachandra@example.com',
      href: null,
      placeholderNote: 'Editable placeholder — update in src/data/portfolioData.js',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/your-username',
      href: null,
      placeholderNote: 'Editable placeholder — add your GitHub URL in portfolioData.js',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/your-profile',
      href: null,
      placeholderNote: 'Editable placeholder — add your LinkedIn URL in portfolioData.js',
    },
  ],
};
