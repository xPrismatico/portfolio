// src/data/profile.tsx

import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Database,
  Layout,
  Settings,
  Server,
  Smartphone,
  Brain,
  Rocket,
  Users,
  Award,
  Globe,
  Gamepad2,
  Terminal,
  Monitor,
  Eye,
  MessageCircle,
  PenTool,
  Sparkles,
  FileText,
  Layers,
  Cpu,
} from "lucide-react";

import type {
  AboutPhoto,
  Certification,
  Experience,
  Project,
  SkillCategory,
  SocialLink,
  SpecializationItem,
  Stat,
  Highlight,
  TeachingItem,
} from "@/interfaces";

export const PATHS = {
  cv: "/cv/CV.pdf",
  poster: "/projects/poster_dashboard.pdf",
  profile: "/profile/me-cutout.png",
  aboutPhoto: "/experiences/nasa_hackathon.jpg",
  projects: "/projects",
} as const;

export const TECH_ICONS: Record<string, string> = {
  Angular: "/icons/angular.svg",
  ".NET": "/icons/dotnet.svg",
  Ionic: "/icons/ionic-icon.svg",
  TypeScript: "/icons/typescript-icon.svg",
  "C#": "/icons/CSharp.svg",
  Tailwind: "/icons/tailwind.svg",
  "Tailwind CSS": "/icons/tailwind.svg",
  CSS: "/icons/css.svg",
  HTML: "/icons/html-5.svg",
  "Next.js": "/icons/nextjs-icon.svg",
  React: "/icons/react.svg",
  FastAPI: "/icons/fastapi.svg",
  Python: "/icons/python.svg",
  PostgreSQL: "/icons/postgresql.svg",
  MySQL: "/icons/mysql.svg",
  SQL: "/icons/sql.svg",
  Supabase: "/icons/supabase.svg",
  "Apache ECharts": "/icons/echarts.svg",
  "Microsoft 365": "/icons/microsoft365.svg",
  Figma: "/icons/figma.svg",
  Unity: "/icons/unity.svg",
  Java: "/icons/java.svg",
  PixelStudio: "/icons/pixelstudio.svg",
  BlockBench: "/icons/blockbench.svg",
};

