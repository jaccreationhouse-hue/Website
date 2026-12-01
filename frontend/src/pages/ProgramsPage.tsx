import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "@/services/api";
import { Button } from "@/components/ui/Button";
import {
  Code2,
  Smartphone,
  Palette,
  Award,
  Users,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Laptop,
  Cpu,
  ShieldCheck,
  Zap,
  GraduationCap,
  Building2,
  BookOpen,
} from "lucide-react";

// ============================================================================
// 1. DATA: INTENSIVE BOOTCAMPS (CAREER ACCELERATORS)
// ============================================================================
interface BootcampItem {
  id: string;
  number: string;
  title: string;
  tag: string;
  duration: string;
  description: string;
  modules: string[];
  icon: React.ElementType;
}

const BOOTCAMPS: BootcampItem[] = [
  {
    id: "full-stack-bootcamp",
    number: "01",
    title: "Full-Stack Web Development Bootcamp",
    tag: "ENGINEERING COHORT",
    duration: "12 Weeks • Intensive",
    description:
      "A production-grade engineering curriculum covering modern React, Next.js, TypeScript, Node.js APIs, PostgreSQL, and automated cloud deployments.",
    modules: ["React & Next.js", "Node.js & Postgres", "Cloud CI/CD Deploy"],
    icon: Code2,
  },
  {
    id: "ui-ux-design-bootcamp",
    number: "02",
    title: "UI/UX & Product Design Bootcamp",
    tag: "DESIGN ARCHITECTURE",
    duration: "8 Weeks • Hands-on",
    description:
      "Master Figma component systems, interactive prototyping, usability research, accessibility tokens, and cohesive design system governance.",
    modules: ["Figma Token Systems", "UX User Journeys", "Interactive Prototypes"],
    icon: Palette,
  },
  {
    id: "mobile-app-bootcamp",
    number: "03",
    title: "Mobile Application Engineering Bootcamp",
    tag: "MOBILE COHORT",
    duration: "10 Weeks • Milestone-Driven",
    description:
      "Architect cross-platform native mobile applications using React Native and Flutter with native bridge modules, offline storage, and push notifications.",
    modules: ["React Native & Flutter", "Native Bridge APIs", "Store Submissions"],
    icon: Smartphone,
  },
];

// ============================================================================
// 2. DATA: SPECIALIZED PATHWAYS
// ============================================================================
interface SpecializedProgram {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  skills: string[];
  icon: React.ElementType;
}

const SPECIALIZED_PROGRAMS: SpecializedProgram[] = [
  {
    id: "ai-cloud-backend",
    number: "04",
    title: "AI & Cloud Backend Architecture",
    category: "Cloud Systems",
    description:
      "Explore high-throughput microservices, Docker containerization, cloud serverless pipelines, and building autonomous LLM agentic integrations.",
    skills: ["Docker & Microservices", "LLM APIs & Tooling", "Vector Databases"],
    icon: Cpu,
  },
  {
    id: "digital-growth-lab",
    number: "05",
    title: "Digital Marketing & Growth Lab",
    category: "Performance Growth",
    description:
      "Hands-on data-driven curriculum covering technical SEO audits, search intent mapping, performance ad campaigns, and conversion funnel optimization.",
    skills: ["Technical SEO", "Ad Spend Optimization", "CRO Funnels"],
    icon: Zap,
  },
  {
    id: "creative-media-sprints",
    number: "06",
    title: "Creative Media & Motion Sprints",
    category: "Multimedia",
    description:
      "Master video editing pipelines, brand asset packaging, vector typography, motion graphics, and high-impact digital social storytelling.",
    skills: ["Video Post-Production", "Motion Graphics", "Brand Asset Systems"],
    icon: Sparkles,
  },
];

