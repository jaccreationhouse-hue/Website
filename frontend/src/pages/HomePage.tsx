import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import {
  BlurText,
  CountUpNumber,
  FadeInView,
  FloatCard,
  MagneticWrapper,
  SpotlightCard,
  TiltSpotlightCard,
} from "@/components/animations/MotionPrimitives";
import {
  ArrowUpRight,
  ExternalLink,
  ChevronRight,
  Code2,
  Smartphone,
  Palette,
  Search,
  Sparkles,
  Layers,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  Award,
  Clock,
  Headphones,
  Check,
  Share2,
  Wind,
  DollarSign,
  Droplet,
  Wrench,
  BookOpen,
  Heart,
  Shield,
  Truck,
  Folder,
  Mail,
  Video,
  Users,
  Home,
  ShoppingBag,
  MessageSquare,
  Globe,
  Medal,
  Map,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company.data";

const SERVICES_DISCIPLINES = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Custom responsive websites, enterprise web apps, and corporate platforms built for speed, security, and scalability.",
    href: "/services/website-development",
    icon: Code2,
    deliverables: [
      "Custom Full-Stack Architecture",
      "Sub-Second Global Performance",
      "Enterprise Headless CMS & APIs",
    ],
    tags: ["React 18", "Next.js", "TypeScript", "REST APIs"],
  },
  {
    number: "02",
    title: "Mobile App Development",
    description:
      "Cross-platform and native iOS and Android apps engineered for smooth journeys, fluid gestures, and offline sync.",
    href: "/services/mobile-app-development",
    icon: Smartphone,
    deliverables: [
      "Cross-Platform iOS & Android",
      "60 FPS Native Touch Interactions",
      "Real-Time Push & Offline State",
    ],
    tags: ["iOS", "Android", "React Native", "Offline Sync"],
  },
  {
    number: "03",
    title: "UI/UX Design Systems",
    description:
      "User-centered interface design, wireframing, high-fidelity prototypes, and cohesive Figma production design systems.",
    href: "/services/ui-ux-design",
    icon: Palette,
    deliverables: [
      "UI Architecture & UX Flow Mapping",
      "Interactive High-Fidelity Prototypes",
      "Design Systems & Token Libraries",
    ],
    tags: ["Figma", "Design Tokens", "Wireframing", "Interaction UX"],
  },
  {
    number: "04",
    title: "Search Engine Optimization",
    description:
      "Technical SEO, on-page optimization, schema architecture, and search visibility designed for organic dominance.",
    href: "/services/seo",
    icon: Search,
    deliverables: [
      "100/100 Core Web Vitals Auditing",
      "Schema Markup & Crawlability",
      "High-Intent Keyword Indexing",
    ],
    tags: ["Technical SEO", "Core Web Vitals", "Schema", "Page Speed"],
  },
  {
    number: "05",
    title: "Digital Marketing & Growth",
    description:
      "Strategic performance advertising, conversion funnels, and audience targeting to expand brand reach and qualified leads.",
    href: "/services/digital-marketing",
    icon: Sparkles,
    deliverables: [
      "Targeted Multi-Channel Campaigns",
      "Lead Generation & Funnel Strategy",
      "Attribution & ROI Performance",
    ],
    tags: ["Omnichannel", "Ad Campaigns", "Conversion", "Analytics"],
  },
  {
    number: "06",
    title: "Social Media Management",
    description:
      "End-to-end social media strategy, content planning, audience engagement, and brand reputation across major networks.",
    href: "/services/social-media-management",
    icon: Share2,
    deliverables: [
      "Editorial Content & Asset Planning",
      "Community Building & Engagement",
      "Brand Consistency & Metrics Review",
    ],
    tags: ["Content Strategy", "Brand Identity", "Engagement", "Social ROI"],
  },
];

