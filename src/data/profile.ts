export type SocialIcon = 'github' | 'linkedin' | 'youtube' | 'website' | 'mail'

export type Social = {
  label: string
  href: string
  icon: SocialIcon
}

export type SkillGroup = {
  title: string
  icon: 'server' | 'monitor' | 'database' | 'cloud' | 'bot' | 'wrench'
  items: string[]
}

export type Experience = {
  role: string
  company: string
  location?: string
  period: string
  bullets: string[]
}

export type Education = {
  degree: string
  school: string
  period: string
}

export const profile = {
  name: 'Richard Mendes',
  firstName: 'Richard',
  role: 'Senior Full Stack Engineer',
  location: 'Hamburg, Germany',
  workAuth: 'EU citizen (Portuguese)',
  availability: 'Open to Senior Full Stack roles · EU remote or onsite',
  email: 'mendesrichardcedric@gmail.com',
  phone: '+49 15563801294',
  phoneHref: 'tel:+4915563801294',
  cvPath: '/Richard-Mendes-CV.docx',
  cvFilename: 'Richard-Mendes-CV.docx',
  website: 'https://www.getmakedigital.com',
  websiteLabel: 'getmakedigital.com',
  heroHeadline: ['Complex workflows,', 'turned into products', 'people rely on.'],
  heroIntro:
    "I'm Richard — a senior full stack engineer with 11+ years building scalable web applications, REST APIs and payment integrations for fintech, hospitality and SaaS teams.",
  heroStats: [
    { value: '11+', label: 'Years shipping software' },
    { value: '5', label: 'Featured products in this portfolio' },
    { value: '3', label: 'Payment gateways integrated' },
    { value: 'EU', label: 'Work authorized · Portuguese citizen' },
  ],
  stackStrip: [
    'PHP',
    'Laravel',
    'React',
    'TypeScript',
    'Angular',
    'Vue.js',
    'Next.js',
    'MySQL',
    'MongoDB',
    'PostgreSQL',
    'Docker',
    'AWS',
    'Spring Boot',
    'CI/CD',
    'AI agent workflows',
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/richard9004', icon: 'github' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/richard-mendes-906676130',
      icon: 'linkedin',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/channel/UCG7mjvUGhQQUyeS728AtdLA',
      icon: 'youtube',
    },
    { label: 'Get Make Digital', href: 'https://www.getmakedigital.com', icon: 'website' },
    { label: 'Email', href: 'mailto:mendesrichardcedric@gmail.com', icon: 'mail' },
  ] satisfies Social[],
  about: [
    "I'm a senior full stack engineer based in Hamburg with 11+ years of experience building web applications, REST APIs and payment integrations for fintech, hospitality and SaaS products.",
    "My work sits where business logic gets complicated: virtual card applications and transaction reporting, hotel billing and guest communication, point-of-sale payments, community fundraising, and workflow tools with real-time editing. I'm most at home with PHP and Laravel on the backend, React, Vue or Angular on the front, and MySQL, MongoDB or PostgreSQL underneath — with Docker, AWS and CI/CD keeping releases boring.",
    "I also care about how products get found and how teams work. That's why I build SEO and analytics into what I ship, and why I standardise AI-assisted engineering workflows — agent rules, reusable skills and sub-agents — so teams move faster without losing codebase standards.",
  ],
  skillGroups: [
    {
      title: 'Backend & APIs',
      icon: 'server',
      items: [
        'PHP (5.x – 8.x)',
        'Laravel (5 – 12)',
        'Symfony',
        'REST APIs',
        'Payment gateways',
        'XML & JSON',
      ],
    },
    {
      title: 'Frontend',
      icon: 'monitor',
      items: [
        'TypeScript',
        'JavaScript',
        'React.js',
        'Vite',
        'Vue.js',
        'Angular (2 / 17 / 18)',
        'Next.js',
        'Expo',
        'HTML5 & CSS3',
        'Bootstrap',
      ],
    },
    {
      title: 'Databases',
      icon: 'database',
      items: ['MySQL', 'MongoDB', 'PostgreSQL'],
    },
    {
      title: 'Cloud & DevOps',
      icon: 'cloud',
      items: [
        'AWS (EC2, S3, Elastic Beanstalk)',
        'Docker',
        'GitLab CI/CD',
        'GitHub Actions',
        'SSH automated deployments',
        'Git & GitLab',
      ],
    },
    {
      title: 'AI workflows',
      icon: 'bot',
      items: [
        'Claude Code',
        'OpenCode',
        'OpenAI Codex',
        'Cline & Kilo Code',
        'GitHub Copilot Chat',
        'AGENTS.md & agent skills',
        'Sub-agents',
        'OpenRouter (Claude, DeepSeek, Kimi)',
      ],
    },
    {
      title: 'Other & CMS',
      icon: 'wrench',
      items: [
        'Java',
        'Spring Boot',
        'CodeIgniter',
        'CakePHP',
        'Smarty',
        'jQuery',
        'WooCommerce & PrestaShop plugins',
        'WordPress',
        'Joomla',
      ],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'CloudPlan GmbH',
      location: 'Hamburg, Germany',
      period: 'Apr 2025 – Present',
      bullets: [
        'Architected custom workflow features and dynamic edit-mode capabilities — custom parameters, comment threads, calendar popups and DataTables views — backed by PHP, Smarty, JavaScript and MongoDB.',
        'Built rich client-side tools including an interactive HTML5 drawing canvas, Chart.js data visualisations and progress indicators for real-time user editing and tracking.',
        'Developed an AWS S3-backed asset store for image uploads and media management, alongside automated PDF report generation from workflow data.',
        'Standardised AI-assisted engineering workflows across CLI and IDE agents (Claude Code, OpenCode, Cline, Kilo Code, GitHub Copilot Chat) — custom agent instructions, reusable skills, sub-agent orchestration, scoped tool permissions and OpenRouter multi-model integrations.',
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'App Tech Consultants',
      period: 'Aug 2024 – Mar 2025',
      bullets: [
        'Led the migration of the GivingToHelp platform to Angular 18 and Spring Boot 3, deploying on AWS (EC2, S3) for improved scalability, security and availability.',
        'Built and maintained full-stack web applications and RESTful APIs with Laravel, React.js, Vue.js and Next.js, backed by optimised MySQL and MongoDB databases.',
        'Built and deployed the MonitorWithMe remote monitoring application on AWS EC2, alongside custom WordPress and WooCommerce plugins and payment gateway integrations.',
      ],
    },
    {
      role: 'Full Stack Developer (Contract)',
      company: 'P3 Hotel Software',
      location: 'Dublin, Ireland',
      period: 'Apr 2024 – Jul 2024',
      bullets: [
        'Built dynamic Laravel email templates for booking confirmations, password resets, check-ins and check-outs.',
        'Automated multi-brand hotel communication workflows while ensuring responsive layouts and reliable email delivery.',
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'JoomDev Pvt. Ltd.',
      location: 'Delhi, India',
      period: 'Jul 2022 – Mar 2024',
      bullets: [
        'Engineered and maintained virtual card applications using Laravel and PHP.',
        'Integrated third-party payment gateway APIs, including Praxell Payment, and built financial transaction reporting.',
        'Optimised MySQL database queries and schemas for transaction-heavy workloads.',
        'Led and mentored developers on REST API integrations, code reviews and engineering best practices.',
        'Delivered integrations across Joomla, XML, JSON and external financial services.',
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'Nordic Intent / Kilowatt Agency',
      location: 'Goa, India',
      period: 'Dec 2020 – Jul 2022',
      bullets: [
        'Built the NextLevel platform with Laravel 6 and Vue.js for a Dutch client — scheduling, calendar, building management and workflow modules.',
        'Developed responsive React.js web applications and REST APIs for international clients.',
        'Created custom WooCommerce plugins for order processing and billing integrations while optimising performance and SEO.',
      ],
    },
    {
      role: 'Software Developer',
      company: 'Quagnitia Systems Pvt. Ltd.',
      location: 'Pune, India',
      period: 'Sep 2016 – Dec 2020',
      bullets: [
        'Developed full-stack web applications with Laravel, CodeIgniter and Angular 2, including APPOS POS and TicketSuite.',
        'Integrated the PayMeMate payment gateway and built custom WooCommerce and PrestaShop payment plugins.',
        'Implemented REST APIs, authentication flows and automated PDF generation, plus MySQL security and performance optimisations.',
      ],
    },
    {
      role: 'Web Developer',
      company: 'Cloud Infra Technologies',
      location: 'Goa, India',
      period: 'Jun 2015 – Aug 2016',
      bullets: [
        'Developed web applications and REST APIs with CakePHP, CodeIgniter and Core PHP, including CCAvenue payment gateway integrations.',
        'Built responsive interfaces with JavaScript, jQuery, HTML5, CSS3 and Bootstrap, and managed MySQL databases and cPanel deployments.',
      ],
    },
  ] satisfies Experience[],
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      school: 'ICS ASM, Pune, India',
      period: '2012 – 2015',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      school: "St. Xavier's College, Goa, India",
      period: '2009 – 2012',
    },
  ] satisfies Education[],
}
