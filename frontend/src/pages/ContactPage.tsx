import React from "react";
import { useSearchParams } from "react-router-dom";
import { ContactForm } from "@/components/forms/ContactForm";
import { MapPin, Mail, ArrowRight } from "lucide-react";

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const rawService =
    searchParams.get("service") ||
    searchParams.get("program") ||
    searchParams.get("intent") ||
    "";

  const serviceMapping: Record<string, string> = {
    internship: "Software Engineering Internship",
    "inplant-training": "In-Plant Training (IPT)",
    ipt: "In-Plant Training (IPT)",
    bootcamp: "Full-Stack Bootcamp",
    "full-stack-bootcamp": "Full-Stack Bootcamp",
    "ui-ux-design-bootcamp": "UI/UX Design Bootcamp",
    "mobile-app-bootcamp": "Mobile App Bootcamp",
    "ai-cloud-backend": "AI & Cloud Backend",
    "digital-growth-lab": "Digital Marketing & Growth Lab",
    "creative-media-sprints": "Creative Media & Motion",
    programs: "In-Plant Training (IPT)",
    "jac-construction": "JAC Construction",
    "jac-cars": "JAC Cars",
  };

  const initialService = serviceMapping[rawService] || rawService;

  return (
    <div className="relative pt-24 sm:pt-28 pb-24 font-sans bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-200 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black min-h-screen">
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-35 dark:opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: The Project Enquiry Form */}
          <div className="lg:col-span-7 xl:col-span-8">
            <ContactForm initialService={initialService} />
          </div>

          {/* Right Column: 3 Contact Cards Stack */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-5">
            {/* Card 1: Headquarters */}
            <article className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#121214] p-7 sm:p-8 shadow-xs hover:border-black/30 dark:hover:border-zinc-600 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-black dark:text-white shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 block">
                    HEADQUARTERS
                  </span>
                  <h3 className="text-xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                    Erode, Tamil Nadu
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                    NGS Complex, Chennimalai Rd, near Erode Art's and Science College, Rangampalayam, Erode, Tamil Nadu 638009
                  </p>
                </div>
              </div>
            </article>

            {/* Card 2: Email */}
            <article className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#121214] p-7 sm:p-8 shadow-xs hover:border-black/30 dark:hover:border-zinc-600 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-black dark:text-white shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 block">
                    EMAIL
                  </span>
                  <h3 className="text-xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                    Write to our team
                  </h3>
                  <a
                    href="mailto:jaccreationhouse@gmail.com"
                    className="inline-block text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:underline pt-1 transition-colors"
                  >
                    jaccreationhouse@gmail.com
                  </a>
                </div>
              </div>
            </article>

            {/* Card 3: Online Meeting */}
            <article className="rounded-3xl border border-zinc-250 dark:border-zinc-800 bg-zinc-100/90 dark:bg-zinc-900/80 p-7 sm:p-8 shadow-xs hover:border-black/30 dark:hover:border-zinc-600 transition-all duration-300">
              <div className="space-y-2">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400 block">
                  ONLINE MEETING
                </span>
                <h3 className="text-xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                  Want to talk through the idea?
                </h3>
                <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed pb-3">
                  Start a WhatsApp conversation and we'll coordinate a suitable meeting time.
                </p>
                <a
                  href="https://wa.me/917338891367?text=Hello%20JAC%20MediaLand,%20I%20would%20like%20to%20schedule%20a%20conversation%20for%20my%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-black dark:text-white hover:underline group"
                >
                  <span>Schedule a conversation</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}