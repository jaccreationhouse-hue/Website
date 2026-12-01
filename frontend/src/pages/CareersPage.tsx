import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { api } from "@/services/api";
import {
  Clock,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Briefcase,
  Laptop,
  Zap,
  Sparkles,
  X,
  Mail,
  Send,
} from "lucide-react";

// ============================================================================
// 1. DATA: OPEN POSITIONS REGISTRY
// ============================================================================
export interface JobPosition {
  id: string;
  department: string;
  category: "Engineering" | "Design" | "Mobile Engineering" | "Cloud & Infrastructure";
  type: string;
  location: string;
  title: string;
  description: string;
  experience: string;
  salary: string;
}

export const OPEN_POSITIONS: JobPosition[] = [
  {
    id: "senior-fullstack-engineer",
    department: "ENGINEERING",
    category: "Engineering",
    type: "Full-time",
    location: "Chennai / Coimbatore / Remote",
    title: "Senior Full-Stack Engineer",
    description:
      "We are seeking a seasoned Full-Stack Engineer to architect and build high-performance web applications using React, Next.js, Node.js, and PostgreSQL.",
    experience: "Exp: 4 - 7 Years",
    salary: "₹14L - ₹24L PA + Equity",
  },
  {
    id: "lead-uiux-motion-designer",
    department: "DESIGN",
    category: "Design",
    type: "Full-time",
    location: "Coimbatore / Remote",
    title: "Lead UI/UX & Motion Designer",
    description:
      "Lead the visual design, tactile micro-interactions, and design systems for enterprise web portals and consumer-facing mobile products.",
    experience: "Exp: 3 - 6 Years",
    salary: "₹12L - ₹20L PA",
  },
  {
    id: "frontend-systems-architect",
    department: "ENGINEERING",
    category: "Engineering",
    type: "Full-time",
    location: "Chennai / Bangalore / Remote",
    title: "Frontend Systems Architect",
    description:
      "Architect scalable micro-frontend architectures, design system component tokens, web performance optimizations, and strictly typed TypeScript packages.",
    experience: "Exp: 5 - 8 Years",
    salary: "₹16L - ₹28L PA + Equity",
  },
  {
    id: "senior-mobile-engineer",
    department: "MOBILE ENGINEERING",
    category: "Mobile Engineering",
    type: "Full-time",
    location: "Bangalore / Remote",
    title: "Senior Mobile Engineer",
    description:
      "Develop high-throughput native iOS & Android applications with React Native and Flutter, native bridge C++/Kotlin modules, and offline-first SQLite sync.",
    experience: "Exp: 3 - 6 Years",
    salary: "₹13L - ₹22L PA",
  },
  {
    id: "devops-cloud-infrastructure",
    department: "CLOUD & INFRASTRUCTURE",
    category: "Cloud & Infrastructure",
    type: "Full-time",
    location: "Chennai / Remote",
    title: "DevOps & Cloud Systems Engineer",
    description:
      "Design and orchestrate automated CI/CD pipelines, Kubernetes container topologies, AWS serverless backends, and multi-region zero-downtime deployments.",
    experience: "Exp: 4 - 7 Years",
    salary: "₹15L - ₹25L PA",
  },
  {
    id: "brand-visual-identity-designer",
    department: "DESIGN",
    category: "Design",
    type: "Full-time",
    location: "Chennai / Hybrid",
    title: "Brand & Visual Identity Designer",
    description:
      "Create distinctive corporate brand identities, bespoke typography assets, vector design languages, and multi-channel campaign collateral.",
    experience: "Exp: 2 - 5 Years",
    salary: "₹8L - ₹14L PA",
  },
];

const FILTER_CATEGORIES = [
  "All",
  "Engineering",
  "Design",
  "Mobile Engineering",
  "Cloud & Infrastructure",
] as const;

