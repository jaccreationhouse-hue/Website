import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import {
  Globe,
  Code,
  Laptop,
  Layers,
  ShoppingBag,
  Zap,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Cpu,
  Sparkles,
  Server,
  Terminal,
  MessageCircle,
} from "lucide-react";

// ============================================================================
// 1. DATA: CORE CAPABILITIES (4 SPECIALIZED TIERS)
// ============================================================================
const CAPABILITIES = [
  {
    number: "01",
    title: "Corporate & Business Websites",
    desc: "Clean, professional, and brand-aligned corporate websites engineered to present your organization with clarity, authority, and high search credibility.",
    icon: Laptop,
    tags: ["Next.js", "Tailwind CSS", "Headless CMS", "Enterprise SEO"],
  },
  {
    number: "02",
    title: "Custom Web Applications",
    desc: "Functional web platforms built to streamline operations, manage complex business workflows, and handle customer data securely with zero compromise.",
    icon: Layers,
    tags: ["React & TypeScript", "Node.js & Express", "PostgreSQL", "REST & GraphQL"],
  },
  {
    number: "03",
    title: "E-Commerce Platforms",
    desc: "Reliable online store architectures featuring intuitive product catalogs, secure checkout flows, real-time inventory sync, and multi-currency payment gateways.",
    icon: ShoppingBag,
    tags: ["Stripe & Razorpay", "Inventory Management", "Custom Cart", "High Security"],
  },
  {
    number: "04",
    title: "Performance & Responsive Optimization",
    desc: "Sub-second page load speeds, mobile-first responsiveness, and clean code architectures tested across major modern browsers and devices.",
    icon: Zap,
    tags: ["Core Web Vitals", "99+ Lighthouse", "Edge Caching", "Asset Compression"],
  },
];

// ============================================================================
// 2. DATA: ENGINEERING PROCESS (4 STEPS)
// ============================================================================
const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Architecture",
    desc: "We analyze your audience, technical goals, and system requirements to formulate a comprehensive sitemap, tech stack, and wireframe blueprint.",
  },
  {
    step: "02",
    title: "UI/UX & Interactive Design",
    desc: "Designing responsive layouts, interactive design systems, and visual micro-interactions in Figma with continuous stakeholder alignment.",
  },
  {
    step: "03",
    title: "Full-Stack Development",
    desc: "Clean, modular code built with modern frameworks, rigorous component testing, server-side rendering, and secure API integrations.",
  },
  {
    step: "04",
    title: "Quality Assurance & Launch",
    desc: "Cross-browser testing, Core Web Vitals audit, automated backup setup, SSL security validation, and deployment to high-availability CDN edges.",
  },
];

// ============================================================================
// 3. DATA: DELIVERY STANDARDS (WHAT WE DELIVER)
// ============================================================================
const DELIVERY_STANDARDS = [
  "Responsive layout flawlessly adapted across mobile, tablet, and ultra-wide screens",
  "SEO-friendly semantic HTML structure, dynamic OpenGraph, and JSON-LD schema metadata",
  "Sub-second page load times with Core Web Vitals optimization and asset compression",
  "Strict form security, CSRF protection, and zero-compromise input validation",
  "Scalable cloud deployment on Vercel, AWS, or Docker containers with SSL encryption",
  "Clean code handoff, comprehensive documentation, and post-launch maintenance SLA",
];

// ============================================================================
// 4. DATA: TECH STACK BADGES
// ============================================================================
const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Vercel",
  "Docker",
  "Figma",
  "REST APIs",
];

