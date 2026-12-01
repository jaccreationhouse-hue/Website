import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import {
  ArrowUpRight,
  MessageCircle,
  CheckCircle2,
  FileSearch,
  PenTool,
  Code2,
  CheckSquare,
  Rocket,
  Headphones,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Learn about JAC MediaLand IT Solutions' structured delivery methodology from discovery and planning through development, testing, and deployment.",
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Requirements Gathering",
    icon: FileSearch,
    description:
      "We begin by understanding your business model, target audience, specific project objectives, and technical constraints to establish a clear project scope.",
    activities: [
      "Initial stakeholder consultation",
      "Feature list & scope documentation",
      "Technical feasibility assessment",
      "Timeline and deliverable milestones",
    ],
  },
  {
    step: "02",
    title: "Planning, Architecture & Wireframing",
    icon: PenTool,
    description:
      "Before writing code, we structure the user journey, create structural wireframes, define database schemas, and map out API integrations.",
    activities: [
      "User journey & information hierarchy",
      "Wireframing & UI layout blueprints",
      "Technical stack alignment",
      "Milestone planning & schedule confirmation",
    ],
  },
  {
    step: "03",
    title: "Design & Development Execution",
    icon: Code2,
    description:
      "Our team engineers the solution using clean, modern standards—building responsive layouts, implementing backend logic, and integrating required APIs.",
    activities: [
      "Component-driven frontend development",
      "Secure backend architecture & database setup",
      "Third-party API & service integration",
      "Regular progress updates and checkpoints",
    ],
  },
  {
    step: "04",
    title: "Rigorous QA & Cross-Browser Testing",
    icon: CheckSquare,
    description:
      "Every feature undergoes thorough verification across devices, screen sizes, and modern web browsers to ensure flawless operation and input security.",
    activities: [
      "Cross-device responsiveness check",
      "Form validation & security checks",
      "Page load speed & performance audit",
      "Broken link and edge-case testing",
    ],
  },
  {
    step: "05",
    title: "Deployment & Production Launch",
    icon: Rocket,
    description:
      "We coordinate the production rollout, configure domain DNS records, set up SSL security certificates, and verify all live endpoints.",
    activities: [
      "Domain DNS and SSL certificate setup",
      "Production server environment configuration",
      "Database migration & backup verification",
      "Live deployment sanity testing",
    ],
  },
  {
    step: "06",
    title: "Ongoing Support & Maintenance",
    icon: Headphones,
    description:
      "Post-launch, JAC MediaLand remains available to provide technical support, software updates, and ongoing optimization.",
    activities: [
      "Routine software and package updates",
      "Uptime monitoring & technical assistance",
      "Future feature enhancements",
      "Performance and SEO tracking",
    ],
  },
];

export default function ProcessPage() {
  return (
    <div className="pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="dot">Methodology &bull; DREAM ZONE</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Structured Development Process
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            A transparent, disciplined six-stage methodology ensuring clarity, high quality,
            and predictable delivery for every digital project.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((p) => {
            const Icon = p.icon;
            return (
              <Card key={p.step} variant="default" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-extrabold font-mono text-zinc-700">
                      {p.step}
                    </span>
                    <div className="w-10 h-10 rounded bg-white text-black flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <CardTitle className="text-lg mb-2">{p.title}</CardTitle>
                  <CardDescription className="text-xs text-zinc-400 leading-relaxed mb-5">
                    {p.description}
                  </CardDescription>

                  <ul className="space-y-2 border-t border-zinc-900 pt-4">
                    {p.activities.map((act, idx) => (
                      <li key={idx} className="text-xs text-zinc-300 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 mt-0.5 shrink-0" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="bg-black border border-zinc-800 rounded-2xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Ready to Start Your Project with JAC MediaLand?
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Discuss your requirements with our team and let us build a structured implementation roadmap for your business.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="font-mono text-xs uppercase tracking-widest"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Get Started via Contact Form
            </Button>
            <a
              href="https://wa.me/917338891367"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded text-xs font-mono uppercase tracking-widest font-semibold border border-zinc-700 text-white bg-black hover:border-white hover:bg-zinc-900 transition-colors"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat on WhatsApp: +91 7338891367
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