export const highlightsData: Highlight[] = [
  {
    id: "fcab-vinculacion",
    title: { es: "FCAB Vinculación Temprana", en: "FCAB Early Engagement" },
    role: { es: "Ingeniero de Software Fullstack", en: "Fullstack Software Engineer" },
    period: "2026",
    description: {
      es: "Impacto directo en operaciones ferroviarias. Arquitectura y desarrollo de sistemas críticos que automatizan, estandarizan y optimizan procesos, elevando la seguridad operativa mediante buenas prácticas, estándares, calidad y escalabilidad.",
      en: "Direct impact on railway operations. Architecture and development of critical systems that automate, standardize, and optimize processes while elevating operational safety through software standards, quality, and scalability.",
    },
    type: "work",
    iconType: "train",
    image: "/experiences/fcab.jpg",
    tags: [
      { es: "Arquitectura Fullstack", en: "Fullstack Architecture" },
      { es: "Seguridad & Calidad", en: "Security & Quality" },
      { es: "Automatización", en: "Automation" },
      { es: "Buenas Prácticas", en: "Best Practices" },
    ],
  },
  {
    id: "hackanasa",
    title: { es: "NASA Space Apps Hackathon", en: "NASA Space Apps Hackathon" },
    role: { es: "Tech Lead & Ing. Software — AstroMetric", en: "Tech Lead & Software Engineer — AstroMetric" },
    period: "2026",
    description: {
      es: "Lideré la arquitectura, diseño UI/UX, integración y desarrollo de FLARE, plataforma web con IA (ML + RAG) para seguridad contra incendios en microgravedad. 4° lugar y mención Mejor Innovación + Investigación.",
      en: "Led the architecture, UI/UX design, integration, and development of FLARE, an AI web platform (ML + RAG) for microgravity fire safety. 4th Place and Best Innovation + Research mention.",
    },
    type: "hackathon",
    iconType: "cpu",
    image: "/experiences/nasa_hackathon.jpg",
    tags: [
      { es: "Tech Lead", en: "Tech Lead" },
      { es: "IA (ML + RAG)", en: "AI (ML + RAG)" },
      { es: "Diseño UI/UX", en: "UI/UX Design" },
      { es: "Investigación", en: "Research" },
    ],
  },
  {
    id: "hackadisc",
    title: { es: "HackaDISC", en: "HackaDISC" },
    role: { es: "Fullstack Software Engineer & Data Analyst", en: "Fullstack Software Engineer & Data Analyst" },
    period: "2024 - 2026",
    description: {
      es: "Creación de predictores financieros y dashboards con Machine Learning en tiempo récord (3 días). Demostración de alto rendimiento técnico, diseño visual efectivo y liderazgo bajo presión extrema.",
      en: "Creation of financial predictors and Machine Learning dashboards in record time (3 days). High technical performance, effective visual analytics, and execution under extreme pressure.",
    },
    type: "hackathon",
    iconType: "cpu",
    image: "/experiences/hackadisc.jpg",
    tags: [
      { es: "Machine Learning", en: "Machine Learning" },
      { es: "Next.js & FastAPI", en: "Next.js & FastAPI" },
      { es: "Visualización de Datos", en: "Data Visualization" },
      { es: "Alto Rendimiento", en: "High Performance" },
    ],
  },
  {
    id: "selene-award",
    title: { es: "1° Lugar 'SELENE' GOTA UCN", en: "1st Place 'SELENE' GOTA UCN" },
    role: { es: "Líder, Desarrollador & UI/UX", en: "Team Lead, Developer & UI/UX" },
    period: "2023 - 2024",
    description: {
      es: "Bicampeón en desarrollo de videojuegos. Liderazgo de equipo multidisciplinario fusionando programación avanzada, dirección artística, creatividad y experiencia de usuario.",
      en: "Two-time game development champion. Multidisciplinary team leadership merging advanced programming, art direction, creativity, and user experience.",
    },
    type: "award",
    iconType: "trophy",
    image: "/experiences/selene-award.jpg",
    tags: [
      { es: "Liderazgo", en: "Leadership" },
      { es: "Unity & C#", en: "Unity & C#" },
      { es: "UI/UX & Arte", en: "UI/UX & Art" },
      { es: "Trabajo en Equipo", en: "Teamwork" },
    ],
  },
  {
    id: "freelance-fullstack",
    title: { es: "E-Commerce & Sistemas B2B", en: "E-Commerce & B2B Systems" },
    role: { es: "Desarrollador Fullstack Freelance", en: "Freelance Fullstack Developer" },
    period: "2025 - 2026",
    description: {
      es: "Entrega de plataformas eficientes listas para producción con catálogos dinámicos, SEO óptimo, gestión de productos, usuarios, estadísticas y documentos financieros. Aumento real de ventas y visibilidad digital para empresas.",
      en: "Delivery of efficient production-ready platforms with dynamic catalogs, optimal SEO, product/user management, analytics, and financial documents. Real sales growth and digital presence for clients.",
    },
    type: "work",
    iconType: "code",
    image: "/experiences/sistemas.jpg",
    tags: [
      { es: "Next.js & .NET", en: "Next.js & .NET" },
      { es: "SEO & Performance", en: "SEO & Performance" },
      { es: "Gestión de Clientes", en: "Client Management" },
      { es: "Sistemas B2B", en: "B2B Systems" },
    ],
  },
  {
    id: "heuma",
    title: { es: "Apresto y Sesiones HEUMA — BHP", en: "Apresto & Sessions HEUMA — BHP" },
    role: { es: "Desafíos Mineros & Competencias Laborales", en: "Mining Challenges & Work Competencies" },
    period: "2025 - 2026",
    description: {
      es: "Programa de inmersión estratégica en la cadena de valor minera. Desarrollo de competencias directivas y resolución de desafíos reales de la industria junto a profesionales de BHP.",
      en: "Strategic immersion program in the mining value chain. Leadership competencies and real-world industry challenge solving alongside BHP professionals.",
    },
    type: "program",
    iconType: "pickaxe",
    image: "/experiences/heuma.jpg",
    tags: [
      { es: "Industria Minera", en: "Mining Industry" },
      { es: "Resolución de Problemas", en: "Problem Solving" },
      { es: "Liderazgo", en: "Leadership" },
      { es: "Visión Estratégica", en: "Strategic Vision" },
    ],
  },
  {
    id: "ayudantias",
    title: { es: "Docencia en Ing. Informática UCN", en: "CS Engineering Teaching Assistant" },
    role: { es: "Ayudante y Evaluador Académico", en: "Academic Teaching Assistant & Evaluator" },
    period: "2023 - 2026",
    description: {
      es: "Más de 3 años formando, enseñando, evaluando y apoyando a estudiantes en cursos de informática: desarrollo web fullstack, ingeniería de software, videojuegos, algoritmos, estructuras y bases de datos. Fuerte vocación por la comunicación efectiva y buenas prácticas.",
      en: "Over 3 years mentoring and evaluating students across CS courses: fullstack web development, software engineering, video games, algorithms, data structures, and databases. Driven by clear communication and best practices.",
    },
    type: "work",
    iconType: "code",
    image: "/experiences/ayudantias.jpg",
    tags: [
      { es: "Docencia & Mentoría", en: "Teaching & Mentoring" },
      { es: "Comunicación Efectiva", en: "Effective Communication" },
      { es: "Ing. de Software", en: "Software Engineering" },
      { es: "Algoritmos & BD", en: "Algorithms & DBs" },
    ],
  },
  {
    id: "technovation",
    title: { es: "Technovation Girls", en: "Technovation Girls" },
    role: { es: "Mentor Voluntario en TI", en: "Volunteer IT Mentor" },
    period: "2024 - 2025",
    description: {
      es: "Formación de futuras mujeres líderes en tecnología. Mentoría en gestión, diseño y programación de aplicaciones orientadas a objetivos de desarrollo sostenible (ODS).",
      en: "Empowering the next generation of women in technology. Mentoring in project management, app design, and programming aligned with Sustainable Development Goals (SDGs).",
    },
    type: "volunteer",
    iconType: "heart",
    image: "/experiences/technovation.jpg",
    tags: [
      { es: "Mentoría TI", en: "IT Mentoring" },
      { es: "Empatía", en: "Empathy" },
      { es: "Diseño de Producto", en: "Product Design" },
      { es: "Impacto Social", en: "Social Impact" },
    ],
  },
  {
    id: "ceal",
    title: { es: "Centro de Alumnos (CEAL)", en: "Student Council (CEAL)" },
    role: { es: "Delegado Docente & Líder", en: "Academic Delegate & Leader" },
    period: "2024 - 2025",
    description: {
      es: "Liderazgo estudiantil activo. Mediación de conflictos, fomento de la equidad y planificación estratégica de eventos para la facultad de ingeniería.",
      en: "Active student leadership. Conflict mediation, equity promotion, and strategic event planning for the engineering faculty.",
    },
    type: "volunteer",
    iconType: "heart",
    image: "/experiences/ceal.jpg",
    tags: [
      { es: "Liderazgo Estudiantil", en: "Student Leadership" },
      { es: "Mediación", en: "Mediation" },
      { es: "Planificación", en: "Strategic Planning" },
      { es: "Gestión de Equipos", en: "Team Coordination" },
    ],
  },
  {
    id: "expoucn",
    title: { es: "ExpoUCN", en: "ExpoUCN" },
    role: { es: "Expositor Tecnológico", en: "Technology Exhibitor" },
    period: "2024 - 2026",
    description: {
      es: "Exhibición de proyectos y asignaturas de alto impacto ante la comunidad. Demostración de habilidades de oratoria, presencia y capacidad para transmitir valor tecnológico.",
      en: "Showcasing high-impact engineering projects to the broader community. Public speaking, presence, and clear communication of technical value.",
    },
    type: "program",
    iconType: "star",
    image: "/experiences/expoucn.jpg",
    tags: [
      { es: "Oratoria", en: "Public Speaking" },
      { es: "Divulgación Tech", en: "Tech Outreach" },
      { es: "Presentación Ejecutiva", en: "Executive Pitching" },
    ],
  },
];