export function WebsiteDevPage() {
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 76;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <div className="relative pt-20 sm:pt-24 pb-20 font-sans bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-200 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-35 dark:opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      {/* ==================================================================== */}
      {/* 1. HERO SECTION & FLAGSHIP OVERVIEW CARD                            */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-12 sm:pb-16 space-y-8 sm:space-y-10">
        {/* Breadcrumb & Header Title */}
        <div className="space-y-4 flex flex-col items-center text-center">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <Link to="/" className="hover:text-black dark:hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <Link to="/services" className="hover:text-black dark:hover:text-white transition-colors">
              Services
            </Link>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <span className="text-black dark:text-white font-medium">Website Development</span>
          </nav>

          <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/90 dark:bg-zinc-900/90 text-[11px] font-mono uppercase tracking-widest text-zinc-700 dark:text-zinc-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Service &bull; DREAM ZONE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-black dark:text-white text-center">
              Website Development
            </h1>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed text-center">
              JAC MediaLand IT Solutions designs and develops secure, responsive, and conversion-engineered websites. We combine aesthetic precision with clean code architectures tested for long-term scalability.
            </p>
          </div>
        </div>

        {/* Flagship High-Contrast Overview Card */}
        <div className="rounded-3xl border border-zinc-800/90 bg-black text-white p-7 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/[0.04] rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left: Engineering Approach */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block font-semibold">
                ENGINEERING APPROACH
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-white tracking-tight leading-tight">
                Modern Web Architectures Built for Business Stability
              </h2>

              <p className="text-sm sm:text-base font-sans text-zinc-300 leading-relaxed">
                A website is the central pillar of a modern organization&apos;s digital identity. We focus on creating web platforms that deliver not only compelling visual presentation but also rigorous code quality, high performance, and simple maintainability.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://wa.me/917338891367"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-sans font-semibold uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Discuss on WhatsApp
                </a>
                <Button
                  href="/contact?service=Website%20Development"
                  variant="whiteOutline"
                  size="md"
                  className="font-sans font-semibold text-xs uppercase tracking-wider h-[42px] px-6 rounded-xl"
                  rightIcon={<ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />}
                >
                  Send Enquiry
                </Button>
              </div>
            </div>

            {/* Right: Key Features Box */}
            <div className="lg:col-span-5 bg-zinc-950/80 border border-zinc-800/90 rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-xs font-mono uppercase tracking-widest text-white font-bold">
                  KEY FEATURES
                </span>
                <span className="text-[11px] font-mono text-zinc-400 font-medium">Production Standards</span>
              </div>

              <ul className="space-y-3" role="list">
                {DELIVERY_STANDARDS.slice(0, 5).map((standard, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-sans text-zinc-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{standard}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Hero Quick Metric Bar */}
        <div className="pt-2 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60">
            <div className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight">
              &lt;1.2s
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Avg Page Load
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60">
            <div className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight">
              100%
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Responsive Coverage
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60">
            <div className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight">
              99+
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Lighthouse Score
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60">
            <div className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight">
              24/7
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Uptime Architecture
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 3. CAPABILITIES GRID: 4 SPECIALIZED PILLARS                          */}
      {/* ==================================================================== */}
      <section id="capabilities" className="scroll-mt-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              SPECIALIZED SERVICE TIERS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-black dark:text-white">
              Development Capabilities
            </h2>
          </div>
          <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
            Every project is tailored with modern architectures, clean component design,
            and complete operational security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article
                key={cap.number}
                className="group relative rounded-3xl border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-[#121214] p-7 sm:p-9 flex flex-col justify-between hover:border-black dark:hover:border-zinc-400 transition-all duration-300 hover:-translate-y-1 shadow-xs hover:shadow-xl"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-black dark:text-white group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 text-black dark:text-white" />
                    </div>
                    <span className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500">
                      {cap.number}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-black dark:text-white group-hover:text-black dark:group-hover:text-zinc-100 transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-zinc-100 dark:border-zinc-850 flex flex-wrap items-center gap-2">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200/80 dark:border-zinc-800/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. PROCESS WORKFLOW (4 ARCHITECTURAL PHASES)                         */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            ENGINEERING WORKFLOW
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-black dark:text-white">
            How We Ship Web Platforms
          </h2>
          <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
            A transparent four-phase delivery framework designed for predictability, zero downtime, and high quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.step}
              className="p-6 sm:p-7 rounded-2xl border border-zinc-250 dark:border-zinc-850 bg-zinc-50/60 dark:bg-zinc-950/80 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-2xl font-heading font-extrabold text-zinc-400 dark:text-zinc-600">
                  {step.step}
                </span>
                <h3 className="text-lg font-heading font-bold text-black dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. TECH STACK BADGES BANNER                                          */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl border border-zinc-250 dark:border-zinc-850 bg-zinc-50/40 dark:bg-zinc-900/30">
          <div className="flex items-center gap-3">
            <Server className="w-5 h-5 text-black dark:text-white" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-700 dark:text-zinc-300 font-bold">
              Production Tech Stack:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 6. CONVERSION CTA: TALK TO ENGINEERING                               */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="rounded-3xl border border-zinc-250 dark:border-zinc-800 bg-black text-white p-8 sm:p-14 text-center space-y-6 overflow-hidden relative shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/10 text-[10.5px] font-mono uppercase tracking-widest text-zinc-300">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>COMMENCE YOUR PROJECT</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white leading-tight">
              Ready to architect your modern web presence?
            </h2>

            <p className="text-base sm:text-lg font-sans text-zinc-400 leading-relaxed">
              Connect with our senior engineering team to scope your technical requirements,
              timeline, and delivery roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              href="/contact?service=Website%20Development"
              size="lg"
              className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-8 bg-white text-black border border-white hover:bg-zinc-200 hover:text-black dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:border-white transition-colors"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Start a Conversation
            </Button>
            <Button
              href="/portfolio"
              variant="whiteOutline"
              size="lg"
              className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-8"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              View Deployed Work
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
