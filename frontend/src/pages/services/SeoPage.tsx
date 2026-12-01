import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import {
  Search,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  FileCode,
  Globe2,
  Gauge,
  Network,
  MessageCircle,
} from "lucide-react";

// ============================================================================
// 1. DATA: CORE CAPABILITIES (4 SPECIALIZED TIERS)
// ============================================================================
const CAPABILITIES = [
  {
    number: "01",
    title: "Technical SEO Audits",
    desc: "Exhaustive diagnostic auditing of site crawlability, indexation status, canonical paths, XML sitemaps, and server-level response headers.",
    icon: Network,
    tags: ["Crawl Diagnostics", "Indexation Logic", "Canonical Tags", "Robots.txt"],
  },
  {
    number: "02",
    title: "On-Page Semantic Optimization",
    desc: "Structuring page titles, meta descriptions, semantic heading tags, and content architecture to map directly to commercial search intent.",
    icon: FileCode,
    tags: ["Metadata Tuning", "Semantic Tags", "Internal Linking", "Content Hierarchy"],
  },
  {
    number: "03",
    title: "Keyword & Search Intent Analysis",
    desc: "Comprehensive research targeting high-value transactional and commercial queries your prospects use when evaluating solutions.",
    icon: Search,
    tags: ["Intent Modeling", "Competitor Gap", "Long-Tail Keywords", "Query Mapping"],
  },
  {
    number: "04",
    title: "Page Speed & Core Web Vitals",
    desc: "Refining resource loading, asset compression, and layout shifts to achieve green Core Web Vitals benchmarks favored by Google algorithms.",
    icon: Gauge,
    tags: ["LCP & CLS Optimization", "Asset Minification", "Edge Delivery", "Speed Benchmarks"],
  },
];

// ============================================================================
// 2. DATA: SEO PROCESS (4 STEPS)
// ============================================================================
const PROCESS_STEPS = [
  {
    step: "01",
    title: "Technical Discovery & Audit",
    desc: "Running deep crawler scans to identify indexing hurdles, broken internal links, duplicate content, and speed bottlenecks.",
  },
  {
    step: "02",
    title: "Keyword Intent Strategy",
    desc: "Pinpointing commercial search queries with high purchase intent and clustering them into structured URL target silos.",
  },
  {
    step: "03",
    title: "On-Page & Schema Execution",
    desc: "Refining HTML headers, meta copy, internal link graphs, and deploying structured JSON-LD rich snippet schema.",
  },
  {
    step: "04",
    title: "Rank Tracking & Optimization",
    desc: "Continuous monitoring through Google Search Console, keyword position tracking, and algorithm adaptation sprints.",
  },
];

// ============================================================================
// 3. DATA: DELIVERY STANDARDS (WHAT WE DELIVER)
// ============================================================================
const DELIVERY_STANDARDS = [
  "Comprehensive technical site audit with prioritized issue remediation roadmap",
  "Complete on-page optimization for title tags, meta descriptions, and header hierarchy",
  "Commercial keyword research and competitor organic search gap benchmarking",
  "Mobile indexation audit and Core Web Vitals performance refinement",
  "Structured JSON-LD schema markup for rich search engine result snippets",
  "Google Search Console setup with custom rank monitoring and performance reports",
];

// ============================================================================
// 4. DATA: TECH STACK BADGES
// ============================================================================
const TECH_STACK = [
  "Google Search Console",
  "Ahrefs",
  "Semrush",
  "Screaming Frog",
  "Schema.org",
  "PageSpeed Insights",
  "Google Analytics 4",
  "Lighthouse",
];

export function SeoPage() {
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
            <span className="text-black dark:text-white font-medium">Search Engine Optimization (SEO)</span>
          </nav>

          <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/90 dark:bg-zinc-900/90 text-[11px] font-mono uppercase tracking-widest text-zinc-700 dark:text-zinc-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Service &bull; DREAM ZONE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-black dark:text-white text-center">
              Search Engine Optimization (SEO)
            </h1>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed text-center">
              JAC MediaLand IT Solutions optimizes web platforms to capture sustainable, high-intent organic search traffic through technical indexing precision and content authority.
            </p>
          </div>
        </div>

        {/* Flagship High-Contrast Overview Card */}
        <div className="rounded-3xl border border-zinc-800/90 bg-black text-white p-7 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/[0.04] rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left: Optimization Methodology */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block font-semibold">
                OPTIMIZATION METHODOLOGY
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-white tracking-tight leading-tight">
                Sustainable Organic Visibility Built on Technical Fundamentals
              </h2>

              <p className="text-sm sm:text-base font-sans text-zinc-300 leading-relaxed">
                Effective SEO is not about temporary ranking tricks—it is about providing an optimized, fast, and clearly structured web experience that search engines can easily understand and users appreciate.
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
                  href="/contact?service=SEO"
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
                <span className="text-[11px] font-mono text-zinc-400 font-medium">SEO Standards</span>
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
              Top 3
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Target Keyword Rankings
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60">
            <div className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight">
              +140%
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Avg Organic Lift
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60">
            <div className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight">
              100%
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              White-Hat Practice
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60">
            <div className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight">
              Pass
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Core Web Vitals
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
              SPECIALIZED SEO TIERS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-black dark:text-white">
              SEO Capabilities
            </h2>
          </div>
          <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
            Every technical element is fine-tuned to satisfy search engine algorithm benchmarks
            and maximize organic click-through rates.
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
            SEARCH OPTIMIZATION PIPELINE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-black dark:text-white">
            How We Optimize Search Performance
          </h2>
          <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
            A methodical four-phase SEO framework built to systematically identify and conquer valuable search terms.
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
            <Globe2 className="w-5 h-5 text-black dark:text-white" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-700 dark:text-zinc-300 font-bold">
              SEO Diagnostics Ecosystem:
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
      {/* 6. CONVERSION CTA: TALK TO SEO LEAD                                  */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="rounded-3xl border border-zinc-250 dark:border-zinc-800 bg-black text-white p-8 sm:p-14 text-center space-y-6 overflow-hidden relative shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/10 text-[10.5px] font-mono uppercase tracking-widest text-zinc-300">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>COMMENCE SEARCH AUDIT</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight text-white leading-tight">
              Ready to claim high-intent organic rankings?
            </h2>

            <p className="text-base sm:text-lg font-sans text-zinc-400 leading-relaxed">
              Connect with our technical SEO leads to review crawl hurdles, uncover competitor
              ranking gaps, and chart a sustainable organic growth strategy.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              href="/contact?service=SEO"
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
