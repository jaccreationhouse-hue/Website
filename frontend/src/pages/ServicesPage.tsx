import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "@/services/api";
import { Button } from "@/components/ui/Button";
import { FadeInView, SpotlightCard } from "@/components/animations/MotionPrimitives";
import {
  Globe,
  Smartphone,
  Palette,
  Megaphone,
  Search,
  Share2,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

// ============================================================================
// 1. DATA: 7 AUTHENTIC SERVICES (JAC MEDIALAND IT SOLUTIONS)
// ============================================================================
interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  path: string;
  capabilities: string[];
  icon: React.ElementType;
  featured?: boolean;
}

const CORE_SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Website Development",
    subtitle: "Fast, modern, conversion-ready websites",
    tagline: "Built to perform and convert.",
    description:
      "We engineer responsive corporate websites and web platforms that combine clear storytelling, dependable architecture, and fast performance.",
    path: "/services/website-development",
    capabilities: ["Corporate Web", "E-Commerce", "Performance"],
    icon: Globe,
  },
  {
    number: "02",
    title: "Mobile App Development",
    subtitle: "Mobile and web applications",
    tagline: "From idea to useful product.",
    description:
      "We design and build dependable iOS and Android applications that solve customer problems and support scalable business growth.",
    path: "/services/mobile-app-development",
    capabilities: ["iOS & Android", "Cross-Platform", "Cloud APIs"],
    icon: Smartphone,
  },
  {
    number: "03",
    title: "UI / UX Design",
    subtitle: "User-centered digital experiences",
    tagline: "Clear, intuitive, and useful.",
    description:
      "We turn complex product ideas into intuitive interfaces and frictionless user journeys that feel effortless to navigate.",
    path: "/services/ui-ux-design",
    capabilities: ["UX Research", "UI Architecture", "Prototypes"],
    icon: Palette,
  },
  {
    number: "04",
    title: "Digital Marketing",
    subtitle: "Campaigns that connect and convert",
    tagline: "Smart strategy. Real outcomes.",
    description:
      "We create focused digital campaigns that strengthen visibility, generate qualified leads, and support sustainable business growth.",
    path: "/services/digital-marketing",
    capabilities: ["Paid Campaigns", "Lead Funnels", "Analytics"],
    icon: Megaphone,
  },
  {
    number: "05",
    title: "SEO Marketing",
    subtitle: "Search visibility and organic growth",
    tagline: "Get found by the right audience.",
    description:
      "We improve search ranking with research-led content, strict technical optimization, and measurable organic growth strategies.",
    path: "/services/seo",
    capabilities: ["Technical SEO", "Keyword Strategy", "Web Vitals"],
    icon: Search,
  },
  {
    number: "06",
    title: "Social Media Management",
    subtitle: "Content, community, and brand growth",
    tagline: "Stay relevant. Build real connection.",
    description:
      "We plan content, manage conversations, and grow communities so your brand stays active, consistent, and memorable.",
    path: "/services/social-media-management",
    capabilities: ["Content Sprints", "Community Growth", "Reporting"],
    icon: Share2,
  },
];

// ============================================================================
// MAIN COMPONENT: SERVICES PAGE
// ============================================================================
const SLUG_ICON_MAP: Record<string, React.ElementType> = {
  "website-development": Globe,
  "mobile-app-development": Smartphone,
  "ui-ux-design": Palette,
  "digital-marketing": Megaphone,
  seo: Search,
  "social-media-management": Share2,
};

