import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { Service } from "../models/Service.js";
import { Portfolio } from "../models/Portfolio.js";
import { JobOpening } from "../models/Career.js";
import { Program } from "../models/Program.js";
import { SiteSetting } from "../models/SiteSetting.js";
import { Employee } from "../models/Employee.js";
import { connectDB } from "./db.js";

async function seed() {
  console.log("[MongoDB Seed] Starting database seeding...");
  await connectDB();

  // 1. Seed Admin User
  const adminEmail = process.env.ADMIN_EMAIL || "admin@jacmedialand.com";
  const rawPassword = process.env.ADMIN_INITIAL_PASSWORD || "Admin@JacMediaLand2026";
  const hashedPassword = await bcrypt.hash(rawPassword, 10);

  const admin = await User.findOneAndUpdate(
    { email: adminEmail },
    {
      email: adminEmail,
      name: "JAC MediaLand Administrator",
      password: hashedPassword,
      role: "SUPER_ADMIN",
    },
    { upsert: true, new: true }
  );
  console.log(`[MongoDB Seed] Admin user ensured: ${admin.email}`);

  // 2. Seed Official 6 Services
  await Service.deleteMany({});
  const officialServices = [
    {
      title: "Website Development",
      slug: "website-development",
      shortDescription:
        "Custom responsive websites, enterprise web applications, and corporate platforms built with modern technologies for speed and reliability.",
      fullDescription:
        "JAC MediaLand delivers high-performance website development services using modern technologies. We build secure, responsive, and search-optimized web platforms tailored to your business objectives.",
      features: [
        "Custom Corporate Websites",
        "Responsive Full-Stack Web Applications",
        "E-Commerce Solutions",
        "Performance & Speed Optimization",
        "Clean, Maintainable Codebase",
      ],
      sortOrder: 1,
    },
    {
      title: "Mobile App Development",
      slug: "mobile-app-development",
      shortDescription:
        "Native and cross-platform mobile solutions for iOS and Android engineered for seamless user experiences and robust backend performance.",
      fullDescription:
        "We engineer modern mobile applications built for stability, speed, and user engagement across smartphones and tablets, integrating secure backend APIs and modern interfaces.",
      features: [
        "iOS and Android Application Development",
        "Cross-Platform Frameworks",
        "Secure API & Backend Integration",
        "Fluid Touch Interactions",
        "App Store & Google Play Readiness",
      ],
      sortOrder: 2,
    },
    {
      title: "UI/UX Design",
      slug: "ui-ux-design",
      shortDescription:
        "User-centered interface design, wireframes, interactive prototypes, and design systems crafted for intuitive digital interaction.",
      fullDescription:
        "Our UI/UX design process centers on user behavior and brand clarity. We create wireframes, interactive prototypes, and scalable design systems that deliver engaging and intuitive user journeys.",
      features: [
        "User Interface (UI) Architecture",
        "User Experience (UX) Flow Mapping",
        "Interactive Prototypes & Wireframes",
        "Design Systems & Component Libraries",
        "Responsive Web & Mobile Layouts",
      ],
      sortOrder: 3,
    },
    {
      title: "Digital Marketing",
      slug: "digital-marketing",
      shortDescription:
        "Strategic digital marketing campaigns, performance advertising, and audience targeting to expand brand reach and generate qualified enquiries.",
      fullDescription:
        "JAC MediaLand formulates comprehensive digital marketing strategies designed to increase online visibility, drive targeted traffic, and maximize marketing return on investment.",
      features: [
        "Targeted Campaign Strategy",
        "Search & Display Advertising",
        "Lead Generation Funnels",
        "Performance Analytics & Reporting",
        "Audience Segmentation",
      ],
      sortOrder: 4,
    },
    {
      title: "Search Engine Optimization (SEO)",
      slug: "seo",
      shortDescription:
        "Technical SEO, on-page optimization, keyword architecture, and search visibility strategies to drive long-term organic web traffic.",
      fullDescription:
        "We optimize web properties to rank effectively on search engines. Our structured approach covers technical SEO, metadata, speed optimization, and keyword alignment to build sustainable organic growth.",
      features: [
        "Technical SEO Auditing",
        "On-Page Meta & Content Optimization",
        "Keyword Research & Intent Mapping",
        "Page Speed & Core Web Vitals",
        "Search Visibility Monitoring",
      ],
      sortOrder: 5,
    },
    {
      title: "Social Media Management",
      slug: "social-media-management",
      shortDescription:
        "End-to-end social media strategy, content planning, audience engagement, and brand reputation management across major platforms.",
      fullDescription:
        "Build a consistent and professional digital presence. We plan, curate, and manage social media channels to engage target audiences and elevate brand credibility.",
      features: [
        "Channel Growth Strategy",
        "Content Calendar & Asset Planning",
        "Audience Interaction & Community Building",
        "Brand Consistency Across Platforms",
        "Social Metrics & Performance Review",
      ],
      sortOrder: 6,
    },
  ];

  await Service.insertMany(officialServices);
  console.log(`[MongoDB Seed] Seeded ${officialServices.length} official services.`);

  // 3. Seed All 18 Website Portfolio Projects (upsert by title)
  const initialShowcase = [
    {
      title: "Gym",
      category: "Development",
      description: "Fitness industry web platform deployed on Vercel.",
      demoUrl: "https://gym-ten-sandy.vercel.app/",
      sortOrder: 1,
    },
    {
      title: "Travel Agency",
      category: "Development",
      description: "Travel & tourism booking experience deployed on Vercel.",
      demoUrl: "https://travel-agency-livid-delta.vercel.app/",
      sortOrder: 2,
    },
    {
      title: "Real Estate",
      category: "Development",
      description: "Property showcase and listing web application.",
      demoUrl: "https://real-estate-delta-lake.vercel.app/",
      sortOrder: 3,
    },
    {
      title: "Chartered Accountants",
      category: "Development",
      description: "Professional services corporate portal for Chartered Accountants.",
      demoUrl: "https://chartered-accountant-website-opal.vercel.app/",
      sortOrder: 4,
    },
    { title: "TM Brand Identity", category: "Logo Design", description: "Corporate brand identity design.", demoUrl: "/logos_opt/1.webp", imageUrl: "/logos_opt/1.webp", sortOrder: 5 },
    { title: "Kidhev Logo", category: "Logo Design", description: "Healthcare brand mark & logo.", demoUrl: "/logos_opt/2.webp", imageUrl: "/logos_opt/2.webp", sortOrder: 6 },
    { title: "Ww- Design", category: "Logo Design", description: "Creative studio visual mark.", demoUrl: "/logos_opt/3.webp", imageUrl: "/logos_opt/3.webp", sortOrder: 7 },
    { title: "GOTFYD Branding", category: "Logo Design", description: "Marketing brand identity & emblem.", demoUrl: "/logos_opt/4.webp", imageUrl: "/logos_opt/4.webp", sortOrder: 8 },
    { title: "Toilal ELE Logo", category: "Logo Design", description: "Industrial brand mark.", demoUrl: "/logos_opt/5.webp", imageUrl: "/logos_opt/5.webp", sortOrder: 9 },
    { title: "Uunet Wordmark", category: "Logo Design", description: "Technology wordmark design.", demoUrl: "/logos_opt/6.webp", imageUrl: "/logos_opt/6.webp", sortOrder: 10 },
    { title: "HlGA Brand Identity", category: "Logo Design", description: "Media brand identity.", demoUrl: "/logos_opt/7.webp", imageUrl: "/logos_opt/7.webp", sortOrder: 11 },
    { title: "NM Monogram", category: "Logo Design", description: "Creative monogram design.", demoUrl: "/logos_opt/8.webp", imageUrl: "/logos_opt/8.webp", sortOrder: 12 },
    { title: "Level Up Learning", category: "Logo Design", description: "Education brand mark.", demoUrl: "/logos_opt/9.webp", imageUrl: "/logos_opt/9.webp", sortOrder: 13 },
    { title: "JAC Creative Brand", category: "Logo Design", description: "Services brand identity.", demoUrl: "/logos_opt/10.webp", imageUrl: "/logos_opt/10.webp", sortOrder: 14 },
    { title: "Lvel Design Logo", category: "Logo Design", description: "Wellness brand logo.", demoUrl: "/logos_opt/11.webp", imageUrl: "/logos_opt/11.webp", sortOrder: 15 },
    { title: "Corporate Emblem", category: "Logo Design", description: "Finance corporate emblem.", demoUrl: "/logos_opt/12.webp", imageUrl: "/logos_opt/12.webp", sortOrder: 16 },
    { title: "Upwork Identity", category: "Logo Design", description: "Technology visual identity.", demoUrl: "/logos_opt/13.webp", imageUrl: "/logos_opt/13.webp", sortOrder: 17 },
    { title: "VVM Traders", category: "Logo Design", description: "Agriculture brand logo.", demoUrl: "/logos_opt/14.webp", imageUrl: "/logos_opt/14.webp", sortOrder: 18 },
  ];

  await Portfolio.deleteMany({
    title: { $in: ["Web Platforms Demonstration Hub", "Mobile UI/UX Workflows"] },
  });
  for (const item of initialShowcase) {
    await Portfolio.findOneAndUpdate({ title: item.title }, item, { upsert: true });
  }
  console.log(`[MongoDB Seed] Ensured ${initialShowcase.length} portfolio entries.`);

  // 4. Seed All 6 Website Job Openings (upsert by title)
  const websiteJobs = [
    {
      title: "Senior Full-Stack Engineer",
      department: "Engineering",
      location: "Chennai / Coimbatore / Remote",
      type: "FULL_TIME",
      experienceLevel: "4 - 7 Years",
      description:
        "We are seeking a seasoned Full-Stack Engineer to architect and build high-performance web applications using React, Next.js, Node.js, and PostgreSQL.",
      requirements: ["React & Next.js", "Node.js & PostgreSQL", "TypeScript"],
      isActive: true,
      sortOrder: 1,
    },
    {
      title: "Lead UI/UX & Motion Designer",
      department: "Design",
      location: "Coimbatore / Remote",
      type: "FULL_TIME",
      experienceLevel: "3 - 6 Years",
      description:
        "Lead the visual design, tactile micro-interactions, and design systems for enterprise web portals and consumer-facing mobile products.",
      requirements: ["Figma & Design Systems", "Micro-interactions", "Enterprise UI"],
      isActive: true,
      sortOrder: 2,
    },
    {
      title: "Frontend Systems Architect",
      department: "Engineering",
      location: "Chennai / Bangalore / Remote",
      type: "FULL_TIME",
      experienceLevel: "5 - 8 Years",
      description:
        "Architect scalable micro-frontend architectures, design system component tokens, web performance optimizations, and strictly typed TypeScript packages.",
      requirements: ["Micro-frontends", "Design Tokens", "Strict TypeScript"],
      isActive: true,
      sortOrder: 3,
    },
    {
      title: "Senior Mobile Engineer",
      department: "Mobile Engineering",
      location: "Bangalore / Remote",
      type: "FULL_TIME",
      experienceLevel: "3 - 6 Years",
      description:
        "Develop high-throughput native iOS & Android applications with React Native and Flutter, native bridge C++/Kotlin modules, and offline-first SQLite sync.",
      requirements: ["React Native / Flutter", "iOS & Android", "Offline Sync"],
      isActive: true,
      sortOrder: 4,
    },
    {
      title: "DevOps & Cloud Systems Engineer",
      department: "Cloud & Infrastructure",
      location: "Chennai / Remote",
      type: "FULL_TIME",
      experienceLevel: "4 - 7 Years",
      description:
        "Design and orchestrate automated CI/CD pipelines, Kubernetes container topologies, AWS serverless backends, and multi-region zero-downtime deployments.",
      requirements: ["CI/CD & Kubernetes", "AWS Serverless", "Multi-region Deploy"],
      isActive: true,
      sortOrder: 5,
    },
    {
      title: "Brand & Visual Identity Designer",
      department: "Design",
      location: "Chennai / Hybrid",
      type: "FULL_TIME",
      experienceLevel: "2 - 5 Years",
      description:
        "Create distinctive corporate brand identities, bespoke typography assets, vector design languages, and multi-channel campaign collateral.",
      requirements: ["Brand Identity", "Typography", "Vector Design"],
      isActive: true,
      sortOrder: 6,
    },
  ];
  await JobOpening.deleteMany({
    title: { $in: ["Full-Stack Web Developer (MERN / React)", "UI/UX & Brand Designer"] },
  });
  for (const job of websiteJobs) {
    await JobOpening.findOneAndUpdate({ title: job.title }, job, { upsert: true });
  }
  console.log(`[MongoDB Seed] Ensured ${websiteJobs.length} job openings.`);

  // 5. Seed All 6 Website Programs (upsert by title)
  const websitePrograms = [
    {
      title: "Full-Stack Web Development Bootcamp",
      category: "BOOTCAMP",
      duration: "12 Weeks • Intensive",
      mode: "Hybrid (Erode / Online)",
      description:
        "A production-grade engineering curriculum covering modern React, Next.js, TypeScript, Node.js APIs, PostgreSQL, and automated cloud deployments.",
      highlights: ["React & Next.js", "Node.js & Postgres", "Cloud CI/CD Deploy"],
      isActive: true,
      sortOrder: 1,
    },
    {
      title: "UI/UX & Product Design Bootcamp",
      category: "BOOTCAMP",
      duration: "8 Weeks • Hands-on",
      mode: "Hybrid (Erode / Online)",
      description:
        "Master Figma component systems, interactive prototyping, usability research, accessibility tokens, and cohesive design system governance.",
      highlights: ["Figma Token Systems", "UX User Journeys", "Interactive Prototypes"],
      isActive: true,
      sortOrder: 2,
    },
    {
      title: "Mobile Application Engineering Bootcamp",
      category: "BOOTCAMP",
      duration: "10 Weeks • Milestone-Driven",
      mode: "Hybrid (Erode / Online)",
      description:
        "Architect cross-platform native mobile applications using React Native and Flutter with native bridge modules, offline storage, and push notifications.",
      highlights: ["React Native & Flutter", "Native Bridge APIs", "Store Submissions"],
      isActive: true,
      sortOrder: 3,
    },
    {
      title: "AI & Cloud Backend Architecture",
      category: "CERTIFICATION",
      duration: "8 Weeks",
      mode: "Hybrid (Erode / Online)",
      description:
        "Explore high-throughput microservices, Docker containerization, cloud serverless pipelines, and building autonomous LLM agentic integrations.",
      highlights: ["Docker & Microservices", "LLM APIs & Tooling", "Vector Databases"],
      isActive: true,
      sortOrder: 4,
    },
    {
      title: "Digital Marketing & Growth Lab",
      category: "WORKSHOP",
      duration: "6 Weeks",
      mode: "Hybrid (Erode / Online)",
      description:
        "Hands-on data-driven curriculum covering technical SEO audits, search intent mapping, performance ad campaigns, and conversion funnel optimization.",
      highlights: ["Technical SEO", "Ad Spend Optimization", "CRO Funnels"],
      isActive: true,
      sortOrder: 5,
    },
    {
      title: "Creative Media & Motion Sprints",
      category: "INTERNSHIP",
      duration: "6 Weeks",
      mode: "In-Person / Hybrid",
      description:
        "Master video editing pipelines, brand asset packaging, vector typography, motion graphics, and high-impact digital social storytelling.",
      highlights: ["Video Post-Production", "Motion Graphics", "Brand Asset Systems"],
      isActive: true,
      sortOrder: 6,
    },
  ];
  await Program.deleteMany({
    title: {
      $in: ["Full-Stack MERN Engineering Internship", "UI/UX & Frontend Architecture Bootcamp"],
    },
  });
  for (const prog of websitePrograms) {
    await Program.findOneAndUpdate({ title: prog.title }, prog, { upsert: true });
  }
  console.log(`[MongoDB Seed] Ensured ${websitePrograms.length} programs.`);

  // 6. Ensure Default Site Settings
  await SiteSetting.findOneAndUpdate({ key: "default" }, { $setOnInsert: { key: "default" } }, { upsert: true });
  console.log("[MongoDB Seed] Default site settings ensured.");

  // 7. Seed Initial Team / Employees if empty
  if ((await Employee.countDocuments()) === 0) {
    await Employee.insertMany([
      {
        employeeId: "JAC-001",
        fullName: "Mohanraj",
        email: "mohanraj@jacmedialand.com",
        designation: "Team Lead",
        department: "Engineering",
        employmentType: "FULL_TIME",
        status: "ACTIVE",
        photoUrl: "/assets/team/mohanraj-lead.png?v=portrait",
        showOnTeam: true,
        sortOrder: 1,
      },
      {
        employeeId: "JAC-002",
        fullName: "Aravindhan",
        email: "aravindhan@jacmedialand.com",
        designation: "Developer",
        department: "Engineering",
        employmentType: "FULL_TIME",
        status: "ACTIVE",
        photoUrl: "/assets/team/aravindhan.png?v=portrait",
        showOnTeam: true,
        sortOrder: 2,
      },
      {
        employeeId: "JAC-003",
        fullName: "Vinodh",
        email: "vinodh@jacmedialand.com",
        designation: "Developer",
        department: "Engineering",
        employmentType: "FULL_TIME",
        status: "ACTIVE",
        photoUrl: "/assets/team/vinodh.png?v=portrait",
        showOnTeam: true,
        sortOrder: 3,
      },
      {
        employeeId: "JAC-004",
        fullName: "Nithya Sree",
        email: "nithya@jacmedialand.com",
        designation: "Social Media Management",
        department: "Marketing",
        employmentType: "FULL_TIME",
        status: "ACTIVE",
        photoUrl: "/assets/team/nithya-sree.png?v=portrait",
        showOnTeam: true,
        sortOrder: 4,
      },
      {
        employeeId: "JAC-005",
        fullName: "Arivanandham",
        email: "arivanandham@jacmedialand.com",
        designation: "Video Editing",
        department: "Media",
        employmentType: "FULL_TIME",
        status: "ACTIVE",
        photoUrl: "/assets/team/arivanandham.png?v=portrait",
        showOnTeam: true,
        sortOrder: 5,
      },
      {
        employeeId: "JAC-006",
        fullName: "Mohamed Anas",
        email: "anas@jacmedialand.com",
        designation: "Multimedia",
        department: "Media",
        employmentType: "FULL_TIME",
        status: "ACTIVE",
        photoUrl: "/assets/team/mohamed-anas.png?v=portrait",
        showOnTeam: true,
        sortOrder: 6,
      },
    ]);
    console.log("[MongoDB Seed] Seeded 6 initial team employees.");
  }

  console.log("[MongoDB Seed] Seeding completed successfully!");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("[MongoDB Seed] Fatal error:", err);
  process.exit(1);
});
