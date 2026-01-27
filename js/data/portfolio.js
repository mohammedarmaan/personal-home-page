// Portfolio data for Manav Kaneria

export const personalInfo = {
  name: 'Manav Kaneria',
  title: 'Full-Stack Software Developer',
  location: 'Boston, MA',
  phone: '+1 (857) 351-5029',
  email: 'manavkaneria@gmail.com',
  linkedin: 'https://linkedin.com/in/manavkaneria',
  github: 'https://github.com/gititmanav',
  tagline: 'Building scalable solutions from backend to frontend',
  bio: 'I\'m a Computer Science graduate student at Northeastern University with a passion for building robust, scalable applications. With experience across the full stack, I specialize in creating efficient backend systems and intuitive user interfaces.',
};

export const education = [
  {
    institution: 'Northeastern University',
    location: 'Boston, MA',
    degree: 'MS in Computer Science',
    period: 'August 2025 – Expected May 2027',
    coursework: ['Programming Design Paradigm', 'Database Management Systems'],
    current: true,
  },
  {
    institution: 'CVM University',
    location: 'Anand, India',
    degree: 'Bachelor of Engineering in Computer Science',
    period: 'August 2020 – May 2024',
    gpa: '3.84',
    coursework: [
      'Data Structures and Algorithms',
      'Web Development',
      'Software Engineering',
      'Object Oriented Programming',
      'Operating Systems',
    ],
    current: false,
  },
];

export const skills = {
  languages: ['Java', 'Python', 'JavaScript (ES6+)', 'TypeScript'],
  frameworks: ['Node.js', 'Express.js', 'React.js', 'Vue.js', 'Angular'],
  cloud: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
  databases: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Firebase'],
  tools: ['Git/GitHub', 'CI/CD pipelines', 'Swagger', 'Postman'],
  practices: ['Agile/Scrum', 'SDLC', 'RESTful Architecture'],
  concepts: [
    'Distributed Systems',
    'Data Structures & Algorithms',
    'Problem Solving',
  ],
};

export const experience = [
  {
    id: 'alian',
    company: 'Alian Software',
    location: 'India',
    role: 'Software Developer',
    period: 'May 2024 – July 2025',
    type: 'full-time',
    highlights: [
      {
        text: 'Developed and optimized Alian Hub, the company\'s flagship SaaS project management platform',
        metrics: 'improved system response time by ~20%',
        tech: ['Node.js', 'Express.js', 'MongoDB'],
      },
      {
        text: 'Engineered server-side optimizations including strategic content caching',
        metrics: 'shrinking page load times by 2.1s for 1M+ weekly users',
        tech: ['Caching', 'Performance'],
      },
      {
        text: 'Automated critical business workflows (report generation, time-tracking)',
        metrics: 'eliminating 20+ hours of manual work weekly',
        tech: ['Automation', 'Node.js'],
      },
      {
        text: 'Pioneered CSV batch import module with smart field-mapping',
        metrics: 'reducing onboarding from days to under 30 minutes',
        tech: ['Data Migration', 'ETL'],
      },
      {
        text: 'Conducted code reviews, UI performance audits, and unit testing',
        metrics: 'reducing production bugs by ~25%',
        tech: ['Testing', 'Code Review'],
      },
    ],
  },
  {
    id: 'varahi',
    company: 'Varahi Softech',
    location: 'India',
    role: 'Backend Developer Intern',
    period: 'January 2024 – April 2024',
    type: 'internship',
    highlights: [
      {
        text: 'Architected RESTful microservices for a live CRM platform',
        metrics:
          'powering invoicing, task tracking, analytics, inventory modules',
        tech: ['Node.js', 'Express.js', 'Microservices'],
      },
      {
        text: 'Optimized middleware and database query layers',
        metrics: 'reducing API latency by 180ms',
        tech: ['Performance', 'Database'],
      },
      {
        text: 'Integrated structured logging and fault-tolerant error-handling',
        metrics: 'cutting incident resolution time by 31%',
        tech: ['Logging', 'Error Handling'],
      },
    ],
  },
  {
    id: 'tatvasoft',
    company: 'TatvaSoft',
    location: 'India',
    role: 'Frontend Developer Intern',
    period: 'May 2023 – June 2023',
    type: 'internship',
    highlights: [
      {
        text: 'Refactored and optimized React.js state management',
        metrics: '50% faster first-contentful paint',
        tech: ['React.js', 'Performance'],
      },
      {
        text: 'Collaborated with UX designers to enhance responsiveness and accessibility',
        metrics: 'improved usability scores across devices',
        tech: ['UX', 'Accessibility'],
      },
    ],
  },
];

export const projects = [
  {
    id: 'calendar-clone',
    name: 'Google Calendar Clone',
    description:
      'A fully functional clone of Google Calendar supporting event creation, scheduling, and reminder notifications with recurring events and shared calendar access.',
    tech: ['Java', 'Swing', 'SQLite'],
    github:
      'https://github.com/gititmanav/Java-Calendar-Application--Google-Calendar-like-System-',
    highlights: [
      'Scalable event data model with optimized date-time management',
      'Recurring events and batch event creation (event series)',
      'Shared calendar access with intuitive GUI',
    ],
    category: 'desktop',
    featured: true,
  },
  {
    id: 'accounting-saas',
    name: 'Business Accounting SaaS',
    description:
      'A multi-tenant SaaS platform to digitize accounting and inventory operations for manufacturing businesses, enabling end-to-end automation of financial workflows.',
    tech: ['Node.js', 'Express', 'TypeScript', 'Vue.js', 'MongoDB'],
    highlights: [
      'Order management, purchase/sales tracking, automated ledger reconciliation',
      'Real-time balance sheet and P&L generation',
      'MongoDB aggregation pipelines for instant analytics',
    ],
    category: 'fullstack',
    featured: true,
  },
  {
    id: 'lane-detection',
    name: 'Lane Detection System',
    description:
      'Computer vision system to detect road lane markings using image preprocessing, canny edge detection, and Hough Transform techniques.',
    tech: ['Python', 'OpenCV'],
    highlights: [
      'Contour detection and region-of-interest masking',
      'Thresholding for varying lighting conditions',
      'Foundation for vision-based autonomous navigation',
    ],
    category: 'ml',
    featured: true,
  },
];

export const terminalCommands = {
  help: [
    'Available commands:',
    '  whoami     - Display developer info',
    '  skills     - List technical skills',
    '  projects   - View featured projects',
    '  experience - Show work history',
    '  contact    - Get contact information',
    '  clear      - Clear terminal',
    '  cd <page>  - Navigate to page (home, projects, experience)',
  ],
  whoami: [
    `Name: ${personalInfo.name}`,
    `Role: ${personalInfo.title}`,
    `Location: ${personalInfo.location}`,
    `Bio: ${personalInfo.bio}`,
  ],
  skills: [
    'Languages: ' + skills.languages.join(', '),
    'Frameworks: ' + skills.frameworks.join(', '),
    'Cloud: ' + skills.cloud.join(', '),
    'Databases: ' + skills.databases.join(', '),
  ],
  projects: projects.map(
    (p) => `[${p.category.toUpperCase()}] ${p.name} - ${p.tech.join(', ')}`,
  ),
  experience: experience.map((e) => `${e.role} @ ${e.company} (${e.period})`),
  contact: [
    `Email: ${personalInfo.email}`,
    `Phone: ${personalInfo.phone}`,
    `LinkedIn: ${personalInfo.linkedin}`,
    `GitHub: ${personalInfo.github}`,
  ],
};
