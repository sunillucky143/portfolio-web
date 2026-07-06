export const profile = {
  name: "Sunil Gundala",
  title: "Full Stack Java Developer",
  tagline: "Builder. Hacker. Architect.",
  summary:
    "Full Stack Java Developer with 6 years of experience designing, building, and scaling enterprise-grade applications. Passionate about ethical hacking, hardware hacking, and AI-powered development. AWS Certified Solutions Architect with a track record of architecting microservices, integrating AI/LLM tooling, and delivering CI/CD-driven releases in Agile environments.",
  phone: "+1 (602) 577-3355",
  email: "sunilgundala514@gmail.com",
  github: "https://github.com/sunillucky143",
  linkedin: "#",
  photo: "/images/sunil_photo.jpg",
  interests: [
    "Ethical Hacking",
    "Hardware Hacking",
    "AI Agent Development",
    "Open Source",
  ],
};

export interface Skill {
  name: string;
  items: string[];
  color: string;
}

export const skills: Skill[] = [
  {
    name: "Backend",
    items: [
      "Java 17/21",
      "Spring Boot 3",
      "Spring Security",
      "Spring WebFlux",
      "Hibernate ORM",
      "GraphQL",
      "gRPC",
      "Microservices",
      "Go",
      "Python",
    ],
    color: "#00d4ff",
  },
  {
    name: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Redux",
      "Angular",
      "Tailwind CSS",
      "Three.js",
      "Framer Motion",
    ],
    color: "#b87333",
  },
  {
    name: "AI / LLM",
    items: [
      "Anthropic Claude SDK",
      "OpenAI API (GPT-4)",
      "Agentic Workflows",
      "MCP (Model Context Protocol)",
      "Amazon Bedrock",
      "Prompt Engineering",
      "RAG Systems",
    ],
    color: "#ff3333",
  },
  {
    name: "Cloud & DevOps",
    items: [
      "AWS (EC2, S3, Lambda, EKS, Fargate, Bedrock)",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Jenkins",
      "CI/CD",
    ],
    color: "#0f5e0f",
  },
  {
    name: "Security",
    items: [
      "OAuth 2.0",
      "OpenID Connect",
      "JWT",
      "SAML 2.0",
      "RBAC",
      "HTTPS/TLS",
      "CSRF Protection",
      "Ethical Hacking",
    ],
    color: "#d4956a",
  },
];

export interface Project {
  name: string;
  slug: string;
  description: string;
  longDescription?: string;
  tech: string[];
  github?: string;
  live?: string;
  featured: boolean;
  private: boolean;
}