export const personalInfo = {
  name: "Samuel Fuentes Ávila",
  shortBrand: "SF",
  profileImage: PATHS.profile,
  aboutPhoto: PATHS.aboutPhoto,
  role: {
    es: "Ingeniero de Software Fullstack",
    en: "Fullstack Software Engineer",
  },
  secondaryRoles: {
    es: [
      "Ingeniero de Software Fullstack",
      "Diseño UI/UX & Visualización de Datos",
      "Arquitectura Web Escalable & IA",
    ],
    en: [
      "Fullstack Software Engineer",
      "UI/UX Design & Data Visualization",
      "Scalable Web Architecture & AI",
    ],
  },
  location: "Antofagasta, Chile",
  mapUrl: "https://www.google.com/maps/place/Antofagasta",
  about: {
    es: "Diseño y construyo sistemas web/móvil en producción, plataformas con IA y analítica operativa combinando arquitectura escalable, UI/UX de precisión y ciencia de datos.",
    en: "I architect and ship production web/mobile systems, AI platforms, and operational analytics combining clean architecture, precision UI/UX, and data science.",
  },
  cvUrl: PATHS.cv,
  contact: {
    email: "srfuentesavila@gmail.com",
    phone: "+56 9 5839 1079",
    phoneUrl: "tel:+56958391079",
    whatsappUrl:
      "https://wa.me/56958391079?text=Hola%20Samuel,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20hablar%20contigo.",
  },
};

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/xPrismatico",
    icon: Github,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/samuel-fuentes-ávila",
    icon: Linkedin,
  },
  {
    name: "WhatsApp",
    url: personalInfo.contact.whatsappUrl,
    icon: MessageCircle,
  },
  {
    name: "Email",
    url: `mailto:${personalInfo.contact.email}`,
    icon: Mail,
  },
];

export const stats: Stat[] = [
  {
    value: "+10",
    numericValue: 10,
    prefix: "+",
    label: { es: "Proyectos de éxito", en: "Successful Projects" },
    caption: { es: "Soluciones reales potenciando clientes", en: "Real solutions powering clients" },
    icon: Code2,
  },
  {
    value: "5+",
    numericValue: 5,
    suffix: "+",
    label: { es: "Años de formación", en: "Years in Engineering" },
    caption: { es: "Ing. Civil Informática UCN", en: "CS Engineering at UCN" },
    icon: Brain,
  },
  {
    value: "3+",
    numericValue: 3,
    suffix: "+",
    label: { es: "Años de experiencia", en: "Years of Experience" },
    caption: { es: "Fullstack, datos y docencia", en: "Fullstack, data & teaching" },
    icon: Rocket,
  },
];