// ============================================================================
// MAIN COMPONENT: CAREERS PAGE
// ============================================================================
export function CareersPage() {
  const [jobs, setJobs] = useState<JobPosition[]>(OPEN_POSITIONS);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);

  useEffect(() => {
    api
      .get("/careers/jobs")
      .then((res) => {
        if (res.data?.success && Array.isArray(res.data.jobs) && res.data.jobs.length > 0) {
          setJobs(
            res.data.jobs.map((j: any) => ({
              id: j._id,
              department: String(j.department || "ENGINEERING").toUpperCase(),
              category: j.department || "Engineering",
              type: j.type || "Full-time",
              location: j.location || "Erode / Remote",
              title: j.title,
              description: j.description,
              experience: j.experienceLevel || "Fresher / 0-2 Years",
              salary: "Competitive",
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  // Application Modal Form State
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const filteredJobs =
    selectedCategory === "All"
      ? jobs
      : jobs.filter((j) => j.category.toLowerCase() === selectedCategory.toLowerCase());

  const handleOpenModal = (job: JobPosition) => {
    setSelectedJob(job);
    setSubmitStatus("idle");
    setStatusMessage("");
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
    setSubmitStatus("idle");
    setStatusMessage("");
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail || !portfolioUrl) {
      setSubmitStatus("error");
      setStatusMessage("Please fill in your name, email, and portfolio link.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await api.post("/careers/apply", {
        fullName: applicantName,
        email: applicantEmail,
        phone: applicantPhone || "Not provided",
        position: selectedJob?.title || "General Application",
        experienceLevel: experienceYears || "Not specified",
        portfolioUrl,
        coverLetter: coverNote || "None provided",
      });

      setSubmitStatus("success");
      setStatusMessage(
        "Application successfully received! Our engineering talent team will review your profile and reach out within 2 business days."
      );
      setApplicantName("");
      setApplicantEmail("");
      setApplicantPhone("");
      setPortfolioUrl("");
      setExperienceYears("");
      setCoverNote("");
    } catch (err: any) {
      setSubmitStatus("error");
      setStatusMessage(
        err.response?.data?.error ||
          "Could not submit application online. Please send your resume to careers@jacmedialand.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative pt-20 sm:pt-24 pb-24 font-sans bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-200 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-35 dark:opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      {/* ==================================================================== */}
      {/* 1. HERO SECTION: EDITORIAL BANNER & CULTURE VALUES                   */}
      {/* ==================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-12 sm:pb-16 border-b border-zinc-200 dark:border-zinc-800 flex flex-col items-center">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>WE ARE HIRING • JAC MEDIALAND CAREERS</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-black dark:text-white leading-[1.04] text-center">
            Build the Future
            <br />
            <span className="text-zinc-400 dark:text-zinc-500">
              With Our Engineering Squad.
            </span>
          </h1>

          <p className="text-base sm:text-xl font-sans text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed text-center">
            We are a multidisciplinary team of software engineers, system architects, and digital product designers crafting high-impact technology for ambitious enterprises.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              href="#open-positions"
              variant="primary"
              size="lg"
              className="font-sans font-semibold text-xs uppercase tracking-wider h-12 px-7"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              View Open Positions
            </Button>
            <a
              href="mailto:careers@jacmedialand.com?subject=Talent Enquiry - JAC MediaLand"
              className="inline-flex items-center justify-center h-12 px-6 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              General Application
            </a>
          </div>
        </div>

        {/* 4 Culture & Engineering Pillars */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 sm:mt-16">
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
            <Laptop className="w-5 h-5 text-black dark:text-white mb-3" />
            <div>
              <h4 className="font-heading font-bold text-sm text-black dark:text-white">
                Modern Production Stack
              </h4>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-1">
                React, Next.js, Node.js, TypeScript, PostgreSQL, and cloud CI/CD pipelines.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
            <Zap className="w-5 h-5 text-black dark:text-white mb-3" />
            <div>
              <h4 className="font-heading font-bold text-sm text-black dark:text-white">
                Top 10% Compensation
              </h4>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-1">
                Competitive salary bands, milestone bonuses, and equity participation.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
            <MapPin className="w-5 h-5 text-black dark:text-white mb-3" />
            <div>
              <h4 className="font-heading font-bold text-sm text-black dark:text-white">
                Remote-First Flexibility
              </h4>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-1">
                Studio hubs in Chennai, Coimbatore, and Bangalore, plus full remote options.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#121214] flex flex-col justify-between">
            <Sparkles className="w-5 h-5 text-black dark:text-white mb-3" />
            <div>
              <h4 className="font-heading font-bold text-sm text-black dark:text-white">
                Direct Autonomy
              </h4>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-1">
                Zero sluggish bureaucracy. High ownership, continuous deployment, and flat collaboration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 2. OPEN POSITIONS SECTION (EXACT DESIGN REPLICATION)                 */}
      {/* ==================================================================== */}
      <section id="open-positions" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        {/* Header Row: Eyebrow + Title on Left, Filter Pills on Right */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="text-xs tracking-widest uppercase mb-2 flex items-center">
              <span className="italic font-serif text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mr-1.5 lowercase">
                Open
              </span>
              <span className="font-mono font-bold tracking-widest text-[11px] text-zinc-800 dark:text-zinc-200">
                POSITIONS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-black dark:text-white tracking-tight">
              Join our engineering team
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter job openings">
            {FILTER_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={isActive}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs font-sans font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-black text-white dark:bg-white dark:text-black shadow-xs font-semibold"
                      : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-black dark:hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Job Openings Stack */}
        <div className="space-y-5">
          {filteredJobs.map((job) => (
            <article
              key={job.id}
              className="group rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#121214] p-7 sm:p-9 shadow-xs hover:shadow-xl hover:border-black/40 dark:hover:border-zinc-500 transition-all duration-300 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              {/* Left Column: Badges, Title, Description, Meta */}
              <div className="space-y-3.5 max-w-3xl">
                {/* Meta Pills: Department Badge, Type, Location */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-md text-[10.5px] font-mono font-bold tracking-wider uppercase bg-[#FEF3C7] text-[#92400E] dark:bg-amber-950/60 dark:text-amber-300 border border-[#FDE68A] dark:border-amber-800/60">
                    {job.department}
                  </span>

                  <span className="text-xs font-sans text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{job.type}</span>
                  </span>

                  <span className="text-xs font-sans text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{job.location}</span>
                  </span>
                </div>

                {/* Job Title */}
                <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-black dark:text-white tracking-tight group-hover:text-black dark:group-hover:text-zinc-200 transition-colors">
                  {job.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {job.description}
                </p>

                {/* Experience & Compensation Line */}
                <div className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 pt-1 flex items-center gap-2">
                  <span>{job.experience}</span>
                  <span>•</span>
                  <span className="text-zinc-800 dark:text-zinc-200 font-semibold">{job.salary}</span>
                </div>
              </div>

              {/* Right Column: Apply Now Button */}
              <div className="shrink-0 pt-2 lg:pt-0">
                <button
                  type="button"
                  onClick={() => handleOpenModal(job)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs font-sans font-semibold tracking-wider hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all cursor-pointer shadow-sm group/btn"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* General Application Fallback Banner */}
        <div className="mt-14 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#111113] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold">
              <Briefcase className="w-3.5 h-3.5 text-black dark:text-white" />
              <span>DON'T SEE AN EXACT MATCH?</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-heading font-bold text-black dark:text-white tracking-tight">
              We are always seeking exceptional engineering &amp; design talent.
            </h4>
            <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed">
              If your background spans full-stack software development, AI systems, cloud architecture, or digital brand design, drop us a line with your portfolio.
            </p>
          </div>

          <a
            href="mailto:careers@jacmedialand.com?subject=Open Talent Application - JAC MediaLand"
            className="inline-flex items-center justify-center h-12 px-7 rounded-full text-xs font-sans font-semibold uppercase tracking-wider border border-black dark:border-white bg-black dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shrink-0"
          >
            <span>Email Resume</span>
            <Mail className="w-4 h-4 ml-2" />
          </a>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 3. INTERACTIVE JOB APPLICATION MODAL                                 */}
      {/* ==================================================================== */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-label={`Apply for ${selectedJob.title}`}
        >
          <div
            className="max-w-xl w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-6 right-6 p-2 rounded-full text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-1.5 pr-8">
              <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                {selectedJob.department} • {selectedJob.type}
              </span>
              <h3 className="text-2xl font-heading font-extrabold text-black dark:text-white tracking-tight">
                Apply for {selectedJob.title}
              </h3>
              <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400">
                Location: {selectedJob.location} • Compensation: {selectedJob.salary}
              </p>
            </div>

            {/* Status Feedback */}
            {submitStatus === "success" ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full border border-emerald-500 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-heading font-bold text-black dark:text-white">
                  Application Transmitted Successfully
                </h4>
                <p className="text-xs sm:text-sm font-sans text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm mx-auto">
                  {statusMessage}
                </p>
                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCloseModal}
                    className="font-mono text-xs uppercase"
                  >
                    Done
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-4">
                {submitStatus === "error" && (
                  <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-600 dark:text-red-400 font-sans">
                    {statusMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    id="applicantName"
                    label="Full Name *"
                    placeholder="Ada Lovelace"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    required
                  />
                  <Input
                    id="applicantEmail"
                    type="email"
                    label="Email Address *"
                    placeholder="ada@example.com"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    id="applicantPhone"
                    type="tel"
                    label="Phone Number"
                    placeholder="+91..."
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                  />
                  <Input
                    id="experienceYears"
                    label="Relevant Experience"
                    placeholder="e.g. 4 Years"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                  />
                </div>

                <Input
                  id="portfolioUrl"
                  label="Portfolio / GitHub / LinkedIn URL *"
                  placeholder="https://github.com/... or https://linkedin.com/in/..."
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  required
                />

                <Textarea
                  id="coverNote"
                  label="Cover Note / Why JAC MediaLand?"
                  rows={3}
                  placeholder="Highlight your relevant software experience, primary tech stack, or recent accomplishments..."
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                />

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-zinc-500">
                    * Required fields
                  </span>

                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <Button
                      type="button"
                      variant="outline"
                      size="md"
                      onClick={handleCloseModal}
                      className="font-sans text-xs uppercase"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      isLoading={isSubmitting}
                      className="font-sans text-xs uppercase font-semibold"
                      rightIcon={<Send className="w-3.5 h-3.5" />}
                    >
                      Submit Application
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}