export const projects: Project[] = [
  {
    name: "MCP-CAD (MCAD)",
    slug: "mcad",
    description:
      "AI-native Computer-Aided Design system with MCP server layer enabling Claude AI agents to invoke 50+ geometry, simulation, PDM, and CAM tools.",
    longDescription:
      "Full CAD pipeline integrating a geometry kernel (OCCT/CadQuery), FEA/CFD simulation engine, product data management, and CAM toolpath generation -all orchestrated through a Model Context Protocol server. The Three.js WebGPU viewport renders complex assemblies in real-time while Claude AI agents can autonomously design, iterate, and validate 3D parts using 50+ registered tools. Built as a multi-service architecture with Java/Spring Boot backend, Python geometry services, and a React/TypeScript frontend.",
    tech: [
      "Java",
      "Spring Boot",
      "Python",
      "TypeScript",
      "React",
      "Three.js WebGPU",
      "OCCT/CadQuery",
    ],
    featured: true,
    private: true,
  },
  {
    name: "PrepSphere",
    slug: "prepsphere",
    description:
      "Three-tier adaptive interview-preparation platform with Neo4j knowledge graph and real-time AI evaluation.",
    longDescription:
      "A production-grade SaaS platform featuring a 6-step Neo4j knowledge graph engine that maps question relationships, difficulty curves, and candidate performance patterns. Real-time SSE-streamed AI evaluation powered by Anthropic Claude provides instant, contextual feedback on answers. Integrates OpenAI Whisper for speech-to-text transcription of verbal responses, Square for subscription billing, and NATS JetStream for async event processing. Deployed on Kubernetes with Go API gateway, Python ML services, and Next.js frontend. Serves active users at CallSphere.",
    tech: [
      "Go",
      "Python",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "Neo4j",
      "Redis",
      "NATS",
      "Claude API",
      "Kubernetes",
    ],
    github: "https://github.com/sunillucky143",
    live: "https://preparation.callsphere.tech",
    featured: true,
    private: false,
  },
  {
    name: "MicroLearning",
    slug: "microlearning",
    description:
      "AI-powered micro-learning app with 7 interactive modes: AI Chat, 2D Game, Audio Book, Podcast, Video, Comic, and Custom Builder.",
    longDescription:
      "A full-stack learning platform that generates personalized daily micro-tasks using OpenAI API. Each learning topic is broken into digestible chunks and delivered through 7 distinct interactive modes -AI Chat for conversational learning, 2D Game for gamified quizzes, Audio Book and Podcast for passive listening, Video for visual learners, Comic strips for storytelling, and a Custom Builder for creating your own learning paths. Uses Prisma ORM with PostgreSQL for structured data, JWT auth, and a React/TypeScript frontend with responsive design.",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma ORM",
      "OpenAI API",
      "JWT",
    ],
    github: "https://github.com/sunillucky143/MicroLearning",
    featured: true,
    private: false,
  },
  {
    name: "Visual Frontend Builder",
    slug: "web-assembly",
    description:
      "Figma-inspired visual development platform with drag-and-drop component assembly and real-time code generation.",
    longDescription:
      "A no-code/low-code visual builder where users assemble web interfaces by dragging pre-built components onto a canvas -similar to Figma but for functional web apps. Features automatic wiring between components (data flow, event handlers), live preview that updates as you build, and an AI-assisted code generation engine that outputs clean, production-ready React/TypeScript. Supports custom component creation, responsive breakpoints, and export to standalone Vite projects.",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "AI Code Generation",
      "Vite",
    ],
    github: "https://github.com/sunillucky143/web_assembly",
    featured: true,
    private: false,
  },
  {
    name: "Interview with AI",
    slug: "interview-with-ai",
    description:
      "Flask-based AI interview platform with video proctoring for end-to-end technical rounds.",
    longDescription:
      "An intelligent interview system that conducts full technical interviews autonomously -from behavioral screening to coding challenges. Features real-time video proctoring with face detection and eye-tracking to ensure integrity, AI-generated questions that adapt to candidate responses, and automated scoring with detailed feedback reports. Built with Flask backend, computer vision for proctoring, and a clean web interface for both interviewers and candidates.",
    tech: ["Python", "Flask", "AI/ML", "Video Processing"],
    github: "https://github.com/sunillucky143/interview_with_ai",
    featured: true,
    private: false,
  },
  {
    name: "EdoOkaRagam",
    slug: "edookaragam",
    description:
      "Social music platform where streaming meets community -real-time listening with friends.",
    longDescription:
      "A social music experience that transforms passive listening into a shared, real-time activity. Users can create listening rooms, invite friends, and enjoy synchronized playback with live chat, reactions, and shared playlists. Features friend activity feeds, collaborative playlist building, music taste matching, and a discovery engine that recommends tracks based on your social circle's listening habits. Built as a full-stack application with real-time WebSocket communication.",
    tech: ["Full Stack", "Real-time", "Social", "Music Streaming"],
    github: "https://github.com/sunillucky143/EdoOkaRagam",
    featured: true,
    private: false,
  },
  {
    name: "Movie Sync App",
    slug: "movie-sync",
    description:
      "Real-time movie watching application for enjoying movies with friends simultaneously.",
    longDescription:
      "Synchronized video playback across multiple users with real-time chat, reactions, and shared controls. When one person pauses, seeks, or plays -everyone stays in sync via WebSocket events. Built for the experience of watching together even when apart.",
    tech: ["Real-time", "WebSocket", "Streaming"],
    featured: false,
    private: true,
  },
  {
    name: "LogBook",
    slug: "logbook",
    description:
      "Smart work-tracking tool for students with auto-stop timers and PDF report generation.",
    longDescription:
      "Designed for students managing part-time work or internships. Features automatic time tracking with idle detection and auto-stop, structured log entries with tags and categories, and one-click PDF summary generation filtered by date ranges. Helps students maintain accurate work records for university credit and employer reporting.",
    tech: ["Full Stack", "Scheduling", "PDF Generation"],
    github: "https://github.com/sunillucky143/LogBook",
    featured: false,
    private: false,
  },
  {
    name: "IT Help Desk",
    slug: "it-helpdesk",
    description: "IT helpdesk management system with ticketing, tracking, and priority routing.",
    longDescription:
      "Full-featured IT helpdesk with ticket creation, assignment, priority escalation, and resolution tracking. Supports multiple departments, SLA timers, knowledge base articles, and reporting dashboards for IT managers to track team performance and common issue patterns.",
    tech: ["Full Stack", "Management System"],
    github: "https://github.com/sunillucky143/It_Help_Desk",
    featured: false,
    private: false,
  },
  {
    name: "SkillDoor",
    slug: "skilldoor",
    description:
      "Platform for hiring skills and providing your own skills as a service.",
    longDescription:
      "A two-sided marketplace connecting people who need specific skills with those who offer them. Freelancers create skill profiles with portfolios and rates, while clients post requirements and get matched. Features in-app messaging, project milestones, payment escrow, and review systems.",
    tech: ["Full Stack", "Marketplace"],
    featured: false,
    private: true,
  },
  {
    name: "MCP Agents",
    slug: "mcp-agents",
    description: "Collection of MCP (Model Context Protocol) agents for AI-powered automation.",
    longDescription:
      "A toolkit of purpose-built MCP agents that extend Claude and other LLMs with real-world capabilities. Each agent exposes domain-specific tools -file operations, API integrations, data transformations -through the standardized Model Context Protocol, enabling AI assistants to take actions beyond text generation.",
    tech: ["MCP", "AI Agents"],
    github: "https://github.com/sunillucky143/mcp_agents_project",
    featured: false,
    private: false,
  },
  {
    name: "3D Donut",
    slug: "donut",
    description: "3D ASCII donut rendered in real-time using Python with Pygame.",
    longDescription:
      "A fun creative coding project that renders a spinning 3D torus (donut) entirely in ASCII characters. Uses mathematical rotation matrices to project 3D coordinates onto a 2D character grid, with luminance-based character selection for shading. Rendered in real-time using Pygame. Inspired by the famous 'donut.c' one-liner.",
    tech: ["Python", "Pygame", "3D Graphics", "ASCII Art"],
    github: "https://github.com/sunillucky143/Donut",
    featured: false,
    private: false,
  },
  {
    name: "Planning Agent",
    slug: "planning-agent",
    description:
      "System prompts for AI planning agents designed for SaaS platform architecture.",
    longDescription:
      "A collection of carefully engineered system prompts that turn LLMs into software architects. Given a product idea, the planning agent produces database schemas, API designs, microservice boundaries, deployment strategies, and implementation roadmaps -all before a single line of code is written. Designed for teams that want AI-assisted technical planning.",
    tech: ["AI", "Prompt Engineering", "System Design"],
    github: "https://github.com/sunillucky143/Planning_Agent_Promt",
    featured: false,
    private: false,
  },
  {
    name: "Smart City Parking",
    slug: "smart-parking",
    description:
      "Smart city parking database with real-time slot tracking and analytics.",
    longDescription:
      "A database-driven smart parking system for urban environments. Features real-time parking slot availability tracking, reservation system, pricing tiers by zone and time, violation logging, and analytics dashboards showing occupancy patterns and revenue. Demonstrates advanced SQL design with stored procedures, triggers, and optimized queries for high-throughput environments.",
    tech: ["Database", "SQL", "Smart City"],
    github: "https://github.com/sunillucky143/Smart_city_parking_database",
    featured: false,
    private: false,
  },
  {
    name: "Mining Metrics",
    slug: "mining-metrics",
    description: "REST API for mining operations metrics tracking and performance analysis.",
    longDescription:
      "A backend API service for tracking and analyzing mining operation metrics -equipment uptime, extraction rates, safety incidents, and environmental data. Provides endpoints for real-time data ingestion, historical trend analysis, and alert thresholds. Designed for integration with IoT sensors and operational dashboards.",
    tech: ["API", "Analytics"],
    github: "https://github.com/sunillucky143/Mining_metrics",
    featured: false,
    private: false,
  },
];

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
  tech: string[];
}