export const skillsData: SkillCategory[] = [
  {
    id: "frontend",
    title: { es: "Frontend / Diseño UI/UX", en: "Frontend / UI/UX Design" },
    summary: {
      es: "Interfaces reactivas, sistemas de diseño, animaciones fluidas y accesibilidad",
      en: "Reactive interfaces, design systems, fluid motion, and accessibility",
    },
    skills: [
      { name: { es: "Next.js", en: "Next.js" }, icon: Layout, color: "#0F172A", darkColor: "#E2E8F0" },
      { name: { es: "React", en: "React" }, icon: Code2, color: "#0284C7", darkColor: "#38BDF8" },
      { name: { es: "TypeScript", en: "TypeScript" }, icon: Code2, color: "#2563EB", darkColor: "#60A5FA" },
      { name: { es: "Tailwind CSS", en: "Tailwind CSS" }, icon: Layout, color: "#0D9488", darkColor: "#2DD4BF" },
      { name: { es: "Figma", en: "Figma" }, icon: PenTool, color: "#E11D48", darkColor: "#FB7185" },
      { name: { es: "Motion (Framer Motion)", en: "Motion (Framer Motion)" }, icon: Sparkles, color: "#7C3AED", darkColor: "#A78BFA" },
      { name: { es: "Angular", en: "Angular" }, icon: Layout, color: "#DC2626", darkColor: "#F87171" },
      { name: { es: "Ionic", en: "Ionic" }, icon: Smartphone, color: "#2563EB", darkColor: "#60A5FA" },
      { name: { es: "Apache ECharts", en: "Apache ECharts" }, icon: Layers, color: "#6D28D9", darkColor: "#C084FC" },
      { name: { es: "HTML / CSS", en: "HTML / CSS" }, icon: Layout, color: "#EA580C", darkColor: "#FB923C" },
    ],
  },
  {
    id: "backend",
    title: { es: "Backend", en: "Backend" },
    summary: {
      es: "APIs escalables, arquitecturas fullstack, microservicios y seguridad",
      en: "Scalable APIs, fullstack architectures, services, and security",
    },
    skills: [
      { name: { es: ".NET", en: ".NET" }, icon: Server, color: "#512BD4", darkColor: "#A78BFA" },
      { name: { es: "FastAPI", en: "FastAPI" }, icon: Server, color: "#0F766E", darkColor: "#2DD4BF" },
      { name: { es: "Python", en: "Python" }, icon: Code2, color: "#2563EB", darkColor: "#60A5FA" },
      { name: { es: "Node.js", en: "Node.js" }, icon: Terminal, color: "#15803D", darkColor: "#4ADE80" },
      { name: { es: "Java", en: "Java" }, icon: Code2, color: "#C2410C", darkColor: "#FB923C" },
      { name: { es: "Next.js (Server Actions & API)", en: "Next.js (Server Actions & API)" }, icon: Server, color: "#0F172A", darkColor: "#E2E8F0" },
      { name: { es: "C#", en: "C#" }, icon: Code2, color: "#15803D", darkColor: "#4ADE80" },
    ],
  },
  {
    id: "databases",
    title: { es: "Bases de Datos", en: "Databases" },
    summary: {
      es: "Modelado relacional, persistencia en la nube, consultas eficientes y ORMs",
      en: "Relational modeling, cloud persistence, query optimization, and ORMs",
    },
    skills: [
      { name: { es: "PostgreSQL", en: "PostgreSQL" }, icon: Database, color: "#1D4ED8", darkColor: "#60A5FA" },
      { name: { es: "Supabase", en: "Supabase" }, icon: Database, color: "#059669", darkColor: "#34D399" },
      { name: { es: "SQL", en: "SQL" }, icon: Database, color: "#0369A1", darkColor: "#38BDF8" },
      { name: { es: "Oracle", en: "Oracle" }, icon: Database, color: "#B91C1C", darkColor: "#F87171" },
      { name: { es: "MySQL", en: "MySQL" }, icon: Database, color: "#0284C7", darkColor: "#38BDF8" },
      { name: { es: "SQLite / RQLite", en: "SQLite / RQLite" }, icon: Database, color: "#4338CA", darkColor: "#818CF8" },
      { name: { es: "SQLModel / SQLAlchemy", en: "SQLModel / SQLAlchemy" }, icon: Database, color: "#0F766E", darkColor: "#2DD4BF" },
    ],
  },
  {
    id: "tools",
    title: { es: "Herramientas", en: "Tools & DevOps" },
    summary: {
      es: "Automatización, control de versiones, contenedores, analítica y prototipado",
      en: "Automation, version control, containers, analytics, and prototyping",
    },
    skills: [
      { name: { es: "Git & GitHub", en: "Git & GitHub" }, icon: Github, color: "#6D28D9", darkColor: "#A78BFA" },
      { name: { es: "Docker", en: "Docker" }, icon: Server, color: "#0284C7", darkColor: "#38BDF8" },
      { name: { es: "Power BI", en: "Power BI" }, icon: Layout, color: "#B45309", darkColor: "#FBBF24" },
      { name: { es: "Postman", en: "Postman" }, icon: Settings, color: "#C2410C", darkColor: "#FB923C" },
      { name: { es: "Linux CLI", en: "Linux CLI" }, icon: Terminal, color: "#A16207", darkColor: "#FACC15" },
      { name: { es: "Unity 2D/3D/AR", en: "Unity 2D/3D/AR" }, icon: Monitor, color: "#1E293B", darkColor: "#E2E8F0" },
      { name: { es: "Husky, Makefile & Linters", en: "Husky, Makefile & Linters" }, icon: Code2, color: "#4F46E5", darkColor: "#818CF8" },
      { name: { es: "Testing", en: "Testing" }, icon: Cpu, color: "#BE185D", darkColor: "#F472B6" },
      { name: { es: "SharePoint & M365", en: "SharePoint & M365" }, icon: Layout, color: "#0369A1", darkColor: "#38BDF8" },
      { name: { es: "Excel", en: "Excel" }, icon: Layout, color: "#15803D", darkColor: "#4ADE80" },
      { name: { es: "Modelado UML", en: "UML Modeling" }, icon: Layers, color: "#4338CA", darkColor: "#818CF8" },
      { name: { es: "LaTeX", en: "LaTeX" }, icon: FileText, color: "#0F766E", darkColor: "#2DD4BF" },
    ],
  },
  {
    id: "core",
    title: { es: "Competencias Core", en: "Core Engineering" },
    summary: {
      es: "Arquitectura de software, ciencia de datos, visualización efectiva y estándares",
      en: "Software architecture, data science, effective visualizations, and standards",
    },
    skills: [
      { name: { es: "Ingeniería de Software", en: "Software Engineering" }, icon: Code2, color: "#0284C7", darkColor: "#38BDF8" },
      { name: { es: "Clean Code & SOLID", en: "Clean Code & SOLID" }, icon: Code2, color: "#059669", darkColor: "#34D399" },
      { name: { es: "Patrones de Diseño", en: "Design Patterns" }, icon: Layers, color: "#0F766E", darkColor: "#2DD4BF" },
      { name: { es: "Visualizaciones Efectivas", en: "Effective Visualizations" }, icon: Eye, color: "#0D9488", darkColor: "#2DD4BF" },
      { name: { es: "Análisis de Datos & IA", en: "Data Analytics & AI" }, icon: Brain, color: "#0369A1", darkColor: "#38BDF8" },
      { name: { es: "Scrum & Agile", en: "Scrum & Agile" }, icon: Users, color: "#C2410C", darkColor: "#FB923C" },
      { name: { es: "Gestión de Proyectos TI", en: "IT Project Management" }, icon: Globe, color: "#B91C1C", darkColor: "#F87171" },
      { name: { es: "Algoritmos & Estructuras", en: "Algorithms & Data Structures" }, icon: Cpu, color: "#2563EB", darkColor: "#60A5FA" },
      { name: { es: "Calidad, Estándares & WCAG", en: "Quality, Standards & WCAG" }, icon: Settings, color: "#BE185D", darkColor: "#F472B6" },
      { name: { es: "Optimización & Web Scraping", en: "Optimization & Web Scraping" }, icon: Sparkles, color: "#6D28D9", darkColor: "#A78BFA" },
      { name: { es: "POO & Modelado UML", en: "OOP & UML Modeling" }, icon: Code2, color: "#A16207", darkColor: "#FACC15" },
    ],
  },
  {
    id: "soft",
    title: { es: "Habilidades Blandas", en: "Soft Skills" },
    summary: {
      es: "Liderazgo técnico, comunicación asertiva, docencia y enfoque resolutivo",
      en: "Technical leadership, clear communication, mentoring, and solution mindset",
    },
    skills: [
      { name: { es: "Liderazgo & Trabajo en Equipo", en: "Leadership & Teamwork" }, icon: Users, color: "#DC2626", darkColor: "#F87171" },
      { name: { es: "Comunicación Efectiva & Empatía", en: "Effective Communication & Empathy" }, icon: Users, color: "#0F766E", darkColor: "#2DD4BF" },
      { name: { es: "Pensamiento Analítico & Detalle", en: "Analytical Thinking & Detail" }, icon: Brain, color: "#1D4ED8", darkColor: "#60A5FA" },
      { name: { es: "Resolución de Problemas", en: "Problem Solving" }, icon: Award, color: "#B45309", darkColor: "#FBBF24" },
      { name: { es: "Proactividad & Autonomía", en: "Proactivity & Autonomy" }, icon: Globe, color: "#C2410C", darkColor: "#FB923C" },
      { name: { es: "Creatividad & Aprendizaje Continuo", en: "Creativity & Continuous Learning" }, icon: Sparkles, color: "#0284C7", darkColor: "#38BDF8" },
    ],
  },
];

