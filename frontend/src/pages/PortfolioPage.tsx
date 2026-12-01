import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "@/services/api";
import { Button } from "@/components/ui/Button";
import {
  Globe,
  Layers,
  ArrowDown,
  ArrowUpRight,
  ExternalLink,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  Folder,
  Sparkles,
} from "lucide-react";

// ============================================================================
// 1. DATA: PORTFOLIO PROJECTS (VERIFIED REGISTRY FROM JACMEDIALAND.COM)
// ============================================================================
export interface PortfolioProject {
  slug: string;
  title: string;
  industry: string;
  category: "development" | "logo" | "ux" | "brand" | "packaging";
  url: string;
  visual?: string;
  backgroundStyle?: React.CSSProperties;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  // Deployed Development Projects
  {
    slug: "gym",
    title: "Gym",
    industry: "Fitness",
    category: "development",
    url: "https://gym-ten-sandy.vercel.app/",
    backgroundStyle: {
      background:
        "radial-gradient(circle at 78% 18%, rgba(249, 115, 22, 0.45), transparent 28%), linear-gradient(145deg, #090909 0%, #1f1510 55%, #382113 100%)",
    },
  },
  {
    slug: "travel-agency",
    title: "Travel Agency",
    industry: "Travel",
    category: "development",
    url: "https://travel-agency-livid-delta.vercel.app/",
    backgroundStyle: {
      background:
        "radial-gradient(circle at 20% 20%, rgba(75, 180, 210, 0.45), transparent 28%), linear-gradient(145deg, #082331 0%, #174c5a 55%, #b06c38 100%)",
    },
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    industry: "Property",
    category: "development",
    url: "https://real-estate-delta-lake.vercel.app/",
    backgroundStyle: {
      background:
        "linear-gradient(125deg, rgba(255, 255, 255, 0.1), transparent 45%), linear-gradient(145deg, #101927 0%, #25354a 58%, #6c5846 100%)",
    },
  },
  {
    slug: "chartered-accountants",
    title: "Chartered Accountants",
    industry: "Professional services",
    category: "development",
    url: "https://chartered-accountant-website-opal.vercel.app/",
    backgroundStyle: {
      background:
        "radial-gradient(circle at 82% 22%, rgba(88, 138, 202, 0.4), transparent 28%), linear-gradient(145deg, #0a1424 0%, #142c4b 58%, #243d5a 100%)",
    },
  },

  // Logo Design Projects (Authentic local assets in /logos_opt/{1..14}.webp)
  {
    slug: "logo-1",
    title: "TM Brand Identity",
    industry: "Corporate",
    category: "logo",
    url: "/logos_opt/1.webp",
    visual: "/logos_opt/1.webp",
  },
  {
    slug: "logo-2",
    title: "Kidhev Logo",
    industry: "Healthcare",
    category: "logo",
    url: "/logos_opt/2.webp",
    visual: "/logos_opt/2.webp",
  },
  {
    slug: "logo-3",
    title: "Ww- Design",
    industry: "Creative",
    category: "logo",
    url: "/logos_opt/3.webp",
    visual: "/logos_opt/3.webp",
  },
  {
    slug: "logo-4",
    title: "GOTFYD Branding",
    industry: "Marketing",
    category: "logo",
    url: "/logos_opt/4.webp",
    visual: "/logos_opt/4.webp",
  },
  {
    slug: "logo-5",
    title: "Toilal ELE Logo",
    industry: "Industrial",
    category: "logo",
    url: "/logos_opt/5.webp",
    visual: "/logos_opt/5.webp",
  },
  {
    slug: "logo-6",
    title: "Uunet Wordmark",
    industry: "Technology",
    category: "logo",
    url: "/logos_opt/6.webp",
    visual: "/logos_opt/6.webp",
  },
  {
    slug: "logo-7",
    title: "HlGA Brand Identity",
    industry: "Media",
    category: "logo",
    url: "/logos_opt/7.webp",
    visual: "/logos_opt/7.webp",
  },
  {
    slug: "logo-8",
    title: "NM Monogram",
    industry: "Creative",
    category: "logo",
    url: "/logos_opt/8.webp",
    visual: "/logos_opt/8.webp",
  },
  {
    slug: "logo-9",
    title: "Level Up Learning",
    industry: "Education",
    category: "logo",
    url: "/logos_opt/9.webp",
    visual: "/logos_opt/9.webp",
  },
  {
    slug: "logo-10",
    title: "JAC Creative Brand",
    industry: "Services",
    category: "logo",
    url: "/logos_opt/10.webp",
    visual: "/logos_opt/10.webp",
  },
  {
    slug: "logo-11",
    title: "Lvel Design Logo",
    industry: "Wellness",
    category: "logo",
    url: "/logos_opt/11.webp",
    visual: "/logos_opt/11.webp",
  },
  {
    slug: "logo-12",
    title: "Corporate Emblem",
    industry: "Finance",
    category: "logo",
    url: "/logos_opt/12.webp",
    visual: "/logos_opt/12.webp",
  },
  {
    slug: "logo-13",
    title: "Upwork Identity",
    industry: "Technology",
    category: "logo",
    url: "/logos_opt/13.webp",
    visual: "/logos_opt/13.webp",
  },
  {
    slug: "logo-14",
    title: "VVM Traders",
    industry: "Agriculture",
    category: "logo",
    url: "/logos_opt/14.webp",
    visual: "/logos_opt/14.webp",
  },
];