export const experience: Experience[] = [
  {
    company: "CallSphere LLC",
    role: "Full Stack Java Developer",
    location: "New York, NY",
    period: "Jan 2026 - Present",
    highlights: [
      "Contributing to 6 production AI agent platforms (Healthcare, Real Estate, Salon, IT Helpdesk, Sales, Escalation)",
      "Engineered 90+ function-calling tools across all verticals with sub-second response times",
      "Designed multi-agent orchestration workflows with up to 10 specialist agents per product",
      "Architected and shipped PrepSphere -adaptive AI interview-prep platform on Kubernetes",
      "Maintained 115+ PostgreSQL tables across all products with Redis caching",
    ],
    tech: [
      "Java 17",
      "Spring Boot",
      "React",
      "Go",
      "Python",
      "OpenAI Agents SDK",
      "NATS JetStream",
      "PostgreSQL",
      "Neo4j",
      "Kubernetes",
      "Claude API",
    ],
  },
  {
    company: "Cloud Innovation Center / ASU",
    role: "Full Stack Java Developer",
    location: "Scottsdale, AZ",
    period: "May 2025 - Dec 2025",
    highlights: [
      "Delivered generative AI solutions for government agencies and nonprofits",
      "Built resume analysis service with Amazon Bedrock reducing screening time by 45%",
      "Developed generative AI civic chatbot for Arizona residents",
      "Built medical document query tool cutting retrieval time by 60%",
    ],
    tech: [
      "Java 17",
      "Spring Boot 3",
      "React",
      "Amazon Bedrock",
      "AWS Fargate",
      "AWS CDK",
      "PostgreSQL",
      "Redis",
    ],
  },
  {
    company: "Arizona State University",
    role: "Java Developer",
    location: "Tempe, AZ",
    period: "Jan 2025 - May 2025",
    highlights: [
      "Built internal research tooling reducing manual workflows by 40%",
      "Implemented Spring Security with JWT and RBAC for 300+ users",
      "Achieved 85%+ unit-test coverage with SonarQube quality gates",
    ],
    tech: [
      "Java 17",
      "Spring Boot 3",
      "Spring Security",
      "PostgreSQL",
      "React",
      "Kubernetes",
      "Helm",
    ],
  },
  {
    company: "Aramark",
    role: "Junior Java Developer (TDP)",
    location: "Tempe, AZ",
    period: "Aug 2024 - Dec 2024",
    highlights: [
      "Contributed to Hospitality IQ digital ecosystem across 19 countries",
      "Built microservices integrating with UKG and SAP Ariba",
      "Developed React dashboards for 200+ facility managers",
    ],
    tech: [
      "Java 17",
      "Spring Boot",
      "React",
      "UKG (Kronos)",
      "SAP Ariba",
      "PostgreSQL",
      "Redis",
    ],
  },
  {
    company: "S.S Digital Zone",
    role: "Associate Software Engineer",
    location: "Andhra Pradesh, India",
    period: "Jul 2020 - Dec 2023",
    highlights: [
      "Built 25+ REST API endpoints serving 3,000+ candidates",
      "Implemented secure online exam engine with anti-cheat detection",
      "Built Spring Batch pipeline reducing turnaround from 3 days to 2 hours",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "React",
      "Angular",
      "PostgreSQL",
      "Redis",
      "Spring Batch",
    ],
  },
];