export const projectsData: Project[] = [
  {
    id: "dashboard-financiero",
    title: {
      es: "Dashboard Web — Predicción de Ventas, Trazabilidad y Gestión",
      en: "Sales Forecast, Traceability & Management Web Dashboard",
    },
    description: {
      es: "2 Dashboards web inteligentes (para ejecutivos y gerentes) con predicciones financieras, clasificación de clientes y ejecutivos por riesgo. Visualizaciones efectivas conectadas a un motor propio de Machine Learning. Construido en HackaDISC 2026 en 3 días para INSECAP.",
      en: "2 intelligent web dashboards (executives & managers) with financial forecasts and risk-based client classification. Effective visualizations connected to a custom Machine Learning engine. Built in 3 days at HackaDISC 2026 for INSECAP.",
    },
    image: `${PATHS.projects}/dashboard.png`,
    tags: ["Next.js", "FastAPI", "Apache ECharts", "TypeScript", "Python", "PostgreSQL", "Tailwind CSS"],
    actions: [
      {
        label: { es: "Ver Demo en Vivo", en: "Live Demo" },
        url: "https://dashboard-comercial-insecap.vercel.app",
        icon: Globe,
        primary: true,
      },
    ],
    featured: true,
  },
  {
    id: "flare-nasa",
    title: {
      es: "FLARE — Web+IA de Seguridad Espacial contra Incendios",
      en: "FLARE — Web+AI Space Fire Safety Platform",
    },
    description: {
      es: "Plataforma web inteligente e interactiva para decisiones de seguridad contra incendios en microgravedad y gravedad parcial. Unifica +20 investigaciones NASA PSI y +100 corridas en Supabase con predicción probabilística (GPR), visualizaciones efectivas y Copiloto Hybrid RAG con citas literales y 0 alucinaciones. 4° lugar y Mención Mejor Innovación + Investigación.",
      en: "Interactive web platform for fire safety decisions in microgravity and partial gravity (Moon/Mars). Unifies 20+ NASA PSI investigations and 100+ runs in Supabase with probabilistic ML predictions (GPR), interactive visualizations, and a zero-hallucination Hybrid RAG Copilot with literal citations. 4th Place & Best Innovation + Research.",
    },
    image: `${PATHS.projects}/flareapp.jpg`,
    tags: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Tailwind CSS"],
    actions: [
      {
        label: { es: "Ver Demo en Vivo", en: "Live Demo" },
        url: "https://nasa-space-apps-mjiz-lac.vercel.app",
        icon: Globe,
        primary: true,
      },
    ],
    featured: true,
  },
  {
    id: "vyv",
    title: {
      es: "Sitio Web Corporativo + E-Commerce — V&V Refrigeración",
      en: "Corporate Website + E-Commerce — V&V Refrigeration",
    },
    description: {
      es: "Sitio web corporativo con catálogo interactivo, sistema de cotización y panel de gestión de productos y cotizaciones para Refrigeración V&V. Aumentó ventas, captación de clientes y posicionamiento digital.",
      en: "Corporate website with interactive product catalog, quote builder, and product/quotation management panel built for Refrigeración V&V. Increased sales, customer leads, and digital visibility.",
    },
    image: `${PATHS.projects}/vyvrefrigeracion.jpg`,
    tags: ["Next.js", "TypeScript", ".NET", "PostgreSQL", "Tailwind CSS"],
    actions: [
      {
        label: { es: "Visitar Sitio Web", en: "Visit Live Site" },
        url: "https://vyvrefrigeracion.cl",
        icon: Globe,
        primary: true,
      },
    ],
    featured: true,
  },
  {
    id: "dashboard-ventas-clientes",
    title: {
      es: "Dashboard Web — Análisis de Ingresos y Clientes",
      en: "Revenue & Customer Intelligence Web Dashboard",
    },
    description: {
      es: "Herramienta interactiva de inteligencia comercial que reemplaza planillas Excel estáticas por un sistema de diagnóstico financiero y protección de capital: salud crediticia, rentabilidad por tipo de proyecto, dependencias y clasificación de riesgo de clientes.",
      en: "Interactive commercial analytics dashboard replacing static Excel spreadsheets with a capital-protection and strategic diagnostic platform covering credit health, profitability by project type, dependencies, and client risk profiles.",
    },
    image: `${PATHS.projects}/dashboard_ventas_clientes.jpg`,
    tags: ["Next.js", "FastAPI", "Apache ECharts", "TypeScript", "Python", "PostgreSQL", "Tailwind CSS"],
    actions: [
      {
        label: { es: "Ver Poster PDF", en: "View Poster PDF" },
        url: PATHS.poster,
        icon: FileText,
        primary: true,
      },
      {
        label: { es: "Frontend", en: "Frontend" },
        url: "https://github.com/xPrismatico/visual_dashboard_frontend",
        icon: Github,
      },
      {
        label: { es: "Backend", en: "Backend" },
        url: "https://github.com/itspalmera/Visual_FastAPI",
        icon: Github,
      },
    ],
    featured: true,
  },
  {
    id: "yireh-servicios-carga",
    title: {
      es: "App Servicios de Carga & Nube M365 — Transportes Yireh",
      en: "Cargo Logistics App & M365 Cloud — Transportes Yireh",
    },
    description: {
      es: "App web/móvil (PWA) para +30 conductores en terreno que reemplaza reportes por WhatsApp, comprime fotos en zonas de baja señal y exporta Estados de Pago (EDP) en Excel en un clic (+500 servicios). Complementada con migración de 2 dominios a Microsoft 365 e intranet en SharePoint.",
      en: "Web/Mobile PWA for 30+ field drivers replacing WhatsApp reports with client-side photo compression for low-signal areas and 1-click Excel billing (EDP) export (500+ services). Includes 2-domain Microsoft 365 migration and SharePoint intranet.",
    },
    image: `${PATHS.projects}/yireh_app.jpg`,
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Microsoft 365"],
    actions: [
      {
        label: { es: "Ver Demo en Vivo", en: "Live Demo" },
        url: "https://servicios-transportes-yireh.vercel.app",
        icon: Globe,
        primary: true,
      },
    ],
    featured: true,
  },
  {
    id: "bygcompras",
    title: {
      es: "Sistema de Solicitudes de Compra — ByG Ingeniería",
      en: "Purchase Requisition System — ByG Ingeniería",
    },
    description: {
      es: "Plataforma de compras para empresa de ingeniería en contexto minero, eléctrico, industrial y construcción. Flujo automatizado de solicitudes, proveedores, cotizaciones, órdenes de compra y roles de usuario.",
      en: "Enterprise purchasing system for a mining, electrical, industrial, and construction engineering company. Automated workflow for requisitions, vendors, quotes, purchase orders, and role management.",
    },
    image: `${PATHS.projects}/bygsistemacompras.jpg`,
    tags: ["Next.js", "TypeScript", ".NET", "PostgreSQL", "Tailwind CSS"],
    actions: [
      {
        label: { es: "Ver Plataforma", en: "View Platform" },
        url: "https://bygfrontend.vercel.app/inicio-sesion",
        icon: Globe,
        primary: true,
      },
    ],
    featured: true,
  },
  {
    id: "montecristo",
    title: {
      es: "Sitio Web Corporativo + E-Commerce — MonteCristo",
      en: "Corporate Website + E-Commerce — MonteCristo",
    },
    description: {
      es: "Plataforma e-commerce y sitio corporativo completo con gestión de inventario, cotizaciones y panel administrativo. Incluye carrito de compras, procesamiento de pedidos y búsqueda avanzada.",
      en: "Complete corporate site and e-commerce platform with inventory management, quotes, admin panel, shopping cart, order processing, and advanced product filtering.",
    },
    image: `${PATHS.projects}/ecommerce.jpg`,
    tags: ["Next.js", "TypeScript", ".NET", "SQL", "Tailwind CSS"],
    actions: [
      {
        label: { es: "Ver Demo en Vivo", en: "Live Demo" },
        url: "https://comercialmontecristo.vercel.app",
        icon: Globe,
        primary: true,
      },
    ],
    featured: false,
  },
  {
    id: "selene",
    title: {
      es: "SELENE (Videojuego 2D)",
      en: "SELENE (2D Video Game)",
    },
    description: {
      es: "Videojuego 2D para PC de un solo jugador con mecánicas de disparos, puzzles, enemigos con patrones, jefes y coleccionables. Historia, diseño de personajes, entorno e interfaz originales.",
      en: "Single-player 2D PC game featuring combat, puzzles, patterned enemies, bosses, and collectibles. Original story, character design, environments, and UI.",
    },
    synopsis: {
      es: "Un valiente gato debe recuperar las almas perdidas en el más allá, descubriendo islas flotantes, resolviendo puzzles, combatiendo diversos enemigos y descubriendo secretos.",
      en: "A brave cat must recover lost souls in the afterlife, discovering floating islands, solving puzzles, fighting diverse enemies, and uncovering secrets.",
    },
    image: `${PATHS.projects}/selene.png`,
    tags: ["Unity", "C#", "PixelStudio"],
    actions: [
      {
        label: { es: "Jugar / Descargar", en: "Play / Download" },
        url: "https://drive.google.com/drive/folders/1oOS4WFf2p1FOZUPFx4dj-o8R_16knsE-?usp=sharing",
        icon: Gamepad2,
        primary: true,
      },
      {
        label: { es: "Repositorio", en: "Repository" },
        url: "https://github.com/xPrismatico/Selene-2D",
        icon: Github,
      },
    ],
  },
  {
    id: "selene-vuelta-casa",
    title: {
      es: "SELENE: Vuelta a Casa (Videojuego 3D)",
      en: "SELENE: Homecoming (3D Video Game)",
    },
    description: {
      es: "Videojuego 3D multiplataforma para Móviles y PC con pantalla dividida, guardado persistente, tienda y edición de personaje. Modelado 3D, animaciones, interfaz y escenarios.",
      en: "Cross-platform 3D game for Mobile and PC featuring split-screen multiplayer, persistent saves, in-game store, and character customization.",
    },
    synopsis: {
      es: "Un gato de capa roja regresa a la vida y debe volver a su hogar en un camino desafiante entre dimensiones, obstáculos y enemigos. ¡Mejora tus poderes y personaliza a tu personaje!",
      en: "A red-caped cat returns to life and must find its way home through a challenging path across dimensions, obstacles, and enemies. Upgrade powers and customize your character!",
    },
    image: `${PATHS.projects}/selene2.png`,
    tags: ["Unity", "C#", "BlockBench"],
    actions: [
      {
        label: { es: "Jugar / Descargar", en: "Play / Download" },
        url: "https://drive.google.com/drive/folders/1RsVCCFfieG5lmR7pz2dfUTeXlvIuLkbW?usp=sharing",
        icon: Gamepad2,
        primary: true,
      },
      {
        label: { es: "Repositorio", en: "Repository" },
        url: "https://github.com/xPrismatico/Selene-Vuelta-a-casa",
        icon: Github,
      },
    ],
  },
];