const INDUSTRIES_LIST = [
  {
    id: "agriculture",
    name: "Agriculture",
    category: "Solutions & Tech",
    icon: Wind,
  },
  {
    id: "bank",
    name: "Bank",
    category: "Solutions & Tech",
    icon: DollarSign,
  },
  {
    id: "chemical",
    name: "Chemical",
    category: "Solutions & Tech",
    icon: Droplet,
  },
  {
    id: "construction",
    name: "Construction",
    category: "Solutions & Tech",
    icon: Wrench,
  },
  {
    id: "education",
    name: "Education",
    category: "Solutions & Tech",
    icon: BookOpen,
  },
  {
    id: "healthcare",
    name: "Healthcare",
    category: "Solutions & Tech",
    icon: Heart,
  },
  {
    id: "security",
    name: "Security",
    category: "Solutions & Tech",
    icon: Shield,
  },
  {
    id: "logistics",
    name: "Logistics",
    category: "Solutions & Tech",
    icon: Truck,
  },
  {
    id: "media",
    name: "Media",
    category: "Solutions & Tech",
    icon: Video,
  },
  {
    id: "ngos",
    name: "NGOs",
    category: "Solutions & Tech",
    icon: Users,
  },
  {
    id: "real-estate",
    name: "Real Estate",
    category: "Solutions & Tech",
    icon: Home,
  },
  {
    id: "retail-business",
    name: "Retail Business",
    category: "Solutions & Tech",
    icon: ShoppingBag,
  },
  {
    id: "social-network",
    name: "Social Network",
    category: "Solutions & Tech",
    icon: MessageSquare,
  },
  {
    id: "space",
    name: "Space",
    category: "Solutions & Tech",
    icon: Globe,
  },
  {
    id: "sports",
    name: "Sports",
    category: "Solutions & Tech",
    icon: Medal,
  },
  {
    id: "tourism",
    name: "Tourism",
    category: "Solutions & Tech",
    icon: Map,
  },
];

const CLIENT_LOGOS_ROW1 = [
  { name: "GØTFYD", src: "/assets/clients/gotfyd.png" },
  { name: "Looping & Tulle", src: "/assets/clients/loping.png" },
  { name: "MAMA'S Coffee", src: "/assets/clients/mamas-coffee.png" },
  { name: "Rana", src: "/assets/clients/rana.png" },
  { name: "NIIT", src: "/assets/clients/niit.png" },
  { name: "LevelUp", src: "/assets/clients/levelup.png" },
  { name: "JAC Auto", src: "/assets/clients/jac-auto.png" },
  { name: "Fiverr", src: "/assets/clients/fiverr.png" },
];

const CLIENT_LOGOS_ROW2 = [
  { name: "Thejas", src: "/assets/clients/thejas.png" },
  { name: "VVM Traders", src: "/assets/clients/vvm-traders.png" },
  { name: "Upwork", src: "/assets/clients/upwork.png" },
  { name: "Shopify", src: "/assets/clients/shopify.png" },
  { name: "Fiverr", src: "/assets/clients/fiverr.png" },
  { name: "JAC Auto", src: "/assets/clients/jac-auto.png" },
  { name: "LevelUp", src: "/assets/clients/levelup.png" },
  { name: "NIIT", src: "/assets/clients/niit.png" },
];