export const education = {
  degree: "Master of Science, Information Technology",
  university: "Arizona State University",
  location: "Tempe, AZ",
  period: "Aug 2024 - Dec 2025",
  certifications: [
    "AWS Certified Solutions Architect - Associate",
    "Deep Learning with PyTorch (Coursera)",
  ],
};

export const bootLines = [
  { text: "GUNDALA SYSTEMS BIOS v6.0", delay: 0, style: "header" as const },
  { text: "═══════════════════════════════════════════", delay: 200, style: "divider" as const },
  { text: "CPU Check.......... Sunil Gundala", status: "OK", delay: 400 },
  { text: "Memory Test........ 6 Years Experience", status: "OK", delay: 700 },
  { text: "Loading Modules.... Java 17, Spring Boot 3", status: "OK", delay: 1000 },
  { text: "GPU Init........... React, Three.js, Next.js", status: "OK", delay: 1300 },
  { text: "Network............ AWS Certified Architect", status: "OK", delay: 1600 },
  { text: "Storage............ 26 Repositories Found", status: "OK", delay: 1900 },
  { text: "Security Module.... Ethical Hacker Mode", status: "ARMED", delay: 2200 },
  { text: "═══════════════════════════════════════════", delay: 2500, style: "divider" as const },
  { text: "System Ready. Press any key or wait...", delay: 2800, style: "prompt" as const },
];