export function ServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>(CORE_SERVICES);

  useEffect(() => {
    api
      .get("/services")
      .then((res) => {
        if (res.data?.success && Array.isArray(res.data.services) && res.data.services.length > 0) {
          setServices(
            res.data.services.map((s: any, idx: number) => ({
              number: String(idx + 1).padStart(2, "0"),
              title: s.title,
              subtitle: s.shortDescription,
              tagline: s.title,
              description: s.fullDescription || s.shortDescription,
              path: `/services/${s.slug}`,
              capabilities: Array.isArray(s.features) ? s.features.slice(0, 3) : [],
              icon: SLUG_ICON_MAP[s.slug] || Sparkles,
            }))
          );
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
      {/* 1. HERO SECTION: EDITORIAL HEADLINE + SUMMARY BENTO                  */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Hero Headline & Action */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>OUR EXPERTISE • JAC MEDIALAND</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-black dark:text-white leading-[1.04]">
              A structured digital team for{" "}
              <span className="text-zinc-400 dark:text-zinc-500">
                every stage of growth.
              </span>
            </h1>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              Strategy, design, engineering, and marketing working together to move your business from idea to measurable production impact.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-7"
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
              >
                Discuss Your Project
              </Button>
              <a
                href="#service-catalogue"
                className="inline-flex items-center justify-center h-12 px-6 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right Column: Hero Summary Bento Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] dark:from-zinc-950 dark:to-[#0c0c0e] overflow-hidden shadow-lg">
              {/* Top Banner */}
              <div className="p-6 sm:p-7 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/50">
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-500 dark:text-zinc-400 block mb-1.5">
                  ONE CONNECTED TEAM
                </span>
                <p className="text-sm font-sans text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  Clear ownership from first conversation through launch and ongoing 24/7 technical operations.
                </p>
              </div>

              {/* 2x2 Bento Metric Grid */}
              <div className="grid grid-cols-2 divide-x divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
                <div className="p-6 flex flex-col justify-between min-h-[100px]">
                  <strong className="font-heading font-extrabold text-3xl sm:text-4xl text-black dark:text-white leading-none">
                    06
                  </strong>
                  <span className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-2 font-medium">
                    Core disciplines
                  </span>
                </div>
                <div className="p-6 flex flex-col justify-between min-h-[100px]">
                  <strong className="font-heading font-extrabold text-3xl sm:text-4xl text-black dark:text-white leading-none">
                    01
                  </strong>
                  <span className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-2 font-medium">
                    Unified partner
                  </span>
                </div>
                <div className="p-6 flex flex-col justify-between min-h-[100px]">
                  <strong className="font-heading font-extrabold text-3xl sm:text-4xl text-black dark:text-white leading-none">
                    360°
                  </strong>
                  <span className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-2 font-medium">
                    Full-cycle delivery
                  </span>
                </div>
                <div className="p-6 flex flex-col justify-between min-h-[100px]">
                  <strong className="font-heading font-extrabold text-3xl sm:text-4xl text-black dark:text-white leading-none">
                    24/7
                  </strong>
                  <span className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-2 font-medium">
                    Project visibility
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 2. SERVICE CATALOGUE SECTION: BENTO / SYSTEM GRID                    */}
      {/* ==================================================================== */}
      <section
        id="service-catalogue"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800"
      >
        {/* Section Heading */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>HOW WE HELP • DISCIPLINE ROSTER</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.06]">
            Specialists where you need them.
            <br />
            One system around them.
          </h2>
          <p className="text-sm sm:text-base font-sans text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed">
            Select a focused service or combine capabilities into one clear growth roadmap.
          </p>
        </div>

        {/* Symmetrical 6-Service Grid (Even 2x3 Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {services.map((s, idx) => {
            const Icon = s.icon;
            return (
              <FadeInView key={s.number} delay={idx * 0.06} className="h-full">
                <SpotlightCard className="h-full rounded-3xl">
                  <article className="group relative rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] dark:from-zinc-950 dark:to-[#0c0c0e] p-7 sm:p-8 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-2xl hover:border-black dark:hover:border-zinc-400 transition-all duration-300 hover:-translate-y-1.5 h-full">
                {/* Top Accent Line on Hover */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-black dark:bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  {/* Card Topline: Step Number + Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 dark:text-zinc-500 group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
                      {s.number}
                    </span>
                    <div className="w-11 h-11 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-black dark:text-white shadow-xs group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Tagline */}
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-2">
                    {s.tagline}
                  </span>

                  {/* Title */}
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-black dark:text-white tracking-tight leading-snug mb-3">
                    {s.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                    {s.description}
                  </p>
                </div>

                {/* Capabilities Chips + Link */}
                <div className="mt-auto pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {s.capabilities.map((c) => (
                      <span
                        key={c}
                        className="px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-medium bg-white/90 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-250 dark:border-zinc-800 shadow-2xs"
                      >
                        {c}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={s.path}
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-black dark:text-white group-hover:translate-x-1 transition-transform duration-300 shrink-0"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
                </SpotlightCard>
              </FadeInView>
            );
          })}
        </div>

        {/* Additional Discipline: Graphic Design & Creative Systems */}
        <div className="mt-8 p-6 sm:p-7 rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] dark:from-zinc-950 dark:to-[#0c0c0e] flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-xs hover:border-black dark:hover:border-zinc-400 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-black dark:text-white shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-0.5">
                CREATIVE SYSTEMS • BRAND IDENTITY
              </span>
              <h4 className="font-heading font-extrabold text-base sm:text-lg text-black dark:text-white tracking-tight">
                Looking for Graphic Design &amp; Brand Systems?
              </h4>
              <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 mt-1">
                We craft visual identities, vector typography, multi-channel marketing assets, and brand design packages.
              </p>
            </div>
          </div>
          <Link
            to="/services/other-services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
          >
            <span>Explore Creative Systems</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 3. CONSULTATION / CUSTOM SOLUTION BANNER                             */}
      {/* ==================================================================== */}
      <section className="relative border-t border-zinc-200 dark:border-zinc-900 py-16 sm:py-24 bg-zinc-50/80 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>NOT SURE WHERE TO START?</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.08]">
              Tell us the outcome you need.
              <br />
              We&apos;ll shape the right service mix.
            </h2>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Connect directly with our engineering and strategy leadership. We provide upfront technical scoping, architectural feasibility, and tailored capability bundles.
            </p>

            <div className="flex items-center justify-center pt-2">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-8"
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
              >
                Start a Conversation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
