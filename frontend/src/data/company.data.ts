import { ServiceItem, ProcessStep, NavLinkItem, ValuePillar, ProjectItem } from "@/types";

export const COMPANY_INFO = {
  name: "JAC MediaLand IT Solutions",
  tagline: "DREAM ZONE",
  officialWebsite: "https://www.jacmedialand.com/",
  demoServer: "https://service.jacmedialand.com/",
  whatsappUrl: "https://wa.me/917338891367",
  phone: "+91 7338891367",
  email: "info@jacmedialand.com",
  address: "NGS Complex, Chennimalai Rd, near Erode Art's and Science College, Rangampalayam, Erode, Tamil Nadu 638009",
  city: "Erode",
  state: "Tamil Nadu",
  pincode: "638009",
};

export const NAV_LINKS: NavLinkItem[] = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  {
    name: "Services",
    href: "/services",
    subItems: [
      { name: "Website Development", href: "/services/website-development" },
      { name: "Mobile App Development", href: "/services/mobile-app-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "Digital Marketing", href: "/services/digital-marketing" },
      { name: "Search Engine Optimization", href: "/services/seo" },
      { name: "Social Media Management", href: "/services/social-media-management" },
    ],
  },
  { name: "Our Programs", href: "/programs" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Careers", href: "/careers" },
  { name: "Other Services", href: "/other-services" },
];

export const OFFICIAL_SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    title: "Website Development",
    slug: "website-development",
    shortDescription:
      "Custom responsive websites, enterprise web applications, and corporate platforms built with modern technologies for speed, security, and scalability.",
    fullDescription:
      "JAC MediaLand delivers high-performance website development services. We architect secure, responsive, and search-optimized web platforms tailored to your business objectives.",
    iconName: "Code",
    features: [
      "Custom Corporate Websites",
      "Responsive Full-Stack Web Applications",
      "E-Commerce Solutions",
      "Performance & Speed Optimization",
      "Clean, Maintainable Codebase",
    ],
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    slug: "mobile-app-development",
    shortDescription:
      "Cross-platform and native mobile applications for iOS and Android engineered for smooth user journeys and dependable performance.",
    fullDescription:
      "We engineer modern mobile applications built for stability, speed, and user engagement across smartphones and tablets, integrating secure backend APIs and fluid interfaces.",
    iconName: "Smartphone",
    features: [
      "Cross-Platform iOS & Android Apps",
      "Native Mobile Architecture",
      "Secure API & Backend Integration",
      "Fluid Touch Interactions",
      "App Store & Google Play Readiness",
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    slug: "ui-ux-design",
    shortDescription:
      "User-centered interface design, wireframing, high-fidelity prototypes, and cohesive design systems crafted for intuitive digital interaction.",
    fullDescription:
      "Our UI/UX design process centers on user behavior and brand clarity. We create wireframes, interactive prototypes, and scalable design systems that deliver engaging user experiences.",
    iconName: "Palette",
    features: [
      "User Interface (UI) Architecture",
      "User Experience (UX) Flow Mapping",
      "Interactive Prototypes & Wireframes",
      "Design Systems & Component Libraries",
      "Responsive Web & Mobile Layouts",
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    slug: "digital-marketing",
    shortDescription:
      "Strategic digital marketing campaigns, performance advertising, and audience targeting to expand brand reach and generate qualified enquiries.",
    fullDescription:
      "JAC MediaLand formulates comprehensive digital marketing strategies designed to increase online visibility, drive targeted traffic, and maximize marketing return on investment.",
    iconName: "Megaphone",
    features: [
      "Targeted Campaign Strategy",
      "Search & Display Advertising",
      "Lead Generation Funnels",
      "Performance Analytics & Reporting",
      "Audience Segmentation",
    ],
  },
  {
    id: "seo",
    title: "Search Engine Optimization",
    slug: "seo",
    shortDescription:
      "Technical SEO, on-page optimization, keyword architecture, and search visibility strategies to drive long-term organic traffic.",
    fullDescription:
      "We optimize web properties to rank effectively on search engines. Our structured approach covers technical SEO, metadata, speed optimization, and keyword alignment to build sustainable organic growth.",
    iconName: "Search",
    features: [
      "Technical SEO Auditing",
      "On-Page Meta & Content Optimization",
      "Keyword Research & Intent Mapping",
      "Page Speed & Core Web Vitals",
      "Search Visibility Monitoring",
    ],
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    slug: "social-media-management",
    shortDescription:
      "End-to-end social media strategy, content planning, audience engagement, and brand reputation management across major platforms.",
    fullDescription:
      "Build a consistent and professional digital presence. We plan, curate, and manage social media channels to engage target audiences and elevate brand credibility.",
    iconName: "Share2",
    features: [
      "Channel Growth Strategy",
      "Content Calendar & Asset Planning",
      "Audience Interaction & Community Building",
      "Brand Consistency Across Platforms",
      "Social Metrics & Performance Review",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understanding your business goals, target audience, and specific technical specifications.",
    activities: [
      "Stakeholder consultation",
      "Requirement documentation",
      "Scope & feasibility analysis",
    ],
  },
  {
    step: "02",
    title: "Plan",
    description:
      "Structuring technical architectures, defining milestones, and mapping digital user journeys.",
    activities: [
      "Information architecture",
      "Technical roadmap",
      "Milestone scheduling",
    ],
  },
  {
    step: "03",
    title: "Design",
    description:
      "Crafting wireframes, responsive UI prototypes, and cohesive monochromatic design systems.",
    activities: [
      "UI/UX wireframing",
      "Interactive prototyping",
      "Design system tokens",
    ],
  },
  {
    step: "04",
    title: "Develop",
    description:
      "Engineering clean, maintainable, standards-compliant code with robust full-stack integration.",
    activities: [
      "Component-driven development",
      "API & data integration",
      "Rigorous cross-device testing",
    ],
  },
  {
    step: "05",
    title: "Launch",
    description:
      "Deploying to production with comprehensive verification, performance audits, and ongoing support.",
    activities: [
      "Production deployment",
      "Performance optimization",
      "Post-launch maintenance",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "web-enterprise-portal",
    title: "Corporate Web Platform",
    category: "Website Development",
    description:
      "High-performance enterprise web application engineered with modern frontend architecture, responsive layouts, and clean component systems.",
    demoUrl: "https://service.jacmedialand.com/",
    technologies: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    imageUrl: "/assets/portfolio/project-web.jpg",
  },
  {
    id: "mobile-app-solution",
    title: "Cross-Platform Mobile Interface",
    category: "Mobile App Development",
    description:
      "Interactive mobile application experience designed for smooth touch navigation, responsive fluid layouts, and seamless backend connectivity.",
    demoUrl: "https://service.jacmedialand.com/",
    technologies: ["Mobile UI", "Cross-Platform", "API Integration"],
    imageUrl: "/assets/portfolio/project-mobile.jpg",
  },
  {
    id: "ui-ux-design-system",
    title: "Digital Design System & UI Prototype",
    category: "UI/UX Design",
    description:
      "Comprehensive design system featuring high-contrast typography, interactive wireframes, component tokens, and user flow architectures.",
    demoUrl: "https://service.jacmedialand.com/",
    technologies: ["Design Tokens", "Wireframing", "Prototyping", "UX Strategy"],
    imageUrl: "/assets/portfolio/project-uiux.jpg",
  },
  {
    id: "digital-marketing-analytics",
    title: "Search & Growth Architecture",
    category: "SEO & Digital Marketing",
    description:
      "Performance optimization and search engine architecture delivering measurable visibility gains and structured organic discovery.",
    demoUrl: "https://service.jacmedialand.com/",
    technologies: ["Technical SEO", "Analytics", "Audience Targeting"],
    imageUrl: "/assets/portfolio/project-seo.jpg",
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    title: "Architectural Rigor",
    description:
      "Every web platform and application is engineered with clean code standards, scalable design patterns, and maintainable structure.",
    iconName: "Layers",
  },
  {
    title: "Responsive by Design",
    description:
      "Interfaces adapt seamlessly across desktop, tablet, and mobile screens with consistent typography, ergonomics, and spacing.",
    iconName: "MonitorSmartphone",
  },
  {
    title: "Performance & Security",
    description:
      "Optimized asset loading, fast rendering benchmarks, and security-conscious form handling built into every deliverable.",
    iconName: "ShieldCheck",
  },
  {
    title: "Clear Communication",
    description:
      "Transparent milestones, direct updates, and prompt collaboration via WhatsApp and structured enquiry channels.",
    iconName: "MessageSquare",
  },
];