export const experienceData: Experience[] = [
  {
    id: "ucn",
    type: "education",
    company: "Universidad Católica del Norte",
    role: {
      es: "Ingeniería Civil en Computación e Informática",
      en: "Computer Science & Informatics Engineering",
    },
    period: "2021 - 2027",
    description: {
      es: "Estudiante de 5º año con sólida formación en ingeniería de software.",
      en: "5th-year student with solid training in software engineering.",
    },
  },
  {
    id: "freelance",
    type: "work",
    company: "Freelance",
    role: { es: "Desarrollador Fullstack", en: "Fullstack Developer" },
    period: "2023 - 2026",
    description: {
      es: "Desarrollo de soluciones web a medida para clientes locales.",
      en: "Development of custom web solutions for local clients.",
    },
  },
];

export const educationInfo = {
  university: "Universidad Católica del Norte",
  degree: {
    es: "Ingeniería Civil en Computación e Informática",
    en: "Computer Science & Informatics Engineering",
  },
  careerUrl:
    "https://admision.ucn.cl/carreras/tecnologia-computacion/ingenieria-civil-en-computacion-e-informatica/",
  year: {
    es: "5º Año • 2021 - 2027",
    en: "5th Year • 2021 - 2027",
  },
  location: "Antofagasta, Chile",
};

export const aboutPhotos: AboutPhoto[] = [
  {
    src: "/experiences/nasa_hackathon.jpg",
    badge: {
      es: "Desarrollo de Apps y Automatizaciones • Tech Lead",
      en: "App Development & Automation • Tech Lead",
    },
    caption: {
      es: "Construyendo soluciones reales en equipo: arquitectura, código y diseño bajo presión.",
      en: "Building real solutions in teams: architecture, code, and design under pressure.",
    },
    alt: {
      es: "Samuel Fuentes liderando arquitectura y desarrollo de software con su equipo",
      en: "Samuel Fuentes leading software architecture and development with his team",
    },
  },
  {
    src: "/experiences/hackadisc.jpg",
    badge: {
      es: "Hackatones • IA, Datos y Dashboards en Tiempo Récord",
      en: "Hackathons • AI, Data & Dashboards in Record Time",
    },
    caption: {
      es: "Prototipado veloz, analítica avanzada y toma de decisiones con Machine Learning.",
      en: "Rapid prototyping, advanced analytics, and Machine Learning decision tools.",
    },
    alt: {
      es: "Samuel Fuentes presentando soluciones de ciencia de datos en hackatones",
      en: "Samuel Fuentes showcasing data science solutions in hackathons",
    },
  },
  {
    src: "/experiences/expoucn.jpg",
    badge: {
      es: "Exposiciones, Docencia y Proyectos Tecnológicos",
      en: "Exhibitions, Teaching & Tech Projects",
    },
    caption: {
      es: "Comunicando valor tecnológico, docencia universitaria y soluciones de ingeniería.",
      en: "Communicating technical value, university teaching, and engineering solutions.",
    },
    alt: {
      es: "Samuel Fuentes exponiendo proyectos tecnológicos y docencia",
      en: "Samuel Fuentes presenting technology projects and teaching",
    },
  },
];

