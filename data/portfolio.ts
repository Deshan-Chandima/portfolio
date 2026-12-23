/**
 * CENTRALIZED PORTFOLIO CONTENT
 * Extracted directly from `d:\Coding\Portfolio\portfolio` (Deshan Chandima's
 * Terminal Portfolio frontend). No files in `portfolio` were modified.
 */

export interface Profile {
  brandLabel: string;
  handle: string;
  monogram: string;
  name: string;
  editionLabel: string;
  location: string;
  primaryRole: string;
  rotatingRoles: string[];
  headlineTagline: string;
  bio: string;
  startupNoteLead: string;
  startupName: string;
  startupUrl: string;
  startupNoteTail: string;
  aboutHeadingLead: string;
  aboutHeadingItalic: string;
  aboutBody: string[];
  availability: string;
  email: string;
  responseHint: string;
  resumeUrl: string;
  photoUrl: string;
  avatarUrl: string;
  badgeQuote: string;
  socials: { label: string; href: string }[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  status: string;
  role: string;
  summary: string;
  description: string;
  tech: string[];
  techKeys: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  challenge: string;
  solution: string;
  highlights: string[];
  gallery: {
    caption: string;
    subtitle: string;
    mode: "cover" | "detail-zoom" | "architecture";
  }[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  companyUrl?: string;
  role: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
  bullets: string[];
  focus: string[];
  linkedProjectIds: string[];
}

export type SkillCategoryKey =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Tools"
  | "Deployment"
  | "Data & Analytics";

export interface TechItem {
  key: string;
  name: string;
  shortLabel: string;
  category: SkillCategoryKey;
  command: string;
  subtitle: string;
  description: string;
  projectIds: string[];
}

export interface ExpertiseItem {
  index: string;
  title: string;
  italicWord: string;
  summary: string;
  tags: string[];
  deliverables: string[];
  featuredProjectId: string;
}

export interface CredentialItem {
  id: string;
  index: string;
  type: "Education" | "Certification";
  issuer: string;
  title: string;
  period: string;
  description: string;
  tags: string[];
}

export interface HighlightStat {
  value: number;
  suffix: string;
  pad?: number;
  label: string;
  detail: string;
}

export const PROFILE: Profile = {
  brandLabel: "Deshan",
  handle: "Sh4aN",
  monogram: "DC",
  name: "Deshan Chandima",
  editionLabel: "PORTFOLIO '26 • @DESHANCHANDIMA",
  location: "Colombo, Sri Lanka",
  primaryRole: "Fullstack Web Developer",
  rotatingRoles: [
    "Fullstack Developer",
    "Co-Founder @ Syntechcraft",
    "Data Engineering Learner",
    "Software Engineer",
  ],
  headlineTagline: "Building complete web apps & data pipelines.",
  bio: "Fullstack Web Developer specializing in React, Node.js, Express, and MySQL — building reliable client products at Syntechcraft while exploring Data Analysis & Data Engineering.",
  startupNoteLead:
    "A mix of personal projects and enterprise solutions built and delivered with my team at our startup,",
  startupName: "SynTechCraft",
  startupUrl: "https://www.syntechcraft.com/",
  startupNoteTail:
    "I have hands-on experience across the full development lifecycle of these applications.",
  aboutHeadingLead: "Crafting systems with",
  aboutHeadingItalic: "clarity & motion",
  aboutBody: [
    "I'm a Fullstack Web Developer with a strong growing interest in working with data. I build complete web apps using React, Node.js, and Express, paired with MySQL to store and manage backend data securely, and Tailwind CSS for responsive interfaces on any screen.",
    "Right now I'm focusing heavily on Data Analysis and Data Engineering — understanding data, pulling useful insights, and building smooth data pipelines. I also handle deployments end-to-end with cPanel, Vercel, Render, and Git/GitHub while completing my BSc in Software Engineering.",
  ],
  availability: "Ready for new challenges & collaborations",
  email: "deshan.c163@gmail.com",
  responseHint: "Replies via your default email app (mailto).",
  resumeUrl:
    "https://drive.google.com/file/d/1vvLiZVUHd36t55T4ZQ9-eK2U-KDIYMnx/view?usp=sharing",
  photoUrl: "/images/deshan.jpeg",
  avatarUrl: "/images/avatar.png",
  badgeQuote: '"It works on my machine..." 🤷‍♂️',
  socials: [
    { label: "GitHub", href: "https://github.com/Deshan-Chandima" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/deshan-chandima",
    },
    { label: "Discord", href: "https://discord.com/users/d_sh4an" },
    { label: "Email", href: "mailto:deshan.c163@gmail.com" },
  ],
};

export const PRELOADER_WORDS = ["Build", "Ship", "Analyze", "Scale"];

export const HIGHLIGHTS: HighlightStat[] = [
  {
    value: 8,
    suffix: "",
    pad: 2,
    label: "Featured Projects",
    detail: "ERP, 3D commerce, EdTech, monitoring & bots",
  },
  {
    value: 25,
    suffix: "+",
    label: "Core Technologies",
    detail: "Across 7 stacks from UI to Data & Analytics",
  },
  {
    value: 2,
    suffix: "",
    pad: 2,
    label: "Industry Roles",
    detail: "Syntechcraft & Dept. of Examinations SL",
  },
  {
    value: 3,
    suffix: "",
    pad: 2,
    label: "Degrees & Certs",
    detail: "SLIIT City University & Simplilearn SkillUP",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "zandra-erp",
    index: "01",
    title: "Zandra Travellers ERP System",
    category: "ERP & Management",
    status: "Active",
    role: "Fullstack Web Application · SynTechCraft",
    summary:
      "Complete web-based Travel ERP managing flight bookings, tickets, invoices, customers, and income/expense tracking.",
    description:
      "A complete web-based Travel ERP Management System with frontend and backend integration, powered by a MySQL database. The system manages flight bookings, ticket and invoice generation, customer handling, and company income & expense tracking through a modern and responsive admin dashboard.",
    tech: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
    techKeys: ["react", "nodejs", "express", "mysql", "tailwind"],
    image: "/images/zandra.png",
    liveUrl: "https://www.syntechcraft.com/projects",
    githubUrl: "https://github.com/Deshan-Chandima",
    challenge:
      "Travel agencies needed a centralized system to manage bookings, tickets, invoices, customer records, and financial tracking without scattered spreadsheets.",
    solution:
      "Built an integrated React, Node.js, Express, and MySQL ERP dashboard that unifies flight booking workflows, automated billing/invoicing, and real-time income & expense tracking.",
    highlights: [
      "Flight bookings, ticket & invoice generation",
      "Customer handling & relational MySQL backend",
      "Responsive admin dashboard for income & expense tracking",
    ],
    gallery: [
      {
        caption: "01 · Admin Dashboard",
        subtitle: "Travel ERP operations overview",
        mode: "cover",
      },
      {
        caption: "02 · Interface Detail",
        subtitle: "Booking & financial workflow panels",
        mode: "detail-zoom",
      },
      {
        caption: "03 · System Blueprint",
        subtitle: "React → Express API → MySQL pipeline",
        mode: "architecture",
      },
    ],
  },
  {
    id: "star-lights",
    index: "02",
    title: "Star Lights (PVT) LTD",
    category: "3D E-Commerce",
    status: "Live",
    role: "Fullstack & 3D Commerce · SynTechCraft",
    summary:
      "Bespoke luxury furniture e-commerce featuring real-time 3D customization, dynamic cart, and admin management.",
    description:
      "Star Lights (PVT) LTD is a bespoke luxury furniture e-commerce platform featuring real-time 3D customization with seamless frontend and backend connectivity to provide an immersive and reliable shopping experience. It comes equipped with a comprehensive admin dashboard for the efficient management of products, custom finishes, sizes, and customer orders.",
    tech: ["React", "Three.js", "Node.js", "Express", "MySQL", "Tailwind CSS"],
    techKeys: ["react", "nodejs", "express", "mysql", "tailwind"],
    image: "/images/starlight.png",
    liveUrl: "https://starlightsfurniture.com/",
    githubUrl: "#",
    challenge:
      "Luxury furniture buyers needed to visualize custom finishes and sizes interactively before placing bespoke orders online.",
    solution:
      "Delivered a Three.js real-time 3D customizer integrated with a React storefront, dynamic cart & checkout flow, and a full admin panel for finishes, sizes, and orders.",
    highlights: [
      "Interactive real-time 3D furniture customization",
      "Dynamic cart management & streamlined checkout",
      "Admin dashboard for products, finishes, sizes & orders",
    ],
    gallery: [
      {
        caption: "01 · Storefront Preview",
        subtitle: "Bespoke luxury furniture experience",
        mode: "cover",
      },
      {
        caption: "02 · Customization Focus",
        subtitle: "Real-time 3D finishes & visual polish",
        mode: "detail-zoom",
      },
      {
        caption: "03 · System Blueprint",
        subtitle: "Three.js + React → Node/Express → MySQL",
        mode: "architecture",
      },
    ],
  },
  {
    id: "isp-eye",
    index: "03",
    title: "ISP Eye: Network Monitoring",
    category: "Data & Monitoring",
    status: "Open Source",
    role: "Data Pipeline & Fullstack · Personal",
    summary:
      "End-to-end network monitoring and data engineering pipeline tracking outages and real-time bandwidth usage.",
    description:
      "A comprehensive, end-to-end network monitoring and data engineering pipeline. It automatically runs in the background to log historical performance, detect network outages, and track real-time process-level bandwidth usage. Features a FastAPI backend, MySQL data storage, and a premium React dashboard for data visualization.",
    tech: ["Python", "FastAPI", "React", "MySQL", "SQLAlchemy"],
    techKeys: ["python", "react", "mysql", "sql", "dashboard"],
    image: "/images/isp-eye.png",
    liveUrl: "#",
    githubUrl: "https://github.com/Deshan-Chandima/ISP_EYE.git",
    challenge:
      "Diagnosing intermittent ISP outages and process-level bandwidth spikes required continuous background telemetry and structured historical storage.",
    solution:
      "Engineered a Python background collector feeding FastAPI and SQLAlchemy into MySQL, surfaced through a React visualization dashboard for real-time and historical monitoring.",
    highlights: [
      "Automated background logging & outage detection",
      "Real-time process-level bandwidth tracking",
      "FastAPI + SQLAlchemy + MySQL data pipeline",
    ],
    gallery: [
      {
        caption: "01 · Telemetry Dashboard",
        subtitle: "Real-time network analytics UI",
        mode: "cover",
      },
      {
        caption: "02 · Analytics Detail",
        subtitle: "Bandwidth & outage visualization",
        mode: "detail-zoom",
      },
      {
        caption: "03 · Data Pipeline",
        subtitle: "Python Collector → FastAPI/MySQL → React",
        mode: "architecture",
      },
    ],
  },
  {
    id: "paper-cloud",
    index: "04",
    title: "Paper Cloud.LK",
    category: "EdTech Platform",
    status: "Live",
    role: "Fullstack Web Platform",
    summary:
      "Interactive educational platform giving students easy access to past papers, study materials, blogs, and classes.",
    description:
      "Paper Cloud.LK is a modern, interactive educational platform built to provide students with easy access to past papers, study materials, educational blogs, and information about classes. The platform is designed with a highly engaging and dynamic user interface to enhance the learning experience.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    techKeys: ["react", "nodejs", "express", "mongodb", "tailwind"],
    image: "/images/paper-cloud.png",
    liveUrl: "https://papercloud.lk",
    githubUrl: "https://github.com/Deshan-Chandima/Paper-Cloud.LK_frontend.git",
    challenge:
      "Students struggled to find well-organized past papers, study notes, and class listings in one fast, mobile-friendly platform.",
    solution:
      "Created a MERN-stack learning hub with dynamic browsing for past papers, study resources, educational blogs, and class discovery.",
    highlights: [
      "Past papers & organized study materials library",
      "Educational blogs & class information directory",
      "Responsive, engaging student-focused interface",
    ],
    gallery: [
      {
        caption: "01 · Platform Overview",
        subtitle: "Interactive EdTech experience",
        mode: "cover",
      },
      {
        caption: "02 · UI Detail",
        subtitle: "Resource navigation & dynamic layout",
        mode: "detail-zoom",
      },
      {
        caption: "03 · MERN Blueprint",
        subtitle: "React → Node/Express → MongoDB",
        mode: "architecture",
      },
    ],
  },
  {
    id: "samee-and-sandu",
    index: "05",
    title: "Samee And Sandu",
    category: "E-Commerce",
    status: "Live",
    role: "Fullstack E-Commerce",
    summary:
      "Modern Korean beauty products e-commerce store with integrated admin panel and customer order tracking.",
    description:
      "Samee And Sandu is a modern e-commerce platform for Korean beauty products with a fully integrated frontend and backend system. It includes an admin panel for managing products, orders, and customers, and a smooth customer dashboard for easy shopping and order tracking.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    techKeys: ["react", "nodejs", "mongodb", "express", "tailwind"],
    image: "/images/samee-and-sandu.png",
    liveUrl: "https://sameeandsandu.com",
    githubUrl: "https://github.com/Sandaru03/Korean-Ecommerce-Frontend.git",
    challenge:
      "Launching a dedicated Korean beauty storefront required seamless catalog browsing, order tracking, and non-technical admin management.",
    solution:
      "Built a full MERN e-commerce solution featuring a clean customer dashboard with order tracking and a comprehensive admin panel for products, orders, and customers.",
    highlights: [
      "Full product, order & customer admin panel",
      "Smooth customer shopping & order tracking dashboard",
      "Integrated MongoDB + Express REST backend",
    ],
    gallery: [
      {
        caption: "01 · Storefront Overview",
        subtitle: "Korean beauty e-commerce UI",
        mode: "cover",
      },
      {
        caption: "02 · Product Focus",
        subtitle: "Responsive catalog & cart flow",
        mode: "detail-zoom",
      },
      {
        caption: "03 · System Blueprint",
        subtitle: "React Store → Express API → MongoDB",
        mode: "architecture",
      },
    ],
  },
  {
    id: "mazeline-events",
    index: "06",
    title: "Mazeline Events",
    category: "ERP & Management",
    status: "Live",
    role: "Fullstack Rental System · SynTechCraft",
    summary:
      "Complete rental management system with real-time equipment, active rental, revenue, and expense dashboards.",
    description:
      "A complete web-based rental management system with frontend and backend integration, powered by a MySQL database. The Admin Dashboard provides a real-time overview of equipment, active rentals, customers, and revenue, helping manage inventory, orders, expenses, and users efficiently.",
    tech: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
    techKeys: ["react", "nodejs", "express", "mysql", "tailwind"],
    image: "/images/mazeline.jpeg",
    liveUrl: "https://mazelineevents.com",
    githubUrl: "https://github.com/Deshan-Chandima/Rental_management_frontend.git",
    challenge:
      "Event rental teams needed live visibility into equipment inventory, active bookings, expenses, and customer orders.",
    solution:
      "Shipped a full-stack React + Node/Express + MySQL platform with a real-time admin overview spanning inventory, active rentals, customers, and revenue.",
    highlights: [
      "Real-time inventory & active rental overview",
      "Customer, order, expense & user management",
      "MySQL relational backend with Express APIs",
    ],
    gallery: [
      {
        caption: "01 · Rental Platform",
        subtitle: "Inventory & booking management",
        mode: "cover",
      },
      {
        caption: "02 · Dashboard Detail",
        subtitle: "Live equipment & revenue tracking",
        mode: "detail-zoom",
      },
      {
        caption: "03 · System Blueprint",
        subtitle: "React Admin → Express → MySQL",
        mode: "architecture",
      },
    ],
  },
  {
    id: "ceylonepic-travels",
    index: "07",
    title: "CeylonEpic Travels",
    category: "Travel Platform",
    status: "Live",
    role: "Fullstack Travel Platform · SynTechCraft",
    summary:
      "Comprehensive Sri Lanka travel booking platform with custom packages, itineraries, taxi service, and admin panel.",
    description:
      "CeylonEpic Travels is a comprehensive travel booking platform with full frontend and backend integration, ensuring smooth and reliable performance. It includes a fully functional admin panel to efficiently manage bookings, users and customized travel packages, alongside destinations, competitive pricing, personalized itineraries, and a taxi service.",
    tech: ["React", "Node.js", "Express", "Tailwind CSS"],
    techKeys: ["react", "nodejs", "express", "tailwind"],
    image: "/images/ceylonepic.png",
    liveUrl: "https://ceylonepic.com/",
    githubUrl: "#",
    challenge:
      "Showcasing Sri Lankan travel destinations with personalized itineraries, taxi booking, and full package administration in one reliable experience.",
    solution:
      "Engineered a complete frontend + backend travel platform with custom package management, user bookings, itineraries, and an integrated admin dashboard.",
    highlights: [
      "Customized Sri Lanka travel packages & itineraries",
      "Integrated taxi service & booking flows",
      "Full admin panel for bookings & package management",
    ],
    gallery: [
      {
        caption: "01 · Travel Showcase",
        subtitle: "Destinations & booking experience",
        mode: "cover",
      },
      {
        caption: "02 · Visual Detail",
        subtitle: "Personalized packages & UI polish",
        mode: "detail-zoom",
      },
      {
        caption: "03 · System Blueprint",
        subtitle: "React Frontend → Node.js & Express API",
        mode: "architecture",
      },
    ],
  },
  {
    id: "amy-bot",
    index: "08",
    title: "Amy Bot (In Development)",
    category: "Bot & Automation",
    status: "Building",
    role: "Async Python Developer · Personal",
    summary:
      "Multipurpose Discord bot with modular Cog architecture for server moderation, WebSocket events, and games.",
    description:
      "A multipurpose Discord bot designed for server management, moderation, and community entertainment. Built with a modular Cog architecture, it handles real-time WebSocket events and REST API interactions asynchronously. Features include dynamic help menus, moderation tools, interactive games, and robust error logging.",
    tech: ["Python 3", "discord.py", "asyncio"],
    techKeys: ["python"],
    image: "/images/amy-bot.png",
    liveUrl: "#",
    githubUrl: "#",
    challenge:
      "Managing growing Discord communities smoothly with maintainable commands, real-time responsiveness, and reliable error handling.",
    solution:
      "Structured an asynchronous discord.py bot using modular Cogs to separate moderation, dynamic help menus, interactive games, and centralized error logging.",
    highlights: [
      "Modular Cog architecture for scalable commands",
      "Async WebSocket & REST API event handling",
      "Moderation tools, dynamic help & interactive games",
    ],
    gallery: [
      {
        caption: "01 · Bot Overview",
        subtitle: "Multipurpose Discord automation",
        mode: "cover",
      },
      {
        caption: "02 · Emblem Focus",
        subtitle: "Community moderation & games",
        mode: "detail-zoom",
      },
      {
        caption: "03 · Async Architecture",
        subtitle: "Python 3 → discord.py Cogs → asyncio",
        mode: "architecture",
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "syntechcraft",
    index: "01",
    company: "Syntechcraft",
    companyUrl: "https://www.syntechcraft.com",
    role: "Co-Founder & Fullstack Developer",
    employmentType: "Full-time",
    period: "Mar 2026 — Present",
    duration: "5 mos",
    location: "Colombo, Sri Lanka · Remote",
    bullets: [
      "Web Applications: Building complete, reliable web apps for clients from start to finish.",
      "Database Design: Setting up and managing secure databases to store and track backend data smoothly.",
      "Team Deployment: Working closely with my team to put projects online and keep our servers running well.",
    ],
    focus: ["React", "Node.js", "MySQL", "cPanel", "Vercel", "Render"],
    linkedProjectIds: [
      "zandra-erp",
      "star-lights",
      "mazeline-events",
      "ceylonepic-travels",
    ],
  },
  {
    id: "dept-of-exams",
    index: "02",
    company: "Department of Examination Sri Lanka",
    role: "Software Engineer Intern",
    employmentType: "Internship",
    period: "Oct 2025 — Apr 2026",
    duration: "7 mos",
    location: "Colombo, Sri Lanka · On-site",
    bullets: [
      "Development & Data: Helped build web apps and manage databases. Wrote fast queries to load data and make useful reports.",
      "Fixing Errors: Found and fixed system errors and data issues during very busy times to keep everything running smoothly.",
      "Teamwork: Worked with senior staff and users to find out what they needed, create data reports, and help deliver good IT solutions.",
    ],
    focus: ["Web Apps", "SQL & Queries", "Reporting", "Bug Fixing"],
    linkedProjectIds: [],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "sliit-se",
    index: "01",
    type: "Education",
    issuer: "SLIIT City University",
    title: "BSc in Software Engineering",
    period: "2023 — Present",
    description:
      "Focusing on the big picture of technology — learning how to plan, manage, and engineer real-world software solutions alongside full-stack development and data systems.",
    tags: ["Software Engineering", "Fullstack", "Databases", "Data Systems"],
  },
  {
    id: "simplilearn-ds",
    index: "02",
    type: "Certification",
    issuer: "Simplilearn SkillUP",
    title: "Introduction to Data Science",
    period: "July 2026",
    description:
      "Completed foundational coursework in Data Science to build practical understanding of working with structured datasets and insight extraction.",
    tags: ["Data Science", "Python", "Foundations"],
  },
  {
    id: "simplilearn-da",
    index: "03",
    type: "Certification",
    issuer: "Simplilearn SkillUP",
    title: "Introduction to Data Analytics",
    period: "July 2026",
    description:
      "Completed coursework focused on growing analytical skills for understanding, modeling, and interpreting data effectively.",
    tags: ["Data Analytics", "Reporting", "Dashboards"],
  },
];

export const SKILL_CATEGORIES: SkillCategoryKey[] = [
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "Tools",
  "Deployment",
  "Data & Analytics",
];

export const TECH_STACK: TechItem[] = [
  {
    key: "javascript",
    name: "JavaScript",
    shortLabel: "JS",
    category: "Languages",
    command: "ls -la /skills/languages/",
    subtitle: "Core Web Language",
    description:
      "Primary language powering interactive React frontends and Node.js / Express backends.",
    projectIds: [
      "zandra-erp",
      "star-lights",
      "paper-cloud",
      "samee-and-sandu",
      "mazeline-events",
      "ceylonepic-travels",
    ],
  },
  {
    key: "python",
    name: "Python",
    shortLabel: "Py",
    category: "Languages",
    command: "ls -la /skills/languages/",
    subtitle: "Pipelines, APIs & Automation",
    description:
      "Used for FastAPI monitoring pipelines, data engineering workflows, and async Discord bots.",
    projectIds: ["isp-eye", "amy-bot"],
  },
  {
    key: "java",
    name: "Java",
    shortLabel: "Jv",
    category: "Languages",
    command: "ls -la /skills/languages/",
    subtitle: "Object-Oriented Programming",
    description:
      "Academic and foundational software engineering language for structured backend design.",
    projectIds: [],
  },
  {
    key: "php",
    name: "PHP",
    shortLabel: "PHP",
    category: "Languages",
    command: "ls -la /skills/languages/",
    subtitle: "Server-Side Web",
    description:
      "Server-side web scripting and cPanel-hosted application maintenance.",
    projectIds: [],
  },
  {
    key: "sql",
    name: "SQL",
    shortLabel: "SQL",
    category: "Languages",
    command: "ls -la /skills/languages/",
    subtitle: "Fast Queries & Reporting",
    description:
      "Writing fast analytical queries, database schemas, and operational reports.",
    projectIds: ["zandra-erp", "star-lights", "isp-eye", "mazeline-events"],
  },
  {
    key: "html-css",
    name: "HTML5 / CSS3",
    shortLabel: "CSS",
    category: "Languages",
    command: "ls -la /skills/languages/",
    subtitle: "Semantic UI & Styling",
    description:
      "Accessible markup, responsive layouts, and polished screen-agnostic interfaces.",
    projectIds: [
      "zandra-erp",
      "star-lights",
      "paper-cloud",
      "ceylonepic-travels",
    ],
  },
  {
    key: "react",
    name: "React",
    shortLabel: "Re",
    category: "Frontend",
    command: "cat /skills/frontend/stack.txt",
    subtitle: "Component-Driven UI",
    description:
      "Core frontend library across ERP dashboards, 3D commerce stores, EdTech hubs, and monitoring UIs.",
    projectIds: [
      "zandra-erp",
      "star-lights",
      "isp-eye",
      "paper-cloud",
      "samee-and-sandu",
      "mazeline-events",
      "ceylonepic-travels",
    ],
  },
  {
    key: "nextjs",
    name: "Next.js",
    shortLabel: "Nx",
    category: "Frontend",
    command: "cat /skills/frontend/stack.txt",
    subtitle: "Full-Stack React Framework",
    description:
      "Used for modern SEO-friendly web apps, portfolios, and high-performance React builds.",
    projectIds: [],
  },
  {
    key: "tailwind",
    name: "Tailwind CSS",
    shortLabel: "TW",
    category: "Frontend",
    command: "cat /skills/frontend/stack.txt",
    subtitle: "Utility-First Styling",
    description:
      "Rapidly crafting clean, responsive interfaces tailored to desktop and mobile screens.",
    projectIds: [
      "zandra-erp",
      "star-lights",
      "paper-cloud",
      "samee-and-sandu",
      "mazeline-events",
      "ceylonepic-travels",
    ],
  },
  {
    key: "chartjs",
    name: "Chart.js",
    shortLabel: "Ch",
    category: "Frontend",
    command: "cat /skills/frontend/stack.txt",
    subtitle: "Data Visualization",
    description:
      "Building readable charts and dashboard summaries for business and telemetry data.",
    projectIds: ["isp-eye", "zandra-erp"],
  },
  {
    key: "nodejs",
    name: "Node.js",
    shortLabel: "Nd",
    category: "Backend",
    command: "ps aux | grep backend",
    subtitle: "JavaScript Runtime",
    description:
      "Primary backend runtime driving client ERPs, e-commerce platforms, and booking engines.",
    projectIds: [
      "zandra-erp",
      "star-lights",
      "paper-cloud",
      "samee-and-sandu",
      "mazeline-events",
      "ceylonepic-travels",
    ],
  },
  {
    key: "express",
    name: "Express.js",
    shortLabel: "Ex",
    category: "Backend",
    command: "ps aux | grep backend",
    subtitle: "REST API Framework",
    description:
      "Clean routing, authentication, and database integration across production web systems.",
    projectIds: [
      "zandra-erp",
      "star-lights",
      "paper-cloud",
      "samee-and-sandu",
      "mazeline-events",
      "ceylonepic-travels",
    ],
  },
  {
    key: "rest-apis",
    name: "REST APIs",
    shortLabel: "API",
    category: "Backend",
    command: "ps aux | grep backend",
    subtitle: "Service Integration",
    description:
      "Designing predictable endpoints connecting React frontends, admin panels, and databases.",
    projectIds: [
      "zandra-erp",
      "isp-eye",
      "samee-and-sandu",
      "ceylonepic-travels",
    ],
  },
  {
    key: "mysql",
    name: "MySQL",
    shortLabel: "My",
    category: "Databases",
    command: "show databases;",
    subtitle: "Primary Relational DB",
    description:
      "Go-to database for ERP systems, rental inventories, 3D commerce orders, and telemetry storage.",
    projectIds: ["zandra-erp", "star-lights", "isp-eye", "mazeline-events"],
  },
  {
    key: "postgresql",
    name: "PostgreSQL",
    shortLabel: "PG",
    category: "Databases",
    command: "show databases;",
    subtitle: "Advanced Relational DB",
    description:
      "Structured relational modeling for analytical and full-stack applications.",
    projectIds: [],
  },
  {
    key: "mongodb",
    name: "MongoDB",
    shortLabel: "Mg",
    category: "Databases",
    command: "show databases;",
    subtitle: "Document Database",
    description:
      "Powers MERN-stack platforms including Paper Cloud.LK and Samee And Sandu.",
    projectIds: ["paper-cloud", "samee-and-sandu"],
  },
  {
    key: "sqlite",
    name: "SQLite",
    shortLabel: "SQ",
    category: "Databases",
    command: "show databases;",
    subtitle: "Embedded SQL Engine",
    description:
      "Lightweight local persistence for rapid prototyping and desktop tooling.",
    projectIds: [],
  },
  {
    key: "firebase",
    name: "Firebase",
    shortLabel: "Fb",
    category: "Databases",
    command: "show databases;",
    subtitle: "Cloud BaaS",
    description:
      "Real-time cloud backend services and quick application deployment.",
    projectIds: [],
  },
  {
    key: "git",
    name: "Git / GitHub",
    shortLabel: "Git",
    category: "Tools",
    command: "which --all tools",
    subtitle: "Version Control",
    description:
      "Managing branches, collaboration workflows, and open-source project repositories.",
    projectIds: ["zandra-erp", "isp-eye", "paper-cloud", "mazeline-events"],
  },
  {
    key: "postman",
    name: "Postman",
    shortLabel: "Pm",
    category: "Tools",
    command: "which --all tools",
    subtitle: "API Testing",
    description:
      "Verifying REST endpoints, payloads, and backend workflows before frontend integration.",
    projectIds: ["zandra-erp", "samee-and-sandu", "ceylonepic-travels"],
  },
  {
    key: "cpanel",
    name: "cPanel",
    shortLabel: "cP",
    category: "Deployment",
    command: "kubectl get deployments -A",
    subtitle: "Server Hosting",
    description:
      "Managing live client hosting environments, domains, and production deployments.",
    projectIds: ["star-lights", "mazeline-events", "ceylonepic-travels"],
  },
  {
    key: "vercel",
    name: "Vercel",
    shortLabel: "Vc",
    category: "Deployment",
    command: "kubectl get deployments -A",
    subtitle: "Frontend Edge Hosting",
    description:
      "Zero-friction deployments for React and Next.js web applications.",
    projectIds: ["paper-cloud", "samee-and-sandu"],
  },
  {
    key: "render",
    name: "Render",
    shortLabel: "Rn",
    category: "Deployment",
    command: "kubectl get deployments -A",
    subtitle: "Cloud API Hosting",
    description:
      "Deploying Node.js, Express, and backend APIs reliably to production.",
    projectIds: ["paper-cloud", "samee-and-sandu"],
  },
  {
    key: "data-modeling",
    name: "Data Modeling",
    shortLabel: "DM",
    category: "Data & Analytics",
    command: "SELECT * FROM analytics_data;",
    subtitle: "Schema Architecture",
    description:
      "Structuring relational and analytical models for reliable storage and fast querying.",
    projectIds: ["zandra-erp", "isp-eye", "mazeline-events"],
  },
  {
    key: "data-warehousing",
    name: "Data Warehousing",
    shortLabel: "DW",
    category: "Data & Analytics",
    command: "SELECT * FROM analytics_data;",
    subtitle: "Analytical Storage",
    description:
      "Organizing historical datasets for reporting, trend discovery, and insight generation.",
    projectIds: ["isp-eye"],
  },
  {
    key: "databricks",
    name: "Databricks",
    shortLabel: "Db",
    category: "Data & Analytics",
    command: "SELECT * FROM analytics_data;",
    subtitle: "Lakehouse & Pipelines",
    description:
      "Exploring scalable data engineering notebooks, transformations, and analytics workflows.",
    projectIds: [],
  },
  {
    key: "dashboard",
    name: "Dashboard Creation",
    shortLabel: "BI",
    category: "Data & Analytics",
    command: "SELECT * FROM analytics_data;",
    subtitle: "Actionable Insights",
    description:
      "Turning raw operational & network data into clean, interactive visual dashboards.",
    projectIds: ["isp-eye", "zandra-erp", "mazeline-events"],
  },
];

export const EXPERTISE: ExpertiseItem[] = [
  {
    index: "01",
    title: "Fullstack Web",
    italicWord: "& ERP Systems",
    summary:
      "End-to-end client web applications and business ERP dashboards powered by React, Node.js, Express, MySQL, and responsive Tailwind CSS.",
    tags: ["React", "Node.js", "Express", "MySQL"],
    deliverables: [
      "Complete frontend + backend integration",
      "Admin dashboards, invoicing & reporting",
      "Relational MySQL & MongoDB database design",
      "Responsive UI crafted for any screen size",
    ],
    featuredProjectId: "zandra-erp",
  },
  {
    index: "02",
    title: "E-Commerce",
    italicWord: "& 3D Experiences",
    summary:
      "Modern online stores featuring product/order admin panels, order tracking dashboards, and interactive Three.js 3D customization.",
    tags: ["Three.js", "React", "MongoDB", "MySQL"],
    deliverables: [
      "Real-time 3D product customization tools",
      "Dynamic cart & streamlined checkout flows",
      "Customer order tracking dashboards",
      "Catalog, finish & inventory admin panels",
    ],
    featuredProjectId: "star-lights",
  },
  {
    index: "03",
    title: "Data Engineering",
    italicWord: "& Analytics",
    summary:
      "Designing automated monitoring pipelines, fast SQL queries, historical logging, and clear visual dashboards that turn raw data into insights.",
    tags: ["Python", "FastAPI", "SQL", "Databricks"],
    deliverables: [
      "Background telemetry & logging pipelines",
      "Fast SQL query tuning & operational reports",
      "Data modeling & warehousing fundamentals",
      "Interactive React & Chart.js dashboards",
    ],
    featuredProjectId: "isp-eye",
  },
  {
    index: "04",
    title: "Deployment",
    italicWord: "& Automation",
    summary:
      "Shipping reliable projects online across cPanel, Vercel, and Render while building asynchronous Python automation and Discord bots.",
    tags: ["cPanel", "Vercel", "Render", "Python 3"],
    deliverables: [
      "Production hosting on cPanel, Vercel & Render",
      "Git / GitHub collaborative version workflows",
      "API verification & testing with Postman",
      "Async Python bots & workflow automation",
    ],
    featuredProjectId: "amy-bot",
  },
];

export const PROJECT_TYPES = [
  "Fullstack Web App",
  "ERP / Admin Dashboard",
  "E-Commerce / 3D Store",
  "Data Pipeline / Analytics",
  "Travel / Booking Platform",
];

export const TIMELINES = ["ASAP", "1–2 Months", "3–6 Months", "Flexible"];