export const terminalCommands: Record<string, string> = {
  help: `Available commands:
  whoami          - Display profile information
  ls projects/    - List all repositories
  cat exp.log     - Show work experience
  cat skills.dat  - Show technical skills
  nmap sunil.dev  - Scan skill ports
  git log         - Career timeline
  sudo hire sunil - Get contact information
  clear           - Clear terminal
  exit            - Close terminal`,

  whoami: `┌─────────────────────────────────────┐
│  SUNIL GUNDALA                      │
│  Full Stack Java Developer          │
│  Ethical Hacker | Hardware Hacker   │
│  AWS Certified Solutions Architect  │
│  6 Years Experience                 │
│  26 GitHub Repositories             │
│  Arizona State University (MS IT)   │
└─────────────────────────────────────┘`,

  "ls projects/": `total 26
drwxr-xr-x  MCAD/                 AI-native CAD with MCP
drwxr-xr-x  PrepSphere/           AI interview prep platform
drwxr-xr-x  MicroLearning/        AI micro-learning (7 modes)
drwxr-xr-x  web_assembly/         Visual frontend builder
drwxr-xr-x  interview_with_ai/    AI interview + video proctoring
drwxr-xr-x  EdoOkaRagam/          Social music platform
drwxr-xr-x  Movie_sync_app/       Real-time movie sync
drwxr-xr-x  LogBook/              Smart work tracker
drwxr-xr-x  It_Help_Desk/         IT helpdesk system
drwxr-xr-x  SkillDoor/            Skills marketplace
drwxr-xr-x  mcp_agents_project/   MCP agents
drwxr-xr-x  Donut/                3D ASCII donut (Python)
drwxr-xr-x  Planning_Agent/       AI planning prompts
drwxr-xr-x  Smart_city_parking/   Smart parking DB
drwxr-xr-x  Mining_metrics/       Mining metrics API
-rw-r--r--  ... and 11 more repositories`,

  "cat exp.log": `[2026-01-xx] CallSphere LLC -Full Stack Java Developer
  → 6 AI agent platforms | 90+ tools | Multi-agent orchestration
[2025-05-xx] ASU Cloud Innovation Center -Full Stack Java Dev
  → Gen AI for government | Amazon Bedrock | Public sector
[2025-01-xx] Arizona State University -Java Developer
  → Research tooling | Spring Security | 85% test coverage
[2024-08-xx] Aramark -Junior Java Developer (TDP)
  → Hospitality IQ | 19 countries | UKG + SAP integration
[2020-07-xx] S.S Digital Zone -Associate Software Engineer
  → Exam platform | 3,000+ users | Spring Batch pipeline`,

  "cat skills.dat": `BACKEND:  Java 17/21 | Spring Boot 3 | Go | Python | gRPC | GraphQL
FRONTEND: React | Next.js | TypeScript | Angular | Three.js
AI/LLM:   Claude SDK | OpenAI API | MCP | Bedrock | RAG
CLOUD:    AWS (EC2,S3,Lambda,EKS,Fargate) | Docker | K8s | Terraform
SECURITY: OAuth 2.0 | JWT | SAML | RBAC | Ethical Hacking
DATABASE: PostgreSQL | MongoDB | Redis | Neo4j | Elasticsearch`,

  "nmap sunil.dev": `Starting Nmap scan of sunil.dev...
PORT      STATE    SERVICE
22/tcp    open     git-ssh          (26 repos loaded)
80/tcp    open     react-frontend   (Next.js, Three.js)
443/tcp   open     spring-boot-api  (Java 17, REST/gRPC)
5432/tcp  open     postgresql       (115+ tables managed)
6379/tcp  open     redis-cache      (sub-100ms endpoints)
8080/tcp  open     ai-agent-hub     (Claude, GPT-4, MCP)
9090/tcp  open     kubernetes       (EKS, Docker, Helm)
27017/tcp open     mongodb          (document store)
4222/tcp  open     nats-jetstream   (70+ subjects)

Nmap done: 1 host up, all ports OPEN. Hire immediately.`,

  "git log": `* 2026-01  CallSphere LLC -Full Stack Java Developer (current)
* 2025-05  ASU Cloud Innovation Center -Full Stack Java Dev
* 2025-01  Arizona State University -Java Developer
* 2024-08  Aramark -Junior Java Developer (TDP)
* 2024-08  Arizona State University -MS Information Technology
* 2020-07  S.S Digital Zone -Associate Software Engineer`,

  "sudo hire sunil": `[sudo] verifying credentials... ACCESS GRANTED ✓

┌─────────────────────────────────────────┐
│  📧 sunil@techmail2.com                │
│  📱 +1 (602) 577-3355                  │
│  🔗 github.com/sunillucky143           │
│  📍 Available for opportunities        │
│                                         │
│  > Ready to build something amazing <   │
└─────────────────────────────────────────┘`,
};