export const teachingTimelineData: TeachingItem[] = [
  {
    id: "proyecto-programacion",
    course: {
      es: "Proyecto Programación",
      en: "Programming Project",
    },
    detail: {
      es: "Unity 2D, 3D y Realidad Aumentada",
      en: "Unity 2D, 3D & Augmented Reality",
    },
    period: "2023 - 2026",
    iconType: "gamepad",
  },
  {
    id: "poo",
    course: {
      es: "Programación Orientada a Objetos",
      en: "Object-Oriented Programming",
    },
    period: "2024",
    iconType: "code",
  },
  {
    id: "bases-datos",
    course: {
      es: "Bases de Datos",
      en: "Databases",
    },
    period: "2024",
    iconType: "database",
  },
  {
    id: "estructuras-datos",
    course: {
      es: "Estructuras de Datos",
      en: "Data Structures",
    },
    period: "2024 - 2025",
    iconType: "network",
  },
  {
    id: "ing-software",
    course: {
      es: "Ingeniería de Software",
      en: "Software Engineering",
    },
    period: "2025",
    iconType: "layers",
  },
  {
    id: "proyecto-integrador",
    course: {
      es: "Proyecto Integrador Software",
      en: "Software Capstone Project",
    },
    period: "2025",
    iconType: "workflow",
  },
  {
    id: "desarrollo-web-movil",
    course: {
      es: "Desarrollo Web / Móvil",
      en: "Web / Mobile Development",
    },
    period: "2026",
    iconType: "smartphone",
  },
  {
    id: "actualidad",
    course: {
      es: "Actualmente en Proyectos tecnológicos, académicos y competencias",
      en: "Currently building technology, academic, and competitive engineering projects",
    },
    period: "Actualidad",
    iconType: "rocket",
    isCurrent: true,
  },
];

export const specializations: SpecializationItem[] = [
  {
    id: "fullstack",
    title: { es: "Desarrollo Full Stack", en: "Full-Stack Development" },
    summary: {
      es: "Construyo una aplicación completa de principio a fin: tanto lo que las personas ven y usan en pantalla como el servidor, la seguridad y la base de datos que la hacen funcionar por detrás.",
      en: "I build complete applications from end to end — both the screens people interact with and the servers, security, and databases powering everything behind the scenes.",
    },
    example: {
      es: "En Transportes Yireh creé la app móvil que usan +30 conductores junto al sistema central que guarda y ordena más de 500 servicios.",
      en: "For Transportes Yireh, I built the mobile app used by 30+ drivers together with the backend database managing 500+ transport jobs.",
    },
  },
  {
    id: "data-viz",
    title: { es: "Análisis y Visualización de Datos", en: "Data Analysis & Visualization" },
    summary: {
      es: "Transformo planillas extensas y datos dispersos en gráficos claros e interactivos para que cualquier persona entienda qué está pasando y tome decisiones rápidas.",
      en: "I turn large spreadsheets and raw numbers into clear, interactive charts so anyone can spot trends, issues, and opportunities in seconds.",
    },
    example: {
      es: "Paneles interactivos que muestran ventas, costos y cumplimiento operativo de un vistazo, sin tener que leer tablas interminables.",
      en: "Interactive dashboards showing revenue, costs, and operational KPIs at a glance instead of digging through endless spreadsheets.",
    },
  },
  {
    id: "ml-ai",
    title: { es: "Machine Learning & IA", en: "Machine Learning & AI" },
    summary: {
      es: "Creo modelos que aprenden de datos pasados para anticipar resultados y asistentes con inteligencia artificial que responden apoyándose solo en documentos reales verificables.",
      en: "I build predictive models that learn from historical data and AI assistants that answer questions strictly from verified source documents.",
    },
    example: {
      es: "FLARE: asistente con IA sobre +20 estudios de la NASA que responde preguntas técnicas citando textualmente la fuente original sin inventar información.",
      en: "FLARE: an AI research assistant over 20+ NASA studies that answers technical questions with exact source citations and zero guesswork.",
    },
  },
  {
    id: "software-eng",
    title: { es: "Ingeniería de Software", en: "Software Engineering" },
    summary: {
      es: "Aplico orden, pruebas y buenas prácticas profesionales para que un sistema sea confiable, fácil de actualizar en el tiempo y seguro frente a errores o fallas.",
      en: "I apply structured engineering, testing, and quality standards so software stays reliable, secure, and easy to evolve over time.",
    },
    example: {
      es: "Sistemas críticos en operaciones ferroviarias (FCAB) diseñados con trazabilidad, validación de datos y continuidad ante fallas de red.",
      en: "Mission-critical railway systems (FCAB) engineered for safety compliance, data integrity, and reliable field operation.",
    },
  },
  {
    id: "web-mobile",
    title: { es: "Desarrollo Web / Móvil", en: "Web & Mobile Development" },
    summary: {
      es: "Creo plataformas rápidas que funcionan igual de bien en computador, iPhone o Android, incluso sin señal de internet cuando se trabaja en terreno.",
      en: "I build fast apps that adapt smoothly to desktops, iPhones, and Android phones — even working offline when teams are out in the field.",
    },
    example: {
      es: "Apps usadas en faena donde el operador registra formularios y fotos desde el celular sin señal y todo se sincroniza solo al volver a conectarse.",
      en: "Field apps where operators log forms and photos without cell reception and everything syncs automatically once signal returns.",
    },
  },
  {
    id: "custom-systems",
    title: { es: "Sistemas a Medida", en: "Custom Software Systems" },
    summary: {
      es: "Desarrollo herramientas hechas exactamente para la forma en que trabaja tu negocio, en vez de obligar al equipo a adaptarse a programas genéricos.",
      en: "I craft software tailored to how a business actually works instead of forcing teams to bend around rigid off-the-shelf tools.",
    },
    example: {
      es: "Sistema de solicitudes de compra y cotizaciones para ByG Ingeniería que reemplaza largas cadenas de correos y planillas manuales.",
      en: "A purchase-request and quoting platform for ByG Ingeniería replacing messy email chains and manual spreadsheets.",
    },
  },
  {
    id: "ui-ux",
    title: { es: "Prototipado y Diseño UI/UX", en: "Prototyping & UI/UX Design" },
    summary: {
      es: "Diseño cómo se ve y se recorre cada pantalla antes de programarla para que sea agradable, intuitiva, rápida de entender y accesible para todo público.",
      en: "I map out how every screen looks and flows before coding so the product feels intuitive, clear, and accessible to everyone.",
    },
    example: {
      es: "Prototipos interactivos en Figma y sitios accesibles (WCAG 2.1 AA) con modo claro/oscuro, ajuste de texto y filtros para daltonismo.",
      en: "Interactive Figma prototypes and WCAG 2.1 AA interfaces featuring light/dark themes, text scaling, and color-vision filters.",
    },
  },
  {
    id: "automation-arch",
    title: { es: "Automatización y Arquitectura", en: "Automation & Architecture" },
    summary: {
      es: "Elimino tareas repetitivas haciendo que el software ejecute procesos automáticamente y organizo sus cimientos para que crezca sin volverse lento ni caerse.",
      en: "I eliminate repetitive manual tasks through automated workflows and design clean system foundations so platforms scale effortlessly.",
    },
    example: {
      es: "Flujos automáticos que generan reportes, envían cotizaciones y respaldan datos en segundos sobre una arquitectura modular preparada para crecer.",
      en: "Automated pipelines that generate reports, dispatch quotes, and sync records in seconds on a modular architecture built to grow.",
    },
  },
];

