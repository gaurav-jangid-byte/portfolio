import type { Project, SkillCategoryGroup, JourneyStep } from '../types';

export const PERSONAL_INFO = {
  name: 'Gaurav Jangid',
  role: 'Software Developer | Application Developer | AI Tools Enthusiast',
  headline: 'I turn ideas into digital products.',
  subheadline:
    'Computer Science Engineering student crafting native Android apps, modern web experiences, and practical software solutions with modern tech stacks and AI-assisted workflows.',
  education: {
    degree: 'B.Tech in Computer Science Engineering',
    semester: '7th Semester',
    field: 'Computer Science & Engineering',
    location: 'Jaipur, Rajasthan, India',
    status: 'Expected Graduation 2027',
  },
  location: 'Jaipur, Rajasthan, India',
  availability: 'Open to Entry-Level Opportunities',
  email: 'gauravjd0226@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gaurav-jangid-52b918411',
  github: 'https://github.com/gaurav-jangid-byte',
  bio: [
    'I am a 7th-semester Computer Science Engineering student based in Jaipur, Rajasthan, driven by the thrill of turning concepts into working software.',
    'My journey is defined by hands-on building: from developing native Android applications with Kotlin and Jetpack Compose, to crafting responsive web applications with PHP, SQL, and modern JavaScript, to augmenting development efficiency with generative AI tools.',
    'I believe the best way to master technology is through practical implementation — solving real problems, profiling bottlenecks, and refining user interfaces until they feel intuitive and reliable.',
    'I am actively seeking an entry-level software developer or application developer opportunity where I can contribute meaningful code, collaborate with experienced engineers, and continuously elevate my engineering skills.',
  ],
  stats: [
    { label: 'Academic Standing', value: '7th Sem', detail: 'B.Tech CSE' },
    { label: 'Featured Projects', value: '7', detail: 'Native, Flutter & Web' },
    { label: 'Primary Domains', value: 'Android & Web', detail: 'Full-stack & Native' },
    { label: 'Based In', value: 'Jaipur, IN', detail: 'Rajasthan, India' },
  ],
  pillars: [
    {
      title: 'Hands-on Implementation',
      description:
        'Focusing on working code, modular architectures, and concrete project delivery rather than theoretical memorization.',
    },
    {
      title: 'Modern Android & Web Stack',
      description:
        'Building native mobile experiences with Kotlin & Jetpack Compose alongside responsive web interfaces powered by modern JavaScript and clean backend APIs.',
    },
    {
      title: 'AI-Assisted Efficiency',
      description:
        'Integrating generative AI tools into development workflows for rapid prototyping, intelligent feature integration, and faster iteration loops.',
    },
    {
      title: 'Curiosity & Continuous Growth',
      description:
        'Always exploring new frameworks, profiling performance, and eager to learn from experienced mentors in production environments.',
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'fleetmgr',
    title: 'FleetMgr',
    subtitle: 'Fleet & Logistics Management Software',
    category: 'web',
    status: 'Prototype',
    summary:
      'A comprehensive fleet and logistics management system designed for operational visibility, trip lifecycle tracking, and driver telemetry.',
    description:
      'FleetMgr was conceived to eliminate blind spots in commercial logistics. Built around operational workflows, it provides dispatchers and fleet owners with a central command center to monitor vehicle readiness, assign trips, track vehicle lifecycles, and enforce role-based access across warehouse staff and drivers.',
    techStack: ['PHP', 'MySQL', 'REST APIs', 'JavaScript', 'Tailwind CSS', 'Chart.js'],
    features: [
      'Fleet & Trip Command Dashboards with real-time operational status cards',
      'End-to-End Trip Lifecycle Management (Dispatched, En Route, Delayed, Completed)',
      'Vehicle telemetry monitoring, maintenance alerts, and fuel logs',
      'Role-based authorization (Fleet Owner, Dispatcher, Driver, Fleet Manager)',
      'Relational database schema optimized for fast trip lookups and reporting',
      'Exportable operational analytics and trip turnaround metrics',
    ],
    architecture: {
      frontend: 'Responsive modular UI with Tailwind CSS and dynamic JavaScript state',
      backend: 'PHP REST API endpoints handling transactional trip logic',
      database: 'MySQL relational schema with indexed tables for vehicles, trips, and drivers',
      connectivity: 'JSON over HTTP with authenticated session tokens',
    },
    challengesAndLearnings: [
      'Modeled complex trip states to prevent conflicting updates between dispatchers and drivers.',
      'Designed efficient SQL queries to aggregate fleet KPIs without slowing down the active trip feed.',
      'Deepened practical understanding of backend authorization guards and relational database normalisation.',
    ],
    mockUiType: 'fleetmgr',
    githubUrl: 'https://github.com/gaurav-jangid-byte/fleetmgr',
  },
  {
    id: 'copivo',
    title: 'Copivo',
    subtitle: 'Connected Customer & Local Business Platform',
    category: 'android',
    status: 'Concept',
    summary:
      'A community commerce mobile application concept bridging local neighborhood businesses with nearby customers.',
    description:
      'Copivo bridges the digital gap for local retail shops and service providers. It empowers customers to discover neighborhood merchants, browse live product catalogs, and chat directly with business owners for quick inquiries — avoiding the impersonal overhead of mega-marketplaces.',
    techStack: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'REST APIs', 'Material Design 3', 'Firebase'],
    features: [
      'Customer-centric mobile interface built with native Jetpack Compose components',
      'Nearby business and specialty shop discovery with categorical filtering',
      'Direct in-app merchant messaging for stock inquiries and reservations',
      'Visual product catalogs and interactive service menus with rich media cards',
      'Personalized favorites, store bookmarking, and local business reviews',
      'Clean navigation architecture following modern Android architectural standards',
    ],
    architecture: {
      frontend: '100% Jetpack Compose with declarative state management (ViewModel + StateFlow)',
      backend: 'RESTful API architecture ready for Node.js / PHP backend integration',
      database: 'Local Room database caching paired with remote cloud sync',
      connectivity: 'Retrofit HTTP client with Coroutines for asynchronous networking',
    },
    challengesAndLearnings: [
      'Engineered smooth list rendering and image caching for long business directory feeds.',
      'Designed declarative UI states to gracefully handle offline browsing and pending syncs.',
      'Explored community-first UX patterns that prioritize quick direct communication over complex checkout funnels.',
    ],
    mockUiType: 'copivo',
    githubUrl: 'https://github.com/gaurav-jangid-byte/copivo',
  },
  {
    id: 'airmouse',
    title: 'AirMouse',
    subtitle: 'Smartphone as a Low-Latency Wireless Mouse & Trackpad',
    category: 'android',
    status: 'In Progress',
    summary:
      'A native Android application transforming your smartphone into a responsive wireless trackpad, precision mouse, and presentation clicker.',
    description:
      'AirMouse eliminates the need to carry external mice or presentation remotes. By harnessing high-frequency multi-touch sensors and low-overhead communication protocols, it converts phone touch gestures into instant cursor commands, smooth scrolling, and slide transitions on your computer.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Android Bluetooth HID', 'Wi-Fi UDP/TCP Sockets', 'Python Companion'],
    features: [
      'Multi-touch gesture engine supporting tap-to-click, two-finger scrolling, and drag-and-drop',
      'Dual connectivity mode: Bluetooth HID profile and local Wi-Fi socket transport',
      'Real-time connection telemetry, latency monitoring, and battery-friendly polling',
      'Dedicated Presentation Remote mode with slide navigation and black-screen toggles',
      'Haptic feedback integration giving tactile confirmation on clicks and gestures',
      'Customizable cursor sensitivity, scroll inversion, and ergonomic button layouts',
    ],
    architecture: {
      frontend: 'Jetpack Compose touch surface intercepting PointerInputScope gestures',
      backend: 'Lightweight desktop companion script written in Python / socket server',
      connectivity: 'Low-latency UDP packets over local LAN or standard Bluetooth HID',
    },
    challengesAndLearnings: [
      'Tackled sensor jitter and packet latency to ensure smooth, natural cursor acceleration.',
      'Managed low-level Android Bluetooth HID API permissions across various Android OS versions.',
      'Discovered the power of Kotlin Coroutines for asynchronous socket event streaming without UI frame drops.',
    ],
    mockUiType: 'airmouse',
    githubUrl: 'https://github.com/gaurav-jangid-byte/airmouse',
  },
  {
    id: 'gx1',
    title: 'GX1',
    subtitle: 'Smart On-Demand Printing Application',
    category: 'android',
    status: 'Concept',
    summary:
      'An Android application concept streamlining document printing by connecting students and professionals with nearby print shops.',
    description:
      'GX1 rethinks the frustrating experience of standing in queues at printing shops. Users can configure multi-page print jobs, preview documents, select nearby shops via location or quick QR scan, and submit their files with precise color and binding settings for immediate pickup.',
    techStack: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'Google Maps API', 'QR Scanner', 'PHP / REST API'],
    features: [
      'Multi-format file upload and in-app document preview with page count verification',
      'Instant shop pairing using camera QR scanning or location-based shop discovery',
      'Granular print specification: Color vs B/W, duplexing, paper weight, and spiral binding',
      'Automated job cost estimator with transparent pricing breakdown',
      'Real-time print order status tracker (Queued, Printing, Ready for Pickup)',
      'Shop workflow dashboard concept for store operators to manage print queues',
    ],
    architecture: {
      frontend: 'Native Android application with Material 3 components and CameraX QR scanner',
      backend: 'PHP API for print job management and document metadata processing',
      database: 'MySQL database storing print orders, shop locations, and rates',
      connectivity: 'Encrypted HTTPS multipart file transfers with hash verification',
    },
    challengesAndLearnings: [
      'Designed an intuitive multi-step print configuration wizard without overwhelming the user.',
      'Integrated CameraX scanning for instant QR recognition under varied lighting conditions.',
      'Studied secure temporary file storage lifecycle on mobile devices to protect user privacy.',
    ],
    mockUiType: 'gx1',
    githubUrl: 'https://github.com/gaurav-jangid-byte/gx1',
  },
  {
    id: 'jobagent',
    title: 'AI-Powered Job Agent',
    subtitle: 'Intelligent Career Assistant & Application Pipeline',
    category: 'ai',
    status: 'In Progress',
    summary:
      'An AI-driven career assistant that analyzes job postings, highlights resume keyword matches, and organizes applications in a Kanban pipeline.',
    description:
      'Job hunting often involves repetitive tailoring and chaotic spreadsheets. The AI-Powered Job Agent leverages Large Language Models to evaluate job descriptions against a candidate profile, surface skill matches, recommend tailored bullet points, and track application stages.',
    techStack: ['Python', 'FastAPI', 'Generative AI APIs', 'React / Next.js', 'SQLite', 'Tailwind CSS'],
    features: [
      'Job description parsing and keyword extraction against candidate profile',
      'Generative AI resume customization suggestions and ATS compatibility checks',
      'Visual drag-and-drop Kanban application tracker (Applied, Interviewing, Offer, Archived)',
      'Tailored interview question generator based on specific job requirement summaries',
      'Company research and culture notes aggregator',
      'Local database persistence ensuring privacy of resume data and job history',
    ],
    architecture: {
      frontend: 'React application with interactive Kanban boards and markdown previews',
      backend: 'FastAPI (Python) server orchestrating prompt chains and data persistence',
      aiEngine: 'Generative AI API integration with structured prompt templates and response parsing',
      database: 'SQLite database with schema for candidates, job listings, and application events',
    },
    challengesAndLearnings: [
      'Designed prompt engineering strategies to yield structured JSON outputs for reliable UI rendering.',
      'Balanced AI automation with human oversight to keep resume customization genuine and authentic.',
      'Deepened skills in building asynchronous Python backends using FastAPI and Pydantic validation.',
    ],
    mockUiType: 'jobagent',
    githubUrl: 'https://github.com/gaurav-jangid-byte/ai-job-agent',
  },
  {
    id: 'chronos',
    title: 'Swiss World Chronometer',
    subtitle: 'Minimalist Multi-Timezone & Solar Astronomical Clock',
    category: 'web',
    status: 'Completed',
    summary:
      'A high-precision minimalist world chronometer featuring Swiss editorial typography, real-time rolling seconds drum, astronomical daylight computation, and tri-mode visual themes.',
    description:
      'Designed to explore ultra-minimalist industrial design and precision frontend architecture. Features a rolling mechanical seconds drum, 12h/24h dual formats, astronomical solar calculator with daylight duration, interactive city selector covering global timezones, and tactile Web Audio ticking synthesized in real time.',
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Web Audio API', 'Astronomy Algorithms', 'Vite'],
    features: [
      'Tri-Mode Design System: Clean White, Studio Grey, and Precision Black minimalist palettes',
      'Continuous mechanical rolling seconds drum animation synced to system millisecond ticks',
      'Real-time Astronomical Solar Calculator computing precise sunrise, sunset, and daylight hours per latitude',
      'Tactile Web Audio mechanical tick synthesizer producing genuine escapement acoustics',
      'Searchable global cities matrix with live UTC offset resolution and timezone conversion',
      'Responsive floating navigation pill inspired by Braun and Dieter Rams industrial aesthetics',
    ],
    architecture: {
      frontend: 'React 19 with TypeScript, customized SVG geometry, and CSS scroll-driven kinematics',
      backend: 'Client-side astronomical ephemeris formulas & Web Audio OscillatorNode synthesis',
      connectivity: 'Self-contained zero-latency offline engine with instant local calculation',
    },
    challengesAndLearnings: [
      'Derived astronomical equations for solar declination and hour angles to calculate daylight duration without external API calls.',
      'Constructed a zero-drift Web Audio escapement click with bandpass filters and exponential decay envelopes.',
      'Balanced typographic hierarchy and negative space in adherence to International Typographic Style (Swiss Style).',
    ],
    mockUiType: 'chronos',
    githubUrl: 'https://github.com/gaurav-jangid-byte/portfolio',
    liveUrl: '#chronos-clock',
  },
  {
    id: 'gym',
    title: 'AuraGym Club Manager',
    subtitle: 'Dual-Role Mobile Gym & Member Management System',
    category: 'android',
    status: 'Completed',
    summary:
      'A dual-role (Owner & Member) fitness club management app built with Flutter and Firebase, featuring offline persistence, automated WhatsApp dues reminders, and role-based security.',
    description:
      'Engineered to solve administrative friction for fitness club owners and provide members with a transparent digital pass. Gym owners monitor real-time dues, generate unique 6-character Gym Codes, and dispatch automated WhatsApp fee reminders in one tap. Members access digital check-ins, remaining days counters, and announcements.',
    techStack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Provider', 'WhatsApp URL Scheme', 'Material Design 3'],
    features: [
      'Dual Role Architecture: Separate owner operations hub and member view inside one unified app',
      'One-Tap WhatsApp Dues Reminder pre-populating personalized member dues messages',
      'Firestore Offline-First Persistence allowing full offline operation and automatic cloud synchronization',
      'Daily Revenue & Metric Highlight Cards with color-coded membership status indicators (Active, Expired, Unpaid)',
      'PIN-authenticated member login with phone numbers without requiring SMS OTP overhead',
      'CSV membership export and system-wide gym invite link generation with native share sheet',
    ],
    architecture: {
      frontend: 'Flutter with Provider state management, Space Grotesk typography, and floating pill navigation',
      backend: 'Firebase Auth & Cloud Firestore with strict role-based collection security rules',
      database: 'Firestore multi-tenant schema with gyms, members, payments, and announcements collections',
      connectivity: 'Cloud Firestore real-time listeners with local cache persistence',
    },
    challengesAndLearnings: [
      'Implemented custom role-based routing and Firestore security rules to strictly isolate member data access.',
      'Configured offline cache sync to guarantee zero data loss during unstable gym Wi-Fi/cellular conditions.',
      'Refined the UI around high-contrast typography and a prominent black highlight card pattern.',
    ],
    mockUiType: 'gym',
    githubUrl: 'https://github.com/gaurav-jangid-byte/gym-management-app',
  },
];

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    description: 'Foundational languages used to build logic, algorithms, and application architectures.',
    skills: [
      {
        name: 'Python',
        iconName: 'FileCode2',
        category: 'programming',
        tag: 'Core',
        usedIn: 'AI-Powered Job Agent, Backend Scripts, Automation',
        description: 'Scripting, backend API development with FastAPI, data manipulation, and AI tool chaining.',
      },
      {
        name: 'JavaScript / TypeScript',
        iconName: 'Braces',
        category: 'programming',
        tag: 'Core',
        usedIn: 'FleetMgr Frontend, Web Portfolio, Modern UI',
        description: 'Modern ES6+ syntax, asynchronous programming, DOM manipulation, and typed component development.',
      },
      {
        name: 'Kotlin',
        iconName: 'Smartphone',
        category: 'programming',
        tag: 'Core',
        usedIn: 'AirMouse, Copivo, GX1',
        description: 'Modern Android development, Coroutines, StateFlow, and idiomatic concise architecture.',
      },
      {
        name: 'HTML5 & CSS3',
        iconName: 'Layout',
        category: 'programming',
        tag: 'Core',
        usedIn: 'FleetMgr, Responsive Web Applications',
        description: 'Semantic markup, accessible structures, Flexbox, Grid, custom styling, and responsive design.',
      },
      {
        name: 'SQL',
        iconName: 'Database',
        category: 'programming',
        tag: 'Applied',
        usedIn: 'FleetMgr, Relational Database Modeling',
        description: 'Relational queries, schema design, table joins, indexing, and transactional operations.',
      },
      {
        name: 'PHP',
        iconName: 'Server',
        category: 'programming',
        tag: 'Applied',
        usedIn: 'FleetMgr, Backend REST Endpoints',
        description: 'Backend script execution, database connections with PDO, session management, and JSON APIs.',
      },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    description: 'Native Android ecosystem tools for creating modern, responsive mobile applications.',
    skills: [
      {
        name: 'Android SDK',
        iconName: 'Smartphone',
        category: 'mobile',
        tag: 'Core',
        usedIn: 'AirMouse, Copivo, GX1',
        description: 'Core Android lifecycle, permissions, background services, Bluetooth HID, and device sensors.',
      },
      {
        name: 'Jetpack Compose',
        iconName: 'Layers',
        category: 'mobile',
        tag: 'Core',
        usedIn: 'AirMouse, Copivo, GX1',
        description: 'Modern declarative UI development, reusable composables, animations, and state hoisting.',
      },
      {
        name: 'Material Design 3',
        iconName: 'Palette',
        category: 'mobile',
        tag: 'Applied',
        usedIn: 'Copivo, GX1',
        description: 'Consistent design tokens, dynamic color palettes, elevation, and mobile UX guidelines.',
      },
      {
        name: 'Android Studio',
        iconName: 'Laptop',
        category: 'mobile',
        tag: 'Core',
        usedIn: 'All Android Projects',
        description: 'Gradle configuration, Logcat debugging, Layout Inspector, and emulator profiling.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Data Integration',
    description: 'Architecting database schemas, API contracts, and server-side logic.',
    skills: [
      {
        name: 'RESTful APIs',
        iconName: 'Network',
        category: 'backend',
        tag: 'Core',
        usedIn: 'FleetMgr, AI-Job Agent, Copivo',
        description: 'Designing and consuming HTTP REST endpoints with clean JSON payloads and status codes.',
      },
      {
        name: 'MySQL & SQLite',
        iconName: 'Database',
        category: 'backend',
        tag: 'Core',
        usedIn: 'FleetMgr, Job Agent',
        description: 'Database schema modeling, foreign keys, normalized relationships, and local data persistence.',
      },
      {
        name: 'FastAPI / Python Backend',
        iconName: 'Cpu',
        category: 'backend',
        tag: 'Applied',
        usedIn: 'AI-Powered Job Agent',
        description: 'Lightweight asynchronous Python web APIs, Pydantic schemas, and external service orchestration.',
      },
      {
        name: 'Database Fundamentals',
        iconName: 'HardDrive',
        category: 'backend',
        tag: 'Core',
        usedIn: 'Coursework & Projects',
        description: 'ACID properties, entity-relationship diagrams, query optimization, and data integrity.',
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    description: 'Practical adoption of modern generative AI APIs and developer workflows.',
    skills: [
      {
        name: 'Generative AI Tools & LLMs',
        iconName: 'Bot',
        category: 'ai',
        tag: 'Applied',
        usedIn: 'AI-Powered Job Agent',
        description: 'Integrating LLM APIs, structured prompt generation, context handling, and content evaluation.',
      },
      {
        name: 'AI-Assisted Development',
        iconName: 'Sparkles',
        category: 'ai',
        tag: 'Core',
        usedIn: 'Everyday Engineering & Research',
        description: 'Using AI tools for rapid code scaffolding, debugging edge cases, and architectural sanity checks.',
      },
      {
        name: 'Workflow Automation',
        iconName: 'Zap',
        category: 'ai',
        tag: 'Applied',
        usedIn: 'Productivity & Scripts',
        description: 'Automating repetitive data conversions, file organizing, and developer tasks via scripts.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools & Practices',
    description: 'Version control, environments, and modern developer tooling.',
    skills: [
      {
        name: 'Git & GitHub',
        iconName: 'GitBranch',
        category: 'tools',
        tag: 'Core',
        usedIn: 'All Project Repositories',
        description: 'Branch management, commits, pull requests, version control, and collaborative repository setup.',
      },
      {
        name: 'VS Code & Editors',
        iconName: 'Terminal',
        category: 'tools',
        tag: 'Core',
        usedIn: 'Full-stack & Python development',
        description: 'Configuring extensions, debugging setups, formatters, and workspace productivity tools.',
      },
      {
        name: 'Postman & API Testing',
        iconName: 'Send',
        category: 'tools',
        tag: 'Applied',
        usedIn: 'FleetMgr & Backend Testing',
        description: 'Testing API endpoints, payload validation, environment variables, and authentication headers.',
      },
    ],
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: 1,
    title: 'Deconstruct the Problem',
    shortDesc: 'Understand the user pain point and operational context before writing a single line of code.',
    fullDesc:
      'Every project begins by clearly identifying what problem needs solving. Whether it is tracking commercial vehicle trips in FleetMgr or eliminating wire clutter with AirMouse, I map out user requirements, operational constraints, and technical feasibility.',
    deliverables: ['Problem statement & use cases', 'Feature scope & constraints', 'Target audience breakdown'],
    icon: 'Search',
  },
  {
    step: 2,
    title: 'Plan UX & System Architecture',
    shortDesc: 'Design user flows, UI layouts, and data schemas before implementation.',
    fullDesc:
      'I structure the interaction flow and choose the right tools for the job. For Android apps, this means defining Jetpack Compose screens and ViewModels. For web platforms, this means designing relational database tables and REST API payloads.',
    deliverables: ['Screen wireframes & user flows', 'Database ER diagrams', 'API contract definitions'],
    icon: 'Layers',
  },
  {
    step: 3,
    title: 'Build the Application',
    shortDesc: 'Write modular, clean code using modern languages like Kotlin, Python, and TypeScript.',
    fullDesc:
      'I build the application systematically — focusing first on core functionality before adding secondary features. Reusable components, declarative state management, and separation of concerns ensure the code stays readable and maintainable.',
    deliverables: ['Component hierarchy & screens', 'State management implementation', 'Core business logic'],
    icon: 'Code2',
  },
  {
    step: 4,
    title: 'Integrate Data & External Systems',
    shortDesc: 'Connect client interfaces with backend databases, hardware sensors, and AI endpoints.',
    fullDesc:
      'This is where the application becomes alive: linking mobile interfaces with Bluetooth HID streams, connecting web dashboards with MySQL databases via PHP APIs, or streaming responses from generative AI endpoints.',
    deliverables: ['Database queries & endpoints', 'Hardware / Sensor connectivity', 'Error handling & retry logic'],
    icon: 'Cpu',
  },
  {
    step: 5,
    title: 'Test, Refine & Iterate',
    shortDesc: 'Profile performance, test edge cases on real hardware, and polish microinteractions.',
    fullDesc:
      'A digital product is only as good as its reliability. I run tests across physical Android devices, test network disconnection edge cases, verify responsive layouts across desktop and mobile screens, and polish visual feedback.',
    deliverables: ['Multi-device testing', 'Edge-case handling', 'Visual polish & feedback states'],
    icon: 'CheckCircle2',
  },
];
