import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import {
  Sparkles,
  CheckCircle2,
  Building2,
  Car,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Award,
} from "lucide-react";

// ============================================================================
// 1. DATA: OTHER SERVICES / UPCOMING VENTURES (EXACT CONTENT FROM JACMEDIALAND.COM/MORE)
// ============================================================================
interface VentureItem {
  id: string;
  name: string;
  category: string;
  tag: string;
  logo: string;
  description: string;
  highlights: string[];
  status: string;
  enquirySlug: string;
}

const VENTURES: VentureItem[] = [
  {
    id: "jac-construction",
    name: "JAC Construction",
    category: "Construction & Civil Contracting",
    tag: "Construction",
    logo: "/assets/other-services/jac-construction-logo.png",
    description:
      "Pioneering modern building development, civil engineering, and architectural contracting. We craft custom premium residences and commercial projects with structural excellence and refined finishes.",
    highlights: [
      "Custom Residential & Commercial Build",
      "Eco-Friendly Engineering & Design",
      "End-to-End Contracting Services",
    ],
    status: "Coming Soon",
    enquirySlug: "JAC Construction",
  },
  {
    id: "jac-cars",
    name: "JAC Cars",
    category: "Premium Automotive & Detailing",
    tag: "Automotive",
    logo: "/assets/other-services/jac-cars-logo.png",
    description:
      "Providing premium certified pre-owned vehicles, luxury car detailing, protective ceramic coatings, and high-end automotive modifications with strict quality assurance.",
    highlights: [
      "Custom Detailing & PPF Solutions",
      "Certified Pre-Owned Vehicle Sales",
      "Premium Event & Corporate Rentals",
    ],
    status: "Coming Soon",
    enquirySlug: "JAC Cars",
  },
];

// ============================================================================
// MAIN COMPONENT: OTHER SERVICES PAGE
// ============================================================================
export function OtherServicesPage() {
  return (
    <div className="relative pt-20 sm:pt-24 pb-24 font-sans bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-200 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-35 dark:opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      {/* ==================================================================== */}
      {/* 1. HERO SECTION: EDITORIAL BANNER                                    */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-12 sm:pb-16 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-300 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 text-[11px] font-mono uppercase tracking-widest font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Coming Soon • Upcoming Ventures</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-black dark:text-white leading-[1.04]">
            Our Other Services
          </h1>

          <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Expanding our commitment to quality across construction, interior systems, and premium automotive experiences. Explore our upcoming ventures.
          </p>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 2. VENTURES SHOWCASE (JAC CONSTRUCTION & JAC CARS)                   */}
      {/* ==================================================================== */}
      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {VENTURES.map((venture) => (
            <article
              key={venture.id}
              className="group relative rounded-3xl border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-[#121214] p-8 sm:p-10 flex flex-col justify-between shadow-xs hover:shadow-2xl hover:border-black dark:hover:border-zinc-400 transition-all duration-300 hover:-translate-y-1.5 h-full overflow-hidden"
            >
              {/* Top Accent Line on Hover */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-black dark:bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div>
                {/* Top Header: Logo + Category Badge */}
                <div className="flex items-center justify-between gap-4 mb-7">
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2.5 flex items-center justify-center overflow-hidden shadow-xs group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={venture.logo}
                      alt={venture.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <span className="px-3 py-1 rounded-full text-[10.5px] font-mono font-bold uppercase tracking-wider bg-amber-100/90 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60">
                    {venture.tag}
                  </span>
                </div>

                {/* Venture Title */}
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-snug mb-3">
                  {venture.name}
                </h2>

                {/* Description */}
                <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {venture.description}
                </p>

                {/* Highlights List */}
                <ul className="space-y-3 mb-8 pt-2 border-t border-zinc-150 dark:border-zinc-800/80">
                  {venture.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 text-xs sm:text-sm font-sans font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Action Pill */}
              <div className="pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-4">
                <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Launching Q3 2026</span>
                </span>

                <Link
                  to={`/contact?service=${encodeURIComponent(venture.enquirySlug)}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-black dark:text-white text-xs font-sans font-semibold uppercase tracking-wider hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:border-black dark:hover:border-white transition-all shadow-2xs"
                >
                  <span>Early Enquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 3. CENTERED CLOSING CALL TO ACTION                                   */}
      {/* ==================================================================== */}
      <section className="relative border-t border-zinc-200 dark:border-zinc-900 py-16 sm:py-20 bg-zinc-50/80 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>EARLY PARTNERSHIPS &amp; ENQUIRIES</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight leading-[1.08]">
              Interested in our upcoming ventures?
            </h2>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
              We welcome early consultations, contracting partnerships, and automotive enquiries ahead of our public expansion launch.
            </p>

            <div className="flex items-center justify-center pt-2">
              <Button
                href="/contact?service=Other%20Services"
                variant="primary"
                size="lg"
                className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-8"
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
              >
                Enquire With JAC Leadership
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}