export const certificationsData: Certification[] = [
  {
    id: "bhp-heuma",
    title: {
      es: "Programa Desarrollo de Competencias para la Empleabilidad",
      en: "Employability Skills Development Program",
    },
    issuer: "BHP Apresto HEUMA",
    date: "Sept - Dic 2025",
    description: {
      es: "Programa de desarrollo de competencias blandas y preparación para el mundo laboral. Incluye comunicación efectiva, liderazgo, inteligencia emocional, trabajo en equipo y resolución de conflictos.",
      en: "Soft skills development program and workplace readiness. Covers effective communication, leadership, emotional intelligence, teamwork, and conflict resolution.",
    },
    type: "program",
  },
  {
    id: "bhp-heuma-2",
    title: {
      es: "Programa Desafíos en la Industria y Cadena de Valor Minera",
      en: "Challenges in the Industry & Mining Value Chain Program",
    },
    issuer: "BHP Sesiones HEUMA",
    date: "2026",
    description: {
      es: "Programa de inmersión estratégica en la cadena de valor minera a través de expositores de BHP, charlas, desarrollo de posters, videos y entregables.",
      en: "Strategic immersion program in the mining value chain featuring BHP speakers, talks, poster development, mind maps, videos, and mining deliverables.",
    },
    type: "program",
  },
  {
    id: "fullstack-dev",
    title: {
      es: "Desarrollador Fullstack e Ingeniero de Software",
      en: "Fullstack Developer & Software Engineer",
    },
    issuer: "FCAB, ByG Ingeniería, V&V Refrigeración, MonteCristo, Freelance",
    date: "2025 - 2026",
    description: {
      es: "Desarrollo de sistemas web fullstack, e-commerce, automatización de procesos, sitios corporativos, arquitectura, bases de datos, hosting y SEO óptimo. Incremento comprobable en ventas, clientes y visibilidad digital.",
      en: "Fullstack web systems, e-commerce, process automation, corporate websites, architecture, databases, hosting, and optimal SEO. Proven lift in sales, clients, and digital positioning.",
    },
    type: "work",
  },
  {
    id: "nextjs-udemy",
    title: {
      es: "Next.js: El Framework de React para Producción",
      en: "Next.js: The React Framework for Production",
    },
    issuer: "Udemy",
    date: "Oct 2025",
    description: {
      es: "Curso completo sobre desarrollo web moderno con Next.js, Server Components, App Router, renderizado híbrido y optimización para producción.",
      en: "Comprehensive course on modern web development with Next.js, Server Components, App Router, hybrid rendering, and production optimization.",
    },
    link: "https://www.udemy.com/certificate/UC-30709159-7386-47a7-9768-c11287f60e26/",
    type: "course",
  },
  {
    id: "minor-datascience",
    title: {
      es: "Minor en Data Science",
      en: "Minor in Data Science",
    },
    issuer: "Universidad Católica del Norte (UCN)",
    date: "2025 - 2026",
    description: {
      es: "Especialización en análisis de datos, modelado predictivo/clasificador con Machine Learning, visualización efectiva de datos y procesamiento analítico orientado a decisiones estratégicas.",
      en: "Specialization in data analytics, predictive and classification Machine Learning modeling, effective data visualization, and analytical pipelines for strategic decision-making.",
    },
    type: "education",
  },
  {
    id: "ing-ucn",
    title: {
      es: "Ingeniería Civil en Computación e Informática",
      en: "Computer Science & Informatics Engineering",
    },
    issuer: "Universidad Católica del Norte (UCN)",
    date: "2021 - 2027",
    description: {
      es: "Estudiante de 5º año con sólida formación en ingeniería de software, desarrollo web, ciencia de datos, gestión de proyectos, estructuras de datos, bases de datos, programación y automatización.",
      en: "5th-year student with strong foundations in software engineering, web development, data science, project management, data structures, databases, programming, and automation.",
    },
    link: "https://admision.ucn.cl/carreras/tecnologia-computacion/ingenieria-civil-en-computacion-e-informatica/",
    type: "education",
  },
  {
    id: "tec-donbosco",
    title: {
      es: "Título Técnico Eléctrico",
      en: "Electrical Technician Degree",
    },
    issuer: "Colegio Técnico Industrial Don Bosco",
    date: "2017 - 2020",
    description: {
      es: "Formación técnica en electricidad y electrónica industrial y doméstica con énfasis en análisis y resolución práctica de problemas.",
      en: "Technical training in industrial and residential electricity and electronics with an emphasis on hands-on troubleshooting and problem solving.",
    },
    link: "https://www.donboscoantofagasta.cl/",
    type: "education",
  },
];