export function HomePage() {
  const [activeIndustry, setActiveIndustry] = React.useState<number>(2);
  return (
    <div className="relative pt-16 sm:pt-20 pb-20 overflow-hidden font-sans bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-200 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-35 dark:opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      {/* ==================================================================== */}
      {/* 1. CINEMATIC CENTERED HERO SECTION WITH LUXURY 3D DIGITAL BACKDROP   */}
      {/* ==================================================================== */}
      <section className="relative min-h-[70vh] sm:min-h-[78vh] flex flex-col justify-center items-center overflow-hidden pt-12 sm:pt-20 pb-20 sm:pb-28">
        {/* Layer 1: Luxury Monochromatic 3D Digital Wave Sculpture */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/assets/hero/hero-sculpture.jpg"
            alt="JAC MediaLand Digital Innovation Sculpture"
            className="w-full h-full object-cover object-center scale-100 transition-transform duration-1000 grayscale contrast-115 brightness-100 dark:brightness-90 opacity-40 dark:opacity-75 mix-blend-multiply dark:mix-blend-normal"
          />

          {/* Smooth Gradients for Maximum Contrast & Clear Visibility */}
          {/* Dark Mode: Soft top/bottom fade into background */}
          <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
          <div className="hidden dark:block absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.7)_85%)]" />

          {/* Light Mode: Gentle white top/bottom gradient so chrome waves are clean and visible */}
          <div className="dark:hidden absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/90" />
          <div className="dark:hidden absolute inset-0 [background:radial-gradient(ellipse_at_center,rgba(255,255,255,0.55)_0%,transparent_60%)]" />

          {/* Ambient Lighting Accent */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] sm:w-[1100px] h-[350px] bg-gradient-to-b from-zinc-300/20 dark:from-white/10 to-transparent blur-3xl pointer-events-none" />
        </div>

        {/* Layer 2: Hero Content and Subtle Floating Depth Cards */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Centered Editorial Header with Floating Perspective Accents */}
          <div className="relative max-w-4xl mx-auto text-center space-y-6 sm:space-y-7">
            {/* Left Floating Depth Card (Visible on desktop) */}
            <FloatCard
              delay={0.2}
              duration={5.2}
              className="hidden lg:flex items-center gap-3 p-3 rounded-xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-xl -rotate-6 absolute -left-10 xl:-left-24 top-6 pointer-events-none opacity-90"
            >
              <div className="w-8 h-8 rounded-lg bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
                <Code2 className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-mono block text-black dark:text-white font-semibold">React 18 &bull; Next</span>
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Enterprise Web</span>
              </div>
            </FloatCard>

            {/* Right Floating Depth Card (Moved down beside Brand Today so YOUR is 100% visible) */}
            <FloatCard
              delay={0.45}
              duration={6}
              className="hidden lg:flex items-center gap-3 p-3 rounded-xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 shadow-xl rotate-6 absolute -right-10 xl:-right-24 top-28 sm:top-32 pointer-events-none opacity-90"
            >
              <div className="w-8 h-8 rounded-lg bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-mono block text-black dark:text-white font-semibold">iOS & Android</span>
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Fluid Touch UX</span>
              </div>
            </FloatCard>

            {/* Top Announcement Pill */}
            <FadeInView delay={0.05} y={10}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-xs font-mono uppercase tracking-wider text-zinc-800 dark:text-zinc-300 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white animate-pulse" />
                <span>Innovate &bull; Design &bull; Build &bull; Scale</span>
              </div>
            </FadeInView>

            {/* Majestic Hero Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[78px] font-heading font-extrabold text-black dark:text-white tracking-[-0.04em] leading-[0.98] uppercase">
              <BlurText text="Come Let's Feed Your" immediate delay={0.1} />
              <br />
              <span className="text-zinc-500 hover:text-black dark:hover:text-white transition-colors duration-300">
                <BlurText text="Brand Today." immediate delay={0.35} />
              </span>
            </h1>

            {/* Focused Editorial Subtitle */}
            <FadeInView delay={0.45} y={12}>
              <p className="text-base sm:text-lg md:text-xl font-sans font-normal text-zinc-700 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                We create professional websites, innovative mobile apps, and creative digital solutions that help businesses grow.
              </p>
            </FadeInView>

            {/* Clean, Focused Action Buttons */}
            <FadeInView delay={0.55} y={14}>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                <MagneticWrapper>
                  <Button
                    href="/services"
                    variant="primary"
                    size="lg"
                    className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-8"
                    rightIcon={<ArrowUpRight className="w-4 h-4" />}
                  >
                    Explore Services
                  </Button>
                </MagneticWrapper>

                <MagneticWrapper>
                  <Button
                    href="/portfolio"
                    variant="secondary"
                    size="lg"
                    className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-8"
                    rightIcon={<ChevronRight className="w-4 h-4" />}
                  >
                    View Our Work
                  </Button>
                </MagneticWrapper>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 2. WHY CHOOSE US & AGENCY STATS                                      */}
      {/* ==================================================================== */}
      <section className="relative border-y border-zinc-200 dark:border-zinc-850 bg-zinc-50/70 dark:bg-zinc-950/70 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-black dark:text-white tracking-tight uppercase">
              <BlurText text="Why Choose Us?" />
            </h2>
            <FadeInView delay={0.15} y={10}>
              <p className="mt-2 text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400">
                Delivering high-performance websites, mobile apps, and scalable digital solutions
              </p>
            </FadeInView>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Stat 1: 50+ Projects Completed */}
            <FadeInView delay={0.05}>
              <SpotlightCard className="rounded-2xl h-full">
                <div className="group relative rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 sm:p-7 flex flex-col items-center justify-center text-center shadow-sm hover:border-zinc-400 dark:hover:border-zinc-600 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-center text-black dark:text-white mb-3 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                    <CountUpNumber target={50} suffix="+" />
                  </span>
                  <p className="mt-1.5 text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
                    Projects Completed
                  </p>
                </div>
              </SpotlightCard>
            </FadeInView>

            {/* Stat 2: 100% Client Satisfaction */}
            <FadeInView delay={0.1}>
              <SpotlightCard className="rounded-2xl h-full">
                <div className="group relative rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 sm:p-7 flex flex-col items-center justify-center text-center shadow-sm hover:border-zinc-400 dark:hover:border-zinc-600 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-center text-black dark:text-white mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                    <CountUpNumber target={100} suffix="%" />
                  </span>
                  <p className="mt-1.5 text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
                    Client Satisfaction
                  </p>
                </div>
              </SpotlightCard>
            </FadeInView>

            {/* Stat 3: 5+ Years Experience */}
            <FadeInView delay={0.15}>
              <SpotlightCard className="rounded-2xl h-full">
                <div className="group relative rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 sm:p-7 flex flex-col items-center justify-center text-center shadow-sm hover:border-zinc-400 dark:hover:border-zinc-600 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-center text-black dark:text-white mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                    <CountUpNumber target={5} suffix="+" />
                  </span>
                  <p className="mt-1.5 text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
                    Years Experience
                  </p>
                </div>
              </SpotlightCard>
            </FadeInView>

            {/* Stat 4: 24/7 Dedicated Support */}
            <FadeInView delay={0.2}>
              <SpotlightCard className="rounded-2xl h-full">
                <div className="group relative rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 sm:p-7 flex flex-col items-center justify-center text-center shadow-sm hover:border-zinc-400 dark:hover:border-zinc-600 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/60 flex items-center justify-center text-black dark:text-white mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                      24/7
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
                    Dedicated Support
                  </p>
                </div>
              </SpotlightCard>
            </FadeInView>
          </div>

          {/* Trusted By Client Logos Marquee Banner */}
          <div className="mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-zinc-200/80 dark:border-zinc-800/80">
            <p className="text-center text-xs font-mono font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-8">
              TRUSTED BY INNOVATIVE STARTUPS &amp; ENTERPRISE TEAMS ACROSS THE GLOBE
            </p>

            {/* Infinite Scrolling Logo Marquee Container with edge fade masks */}
            <div className="relative w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_64px,_black_calc(100%-64px),transparent_100%)]">
              {/* Row 1 (Scrolling Left) */}
              <div className="animate-marquee whitespace-nowrap mb-7 sm:mb-9 flex items-center gap-14 sm:gap-20">
                {[...CLIENT_LOGOS_ROW1, ...CLIENT_LOGOS_ROW1, ...CLIENT_LOGOS_ROW1].map((logo, idx) => (
                  <div
                    key={`${logo.name}-r1-${idx}`}
                    className="flex items-center justify-center shrink-0 h-16 sm:h-20 md:h-22 px-4 sm:px-6 transition-all duration-300 opacity-95 hover:opacity-100 hover:scale-105"
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="max-h-12 sm:max-h-14 md:max-h-16 w-auto object-contain dark:brightness-0 dark:invert transition-all"
                    />
                  </div>
                ))}
              </div>

              {/* Row 2 (Scrolling Right) */}
              <div className="animate-marquee-reverse whitespace-nowrap flex items-center gap-14 sm:gap-20">
                {[...CLIENT_LOGOS_ROW2, ...CLIENT_LOGOS_ROW2, ...CLIENT_LOGOS_ROW2].map((logo, idx) => (
                  <div
                    key={`${logo.name}-r2-${idx}`}
                    className="flex items-center justify-center shrink-0 h-16 sm:h-20 md:h-22 px-4 sm:px-6 transition-all duration-300 opacity-95 hover:opacity-100 hover:scale-105"
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="max-h-12 sm:max-h-14 md:max-h-16 w-auto object-contain dark:brightness-0 dark:invert transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 3. CAPABILITIES — SYMMETRICAL AGENCY DISCIPLINES (3x2 GRID)          */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 sm:mb-10 gap-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight">
            <BlurText text="What We Build." />
          </h2>
          <MagneticWrapper>
            <Link
              to="/services"
              className="self-start sm:self-auto px-4 py-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-sans font-semibold uppercase tracking-wider text-black dark:text-white hover:border-black dark:hover:border-white hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center gap-2 transition-all duration-200 shadow-sm group"
            >
              <span>View All Services</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </MagneticWrapper>
        </div>

        {/* Perfectly Aligned 3-Column Symmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_DISCIPLINES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <FadeInView key={service.number} delay={idx * 0.06} className="h-full">
                <TiltSpotlightCard className="rounded-2xl h-full">
                  <Link
                    to={service.href}
                    className="group relative rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/90 p-7 sm:p-8 flex flex-col justify-between hover:border-black dark:hover:border-white transition-all duration-300 shadow-sm hover:shadow-xl h-full"
                  >
                <div>
                  {/* Top Header: Icon + Discipline Index + Action Arrow */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                        {service.number}
                      </span>
                      <div className="w-8 h-8 rounded-full border border-zinc-250 dark:border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-black dark:group-hover:text-white group-hover:border-black dark:group-hover:border-white group-hover:scale-110 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-black dark:text-white mb-2.5 tracking-tight group-hover:text-black dark:group-hover:text-white transition-colors">
                    {service.title}
                  </h3>

                  {/* Service Description */}
                  <p className="text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature Deliverables Checklist */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-zinc-150 dark:border-zinc-850">
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2.5 text-xs font-sans text-zinc-700 dark:text-zinc-300">
                        <div className="w-4 h-4 rounded-full bg-zinc-100 dark:bg-zinc-850 border border-zinc-300 dark:border-zinc-700 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-black dark:text-white" />
                        </div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Technology Stack Badges */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-150 dark:border-zinc-850">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 group-hover:border-zinc-400 dark:group-hover:border-zinc-600 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
                </TiltSpotlightCard>
              </FadeInView>
            );
          })}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. INDUSTRIES WE SERVE                                               */}
      {/* ==================================================================== */}
      <section className="relative border-t border-zinc-200 dark:border-zinc-900 bg-zinc-50/50 dark:bg-black py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Heading & Subtitle */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight">
              Industries We Serve
            </h2>
            <p className="text-sm sm:text-base md:text-lg font-sans text-zinc-600 dark:text-zinc-400">
              Flexible digital services shaped around the needs of different sectors.
            </p>
          </div>

          {/* 4-Column Grid for Industries (4x2 = 8 cards) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {INDUSTRIES_LIST.map((industry, index) => {
              const Icon = industry.icon;
              const isActive = activeIndustry === index;
              return (
                <div
                  key={industry.id}
                  onMouseEnter={() => setActiveIndustry(index)}
                  className={`group relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between text-center transition-all duration-300 min-h-[240px] sm:min-h-[270px] cursor-pointer ${isActive
                      ? "bg-white dark:bg-zinc-900 border-2 border-black dark:border-zinc-200 shadow-2xl -translate-y-1.5"
                      : "bg-white dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-850 hover:border-zinc-400 dark:hover:border-zinc-600 shadow-sm"
                    }`}
                >
                  <div className="flex flex-col items-center w-full">
                    {/* Circular Icon Container */}
                    <div
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${isActive
                          ? "border-2 border-black dark:border-white bg-black text-white dark:bg-white dark:text-black shadow-md scale-105"
                          : "bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 group-hover:scale-105"
                        }`}
                    >
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>

                    {/* Industry Title */}
                    <h3 className="text-base sm:text-lg font-heading font-bold text-black dark:text-white tracking-tight">
                      {industry.name}
                    </h3>

                    {/* Category Label */}
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mt-1">
                      {industry.category}
                    </span>
                  </div>

                  {/* Action Icons (Visible on active or hover card) */}
                  <div
                    className={`flex items-center justify-center gap-2 mt-4 transition-all duration-200 ${isActive ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-1"
                      }`}
                  >
                    <Link
                      to="/portfolio"
                      title="View Projects"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all shadow-sm"
                    >
                      <Folder className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/contact"
                      title="Contact Solutions"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all shadow-sm"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={COMPANY_INFO.demoServer}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Launch Demo Server"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>



      {/* ==================================================================== */}
      {/* 6. CONFIDENT FINAL CTA SECTION (NO WHATSAPP CLUTTER)                  */}
      {/* ==================================================================== */}
      <section className="relative border-t border-zinc-200 dark:border-zinc-900 py-12 sm:py-16 bg-zinc-50/80 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-4xl sm:text-6xl font-heading font-extrabold text-black dark:text-white tracking-tight uppercase leading-[1.05]">
              Have a Project in Mind?
              <br />
              Let&apos;s Build It.
            </h2>

            <p className="text-base sm:text-lg font-sans text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              Connect directly with our engineering team for technical consultations,
              project scopes, and live architecture demonstrations.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-7"
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
              >
                Start a Project
              </Button>

              <Button
                href="/programs"
                variant="secondary"
                size="lg"
                className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-7"
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                Explore Our Programs
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