// ============================================================================
// 2. CATEGORIES CONFIG
// ============================================================================
const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "development", label: "Development" },
  { id: "logo", label: "Logo Design" },
  { id: "ux", label: "UX / UI" },
  { id: "brand", label: "Brand Identity" },
  { id: "packaging", label: "Packaging" },
];

const cleanDomain = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

// ============================================================================
// MAIN COMPONENT: PORTFOLIO PAGE
// ============================================================================
export function PortfolioPage() {
  const [projects, setProjects] = useState<PortfolioProject[]>(PORTFOLIO_PROJECTS);
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    api
      .get("/portfolio")
      .then((res) => {
        if (res.data?.success && Array.isArray(res.data.items) && res.data.items.length > 0) {
          const dbProjects: PortfolioProject[] = res.data.items.map((item: any) => {
            const cat = String(item.category || "").toLowerCase();
            let mappedCat: PortfolioProject["category"] = "development";
            if (cat.includes("logo")) mappedCat = "logo";
            else if (cat.includes("ui") || cat.includes("ux")) mappedCat = "ux";
            else if (cat.includes("brand")) mappedCat = "brand";
            else if (cat.includes("pack")) mappedCat = "packaging";

            return {
              slug: item._id,
              title: item.title,
              industry: item.category,
              category: mappedCat,
              url: item.demoUrl || "https://service.jacmedialand.com/",
              visual: item.imageUrl || undefined,
              backgroundStyle: {
                background:
                  "radial-gradient(circle at 75% 20%, rgba(255, 255, 255, 0.14), transparent 35%), linear-gradient(145deg, #09090b 0%, #18181b 100%)",
              },
            };
          });
          setProjects(dbProjects);
        }
      })
      .catch(() => {});
  }, []);

  // Logo items array for modal lightbox cycling
  const logoProjects = projects.filter((p) => p.category === "logo");

  // Dynamic category counts
  const categoryWithCounts = CATEGORIES.map((cat) => ({
    ...cat,
    count:
      cat.id === "all"
        ? projects.length
        : projects.filter((p) => p.category === cat.id).length,
  }));

  const activeCategoryObj =
    categoryWithCounts.find((c) => c.id === activeCategory) || categoryWithCounts[0];

  // Filtered list
  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  // Lightbox keyboard controls: Escape, ArrowLeft, ArrowRight
  useEffect(() => {
    if (activeLightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActiveLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + logoProjects.length) % logoProjects.length
        );
      } else if (e.key === "ArrowRight") {
        setActiveLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % logoProjects.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLightboxIndex, logoProjects.length]);

  // Auto-scroll to #portfolio-work if navigated with hash
  useEffect(() => {
    if (window.location.hash === "#portfolio-work") {
      const timer = setTimeout(() => {
        const el = document.getElementById("portfolio-work");
        if (el) {
          const navHeight = 76;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navHeight;
          window.scrollTo({
            top: offsetPosition,
            behavior: "auto",
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleScrollToWork = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const el = document.getElementById("portfolio-work");
    if (el) {
      const navHeight = 76;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      window.history.pushState(null, "", "#portfolio-work");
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
      {/* 1. HERO SECTION: PORTFOLIO HERO & SUMMARY METRICS                    */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-12 sm:pb-16 border-b border-zinc-200 dark:border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Headline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>DEPLOYED PROJECTS • JAC MEDIALAND</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-black dark:text-white leading-[1.04]">
              Web experiences
              <br />
              <span className="text-zinc-400 dark:text-zinc-500">
                built and shipped.
              </span>
            </h1>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              Explore the live projects from our current deployment list. Filter by engineering, UI/UX, brand systems, and logo design.
            </p>

            <div className="pt-2">
              <Button
                href="#portfolio-work"
                onClick={handleScrollToWork}
                variant="primary"
                size="lg"
                className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-7 cursor-pointer"
                rightIcon={<ArrowDown className="w-4 h-4" />}
              >
                Explore the work
              </Button>
            </div>
          </div>

          {/* Right Summary Metrics Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
                <Globe className="w-5 h-5 text-black dark:text-white mb-4" />
                <div>
                  <strong className="text-3xl sm:text-4xl font-heading font-extrabold text-black dark:text-white">
                    {projects.length.toString().padStart(2, "0")}
                  </strong>
                  <span className="block text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
                    Projects Shown
                  </span>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
                <Sparkles className="w-5 h-5 text-black dark:text-white mb-4" />
                <div>
                  <strong className="text-3xl sm:text-4xl font-heading font-extrabold text-black dark:text-white">
                    06
                  </strong>
                  <span className="block text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
                    Industries Served
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 p-4 rounded-xl border border-zinc-200/60 dark:border-zinc-800/60 bg-zinc-50/40 dark:bg-zinc-900/30">
              Each project below is included directly from our verified deployment and brand design registry.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 2. PORTFOLIO WORK SECTION (#portfolio-work)                          */}
      {/* ==================================================================== */}
      <section id="portfolio-work" className="scroll-mt-20 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-24">
        {/* Sticky Filter Bar Shell */}
        <div className="sticky top-16 sm:top-20 z-30 mb-10 py-3.5 px-4 sm:px-6 rounded-2xl bg-white/80 dark:bg-black/80 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Browse Catalogue:
            </span>
            <strong className="text-xs font-heading font-bold text-black dark:text-white bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-full">
              {activeCategoryObj.count} projects
            </strong>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter portfolio projects">
            {categoryWithCounts.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-black text-white dark:bg-white dark:text-black shadow-sm"
                      : "bg-zinc-50 dark:bg-zinc-900/90 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-white/20 dark:bg-black/20"
                        : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {filteredProjects.map((project, idx) => {
              const isLogo = project.category === "logo";

              if (isLogo) {
                // LOGO DESIGN CARD (INTERACTIVE LIGHTBOX ON CLICK)
                return (
                  <article
                    key={project.slug}
                    onClick={() => {
                      const logoIdx = logoProjects.findIndex((p) => p.slug === project.slug);
                      if (logoIdx !== -1) setActiveLightboxIndex(logoIdx);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        const logoIdx = logoProjects.findIndex((p) => p.slug === project.slug);
                        if (logoIdx !== -1) setActiveLightboxIndex(logoIdx);
                      }
                    }}
                    className="group relative rounded-3xl border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-[#121214] flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-2xl hover:border-black dark:hover:border-zinc-400 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer h-full"
                    aria-label={`View ${project.title} logo design`}
                  >
                    {/* Media Container with clean background */}
                    <div className="relative h-[220px] w-full bg-white dark:bg-zinc-900/80 p-7 flex items-center justify-center overflow-hidden border-b border-zinc-100 dark:border-zinc-800/80">
                      <img
                        src={project.visual}
                        alt={project.title}
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-sm"
                        loading="lazy"
                      />
                      <span className="absolute top-4 right-4 text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Footer bar */}
                    <div className="p-5 flex items-center justify-between gap-4 bg-white dark:bg-[#121214]">
                      <div>
                        <h3 className="text-base font-heading font-bold text-black dark:text-white group-hover:text-black dark:group-hover:text-zinc-200 transition-colors">
                          {project.title}
                        </h3>
                        <span className="inline-block mt-1 text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                          Logo Design
                        </span>
                      </div>

                      <div className="w-9 h-9 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-black dark:text-white group-hover:scale-105 transition-transform duration-300">
                        <Eye className="w-4 h-4" />
                      </div>
                    </div>
                  </article>
                );
              }

              // DEVELOPMENT WEBSITE CARD (DIRECT LIVE LINK)
              return (
                <a
                  key={project.slug}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-3xl border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-[#121214] flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-2xl hover:border-black dark:hover:border-zinc-400 transition-all duration-300 hover:-translate-y-1.5 h-full"
                  aria-label={`View ${project.title} live website`}
                >
                  {/* Browser Preview Window */}
                  <div
                    className="relative h-[220px] w-full overflow-hidden flex items-center justify-center transition-all duration-300"
                    style={project.backgroundStyle}
                  >
                    {/* Top URL Pill */}
                    <div className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[10.5px] font-mono text-white group-hover:bg-black group-hover:border-white/40 transition-all duration-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{cleanDomain(project.url)}</span>
                    </div>

                    {/* Top Right Project Number */}
                    <span className="absolute top-3.5 right-4 z-10 text-xs font-mono font-bold text-white/60">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    {/* Bottom Overlay Info */}
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/95 via-black/50 to-transparent text-white transition-all duration-300 group-hover:pb-6">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-white/70">
                        Website for
                      </div>
                      <div className="text-xl font-heading font-extrabold tracking-tight text-white mt-0.5">
                        {project.industry}
                      </div>
                      <div className="text-[11px] font-sans text-white/60 mt-1">
                        developed by <strong className="text-white">JAC MediaLand</strong>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Footer */}
                  <div className="p-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-4 bg-white dark:bg-[#121214]">
                    <div>
                      <h3 className="text-base font-heading font-bold text-black dark:text-white group-hover:text-black dark:group-hover:text-zinc-200 transition-colors">
                        {project.title}
                      </h3>
                      <span className="inline-block mt-1 text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                        Development
                      </span>
                    </div>

                    <div className="w-9 h-9 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-black dark:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          /* EMPTY FILTER STATE (FOR UX/UI, PACKAGING, BRANDING IN DEVELOPMENT) */
          <div className="py-20 text-center rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#111113] p-10 max-w-xl mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center mx-auto text-black dark:text-white">
              <Folder className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              {activeCategoryObj.label}
            </div>
            <h3 className="text-xl font-heading font-bold text-black dark:text-white">
              Projects will be added soon.
            </h3>
            <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
              We're preparing selected case studies and live deployments for this category. Check back as our portfolio continues to expand.
            </p>
          </div>
        )}
      </section>

      {/* ==================================================================== */}
      {/* 3. CENTERED PROJECT CALL TO ACTION                                   */}
      {/* ==================================================================== */}
      <section className="relative border-t border-zinc-200 dark:border-zinc-900 py-16 sm:py-20 bg-zinc-50/80 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>YOUR PROJECT COULD BE NEXT</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.08]">
              Need work that looks good and solves the right problem?
            </h2>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Tell us what you're building, changing, or trying to grow. We'll help shape the right approach.
            </p>

            <div className="flex items-center justify-center pt-2">
              <Button
                href="/contact?service=Website%20Development"
                variant="primary"
                size="lg"
                className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-8"
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
              >
                Discuss your project
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. INTERACTIVE LIGHTBOX MODAL (LOGO PREVIEW GALLERY)                 */}
      {/* ==================================================================== */}
      {activeLightboxIndex !== null && logoProjects[activeLightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={() => setActiveLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Logo preview modal"
        >
          {/* Close button */}
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close preview"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Previous logo button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveLightboxIndex(
                (activeLightboxIndex - 1 + logoProjects.length) % logoProjects.length
              );
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Previous logo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next logo button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveLightboxIndex(
                (activeLightboxIndex + 1) % logoProjects.length
              );
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Next logo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Centered Modal Card */}
          <div
            className="max-w-lg w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 flex flex-col items-center space-y-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-64 sm:h-72 rounded-2xl bg-white flex items-center justify-center p-6 border border-zinc-100">
              <img
                src={logoProjects[activeLightboxIndex].visual}
                alt={logoProjects[activeLightboxIndex].title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="text-center space-y-1.5 w-full">
              <h3 className="text-2xl font-heading font-extrabold text-black dark:text-white">
                {logoProjects[activeLightboxIndex].title}
              </h3>
              <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                {logoProjects[activeLightboxIndex].industry} — Logo Design
              </p>
              <div className="pt-2 text-[11px] font-mono text-zinc-400">
                Logo {activeLightboxIndex + 1} of {logoProjects.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}