// ============================================================================
// MAIN COMPONENT: PROGRAMS PAGE
// ============================================================================
export function ProgramsPage() {
  const [bootcamps, setBootcamps] = useState<BootcampItem[]>(BOOTCAMPS);

  useEffect(() => {
    api
      .get("/programs?active=true")
      .then((res) => {
        if (res.data?.success && Array.isArray(res.data.programs) && res.data.programs.length > 0) {
          const list = res.data.programs.filter((p: any) => p.category === "BOOTCAMP");
          if (list.length > 0) {
            setBootcamps(
              list.map((p: any, idx: number) => ({
                id: p._id,
                number: String(idx + 1).padStart(2, "0"),
                title: p.title,
                tag: p.category,
                duration: p.duration,
                description: p.description,
                modules: Array.isArray(p.highlights) ? p.highlights : [],
                icon: idx === 1 ? Palette : idx === 2 ? Smartphone : Code2,
              }))
            );
          }
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="relative pt-20 sm:pt-24 pb-20 font-sans bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-200 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-35 dark:opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      {/* ==================================================================== */}
      {/* 1. HERO SECTION: EDITORIAL HEADLINE & VALUE METRICS                  */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-12 sm:pb-16 flex flex-col items-center">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>EDUCATION &amp; CAREER PATHWAYS • JAC MEDIALAND</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-black dark:text-white leading-[1.04] text-center">
            Grow Skills.
            <br />
            <span className="text-zinc-400 dark:text-zinc-500">
              Build Production Careers.
            </span>
          </h1>

          <p className="text-base sm:text-xl font-sans text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed text-center">
            Hands-on software internships, accredited In-Plant Training (IPT) for college students, and intensive engineering bootcamps taught directly by production architects.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              href="#student-pathways"
              variant="primary"
              size="lg"
              className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-7"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Internship
            </Button>
            <a
              href="#inplant-training"
              className="inline-flex items-center justify-center h-12 px-6 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              In-Plant Training (IPT)
            </a>
            <a
              href="#bootcamps"
              className="inline-flex items-center justify-center h-12 px-6 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              View Bootcamps
            </a>
          </div>
        </div>

        {/* 4 Architectural Feature Pillars */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 sm:mt-16">
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
            <Award className="w-5 h-5 text-black dark:text-white mb-3" />
            <div>
              <h4 className="font-heading font-bold text-sm text-black dark:text-white">
                Practical Rigor
              </h4>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-1">
                Real codebases, clean Git commits, and zero synthetic tutorials.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
            <Users className="w-5 h-5 text-black dark:text-white mb-3" />
            <div>
              <h4 className="font-heading font-bold text-sm text-black dark:text-white">
                Direct Mentorship
              </h4>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-1">
                Pair programming with senior engineers on commercial squads.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
            <Laptop className="w-5 h-5 text-black dark:text-white mb-3" />
            <div>
              <h4 className="font-heading font-bold text-sm text-black dark:text-white">
                Job-Ready Portfolio
              </h4>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-1">
                Ship verified live applications that prove technical competence.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
            <ShieldCheck className="w-5 h-5 text-black dark:text-white mb-3" />
            <div>
              <h4 className="font-heading font-bold text-sm text-black dark:text-white">
                Verified Certificate
              </h4>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-1">
                Official JAC MediaLand credential, recommendation letter &amp; OD support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 2. STUDENT & UNIVERSITY PATHWAYS (INTERNSHIP & IN-PLANT TRAINING)    */}
      {/* ==================================================================== */}
      <section
        id="student-pathways"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800"
      >
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>ACADEMIC &amp; STUDENT PATHWAYS • ENROLLMENT OPEN</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.06] text-center">
            Industrial exposure engineered for students.
          </h2>
          <p className="text-sm sm:text-base font-sans text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed max-w-2xl mx-auto text-center">
            Bridging academic curriculum with commercial software engineering through structured long-term internships and accredited semester break in-plant training.
          </p>
        </div>

        {/* 2 Symmetrical Sibling Cards (100% Even Alignment) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Flagship Software Internship */}
          <article className="group rounded-3xl border border-zinc-250 dark:border-zinc-800 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] dark:from-zinc-950 dark:to-[#0c0c0e] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-2xl hover:border-black dark:hover:border-zinc-400 transition-all duration-300">
            {/* Top Media Header */}
            <div className="relative h-60 sm:h-64 w-full bg-black overflow-hidden">
              <img
                src="/assets/programs-internship.jpg"
                alt="JAC MediaLand Software Engineering Internship"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-white bg-black/80 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>LONG-TERM IMMERSION</span>
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <span className="text-xs font-mono font-semibold tracking-wide bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-md">
                  3 TO 6 MONTHS • HYBRID / ONSITE
                </span>
                <span className="text-[11px] font-mono text-zinc-300">
                  BATCH #2026-Q1
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold">
                  <Laptop className="w-3.5 h-3.5 text-black dark:text-white" />
                  <span>CAREER ACCELERATION TRACK</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-snug">
                  Software Engineering &amp; Digital Media Internship
                </h3>

                <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Work alongside our core engineering squad on real client deliverables. You will contribute to modular TypeScript architectures, responsive web systems, mobile interfaces, and digital growth sprints with direct code reviews.
                </p>

                {/* 3 Outcome Checkmarks */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2.5 text-xs font-sans text-zinc-800 dark:text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Real-world client deliverables &amp; Git pull request reviews</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-sans text-zinc-800 dark:text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>1-on-1 mentorship with senior full-stack architects</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-sans text-zinc-800 dark:text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Official JAC MediaLand experience letter &amp; verified LOR</span>
                  </div>
                </div>

                {/* Track Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["React & Next.js", "Node.js & Postgres", "Mobile Apps", "UI/UX Systems"].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-[10.5px] font-mono bg-white dark:bg-zinc-900 border border-zinc-250 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 shadow-2xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Footer & CTA */}
              <div className="pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                  Target: Graduates &amp; Final-Year Students
                </span>

                <Button
                  href="/contact?program=internship"
                  variant="primary"
                  size="md"
                  className="font-sans font-semibold text-xs uppercase tracking-wider h-11 px-6"
                  rightIcon={<ArrowUpRight className="w-4 h-4" />}
                >
                  Apply for Internship
                </Button>
              </div>
            </div>
          </article>

          {/* Card 2: In-Plant Training (IPT) */}
          <article
            id="inplant-training"
            className="group rounded-3xl border border-zinc-250 dark:border-zinc-800 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] dark:from-zinc-950 dark:to-[#0c0c0e] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-2xl hover:border-black dark:hover:border-zinc-400 transition-all duration-300"
          >
            {/* Top Media Header */}
            <div className="relative h-60 sm:h-64 w-full bg-black overflow-hidden">
              <img
                src="/assets/culture/culture-collab.jpg"
                alt="JAC MediaLand In-Plant Training (IPT)"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-white bg-black/80 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>SEMESTER BREAK TRACK</span>
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <span className="text-xs font-mono font-semibold tracking-wide bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-md">
                  5 TO 15 DAYS • INDUSTRIAL EXPOSURE
                </span>
                <span className="text-[11px] font-mono text-zinc-300">
                  COLLEGE BATCHES OPEN
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold">
                  <GraduationCap className="w-3.5 h-3.5 text-black dark:text-white" />
                  <span>COLLEGE &amp; POLYTECHNIC CURRICULUM</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-snug">
                  In-Plant Training (IPT) for College Students
                </h3>

                <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Short-term intensive industrial software training engineered for college semester vacations. Experience live development environments, production Git workflows, full-stack architectures, and hands-on mini-project execution.
                </p>

                {/* 3 Outcome Checkmarks */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2.5 text-xs font-sans text-zinc-800 dark:text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Live software development environment &amp; Git architecture exposure</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-sans text-zinc-800 dark:text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Hands-on guided mini-project with source code &amp; documentation</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-sans text-zinc-800 dark:text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Official University-Recognized IPT Certificate &amp; College OD Support</span>
                  </div>
                </div>

                {/* Track Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["Web Technologies", "Python & AI Basics", "Flutter Apps", "Cloud & Cyber Sec"].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-[10.5px] font-mono bg-white dark:bg-zinc-900 border border-zinc-250 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 shadow-2xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Footer & CTA */}
              <div className="pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                  Target: B.E., B.Tech, MCA, BCA &amp; Diploma
                </span>

                <Button
                  href="/contact?program=inplant-training"
                  variant="primary"
                  size="md"
                  className="font-sans font-semibold text-xs uppercase tracking-wider h-11 px-6"
                  rightIcon={<ArrowUpRight className="w-4 h-4" />}
                >
                  Apply for In-Plant Training
                </Button>
              </div>
            </div>
          </article>
        </div>

        {/* Institutional / College HOD Tie-Up Callout Strip */}
        <div className="mt-10 rounded-2xl border border-zinc-250 dark:border-zinc-800 bg-zinc-50/90 dark:bg-[#111113] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold">
              <Building2 className="w-3.5 h-3.5 text-black dark:text-white" />
              <span>COLLEGES, HODS &amp; PLACEMENT OFFICERS</span>
            </div>
            <h4 className="text-lg sm:text-xl font-heading font-bold text-black dark:text-white tracking-tight">
              Organizing bulk In-Plant Training or Industrial Visits for your department?
            </h4>
            <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
              We partner with engineering and arts colleges across South India for customized batch schedules, on-premise studio sessions, and official academic verification.
            </p>
          </div>

          <a
            href="/contact?program=inplant-training&type=institutional"
            className="inline-flex items-center justify-center h-11 px-6 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider border border-black dark:border-white bg-black dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shrink-0"
          >
            <span>Partner With Us</span>
            <ArrowRight className="w-3.5 h-3.5 ml-2" />
          </a>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 3. INTENSIVE BOOTCAMPS (FULL-STACK, UI/UX, MOBILE)                   */}
      {/* ==================================================================== */}
      <section
        id="bootcamps"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800"
      >
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>CAREER ACCELERATORS • BOOTCAMPS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.06] text-center">
            Hands-on bootcamps designed for
            <br />
            production readiness.
          </h2>
          <p className="text-sm sm:text-base font-sans text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed max-w-2xl mx-auto text-center">
            Intensive, sprint-based cohorts covering full-stack architecture, cross-platform mobile engineering, and design systems.
          </p>
        </div>

        {/* Symmetrical 3-Card Bootcamp Grid (100% Even Alignment) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {bootcamps.map((bootcamp) => {
            const Icon = bootcamp.icon;
            return (
              <article
                key={bootcamp.id}
                className="group relative rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] dark:from-zinc-950 dark:to-[#0c0c0e] p-7 sm:p-8 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-2xl hover:border-black dark:hover:border-zinc-400 transition-all duration-300 hover:-translate-y-1.5 h-full"
              >
                {/* Top Accent Line on Hover */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-black dark:bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  {/* Topline: Number + Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 dark:text-zinc-500 group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
                      {bootcamp.number}
                    </span>
                    <div className="w-11 h-11 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-black dark:text-white shadow-xs group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Cohort Tag & Duration */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {bootcamp.tag}
                    </span>
                    <span className="text-[10.5px] font-mono text-zinc-400 dark:text-zinc-500">
                      {bootcamp.duration}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-extrabold text-xl text-black dark:text-white tracking-tight leading-snug mb-3">
                    {bootcamp.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                    {bootcamp.description}
                  </p>
                </div>

                {/* Modules Chips + Explore Action */}
                <div className="mt-auto pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {bootcamp.modules.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-medium bg-white/90 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-250 dark:border-zinc-800 shadow-2xs"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/contact?program=${bootcamp.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-black dark:text-white group-hover:translate-x-1 transition-transform duration-300 shrink-0"
                  >
                    <span>Apply</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. SPECIALIZED PATHWAYS (AI, GROWTH, CREATIVE)                       */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>SPECIALIZED MODULES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.06] text-center">
            Targeted technical pathways.
          </h2>
          <p className="text-sm sm:text-base font-sans text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed max-w-2xl mx-auto text-center">
            Focused curriculum tracks designed for engineers and creators looking to master specific modern disciplines.
          </p>
        </div>

        {/* Symmetrical 3-Card Specialized Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SPECIALIZED_PROGRAMS.map((prog) => {
            const Icon = prog.icon;
            return (
              <article
                key={prog.id}
                className="group relative rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] dark:from-zinc-950 dark:to-[#0c0c0e] p-7 sm:p-8 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-2xl hover:border-black dark:hover:border-zinc-400 transition-all duration-300 hover:-translate-y-1.5 h-full"
              >
                {/* Top Accent Line on Hover */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-black dark:bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 dark:text-zinc-500 group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
                      {prog.number}
                    </span>
                    <div className="w-11 h-11 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-black dark:text-white shadow-xs group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-2">
                    {prog.category}
                  </span>

                  <h3 className="font-heading font-extrabold text-xl text-black dark:text-white tracking-tight leading-snug mb-3">
                    {prog.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                    {prog.description}
                  </p>
                </div>

                <div className="mt-auto pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {prog.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-medium bg-white/90 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-250 dark:border-zinc-800 shadow-2xs"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/contact?program=${prog.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-black dark:text-white group-hover:translate-x-1 transition-transform duration-300 shrink-0"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. FINAL ENROLLMENT & PARTNERSHIP CALL TO ACTION (CENTERED)          */}
      {/* ==================================================================== */}
      <section className="relative border-t border-zinc-200 dark:border-zinc-900 py-16 sm:py-24 bg-zinc-50/80 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>ENROLLMENT &amp; INSTITUTIONAL PARTNERSHIPS</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.08]">
              Ready to Accelerate Your
              <br />
              Tech Career?
            </h2>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Connect directly with our education leads for syllabus breakdowns, upcoming cohort dates, and institutional partnership models.
            </p>

            <div className="flex items-center justify-center pt-2">
              <Button
                href="/contact?intent=programs"
                variant="primary"
                size="lg"
                className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-8"
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
              >
                Submit Program Enquiry
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}