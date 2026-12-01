import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import {
  ExternalLink,
  ArrowUpRight,
  MessageCircle,
  Globe,
  Layers,
  Layout,
  Code,
  Smartphone,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Portfolio & Live Demos",
  description:
    "Explore portfolio projects and live demonstrations by JAC MediaLand IT Solutions on service.jacmedialand.com.",
};

const DEMO_CATEGORIES = [
  {
    category: "Website Development & Web Apps",
    description:
      "Interactive corporate websites, responsive platforms, and web application layouts demonstrating clean user journeys and fast performance.",
    icon: Code,
    demoUrl: "https://service.jacmedialand.com/",
    features: [
      "Responsive layout implementations",
      "Modern clean typography and contrast",
      "Interactive form validations",
      "High-speed page load optimizations",
    ],
  },
  {
    category: "Mobile Application Interfaces",
    description:
      "Demonstrations of mobile-optimized application flows, fluid navigation patterns, and cross-platform UI architectures.",
    icon: Smartphone,
    demoUrl: "https://service.jacmedialand.com/",
    features: [
      "Touch-optimized UI components",
      "Ergonomic navigation menus",
      "Mobile screen adaptations",
      "App interface state management",
    ],
  },
  {
    category: "UI/UX Design Prototypes",
    description:
      "Modern user interface mockups, wireframes, and design systems illustrating coherent digital branding.",
    icon: Layout,
    demoUrl: "https://service.jacmedialand.com/",
    features: [
      "User journey mapping",
      "Design systems and component tokens",
      "Accessible contrast hierarchy",
      "Clean visual organization",
    ],
  },
  {
    category: "Digital Media & Brand Assets",
    description:
      "Digital assets, marketing layouts, and promotional graphics structured for consistent social and web campaigns.",
    icon: Layers,
    demoUrl: "https://service.jacmedialand.com/",
    features: [
      "High-resolution digital campaign assets",
      "Social media post templates",
      "Brand identity coherence",
      "Cross-channel publishing formats",
    ],
  },
];

export default function PortfolioPage() {
  return (
    <div className="pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="dot">Project Showcase &bull; DREAM ZONE</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Portfolio & Live Demos
          </h1>
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            Hosted on service.jacmedialand.com
          </p>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed pt-2">
            We maintain an active live demonstration environment where prospective clients
            can explore interactive projects, design systems, and web solutions in real time.
          </p>
        </div>

        {/* Featured Live Portal Banner */}
        <div className="bg-black border border-zinc-800 rounded-2xl p-8 sm:p-12 relative overflow-hidden">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block">
              Official Showcase Portal
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Access the JAC MediaLand Live Demo Server
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Experience our live projects, responsive layouts, and interactive capabilities
              firsthand. Visit our official demonstration portal hosted at{" "}
              <strong className="text-white font-mono">service.jacmedialand.com</strong>.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="https://service.jacmedialand.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded text-xs font-mono uppercase tracking-widest font-semibold bg-white text-black hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)]"
              >
                Launch Demo Portal
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>

              <a
                href="https://wa.me/917338891367"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded text-xs font-mono uppercase tracking-widest font-semibold border border-zinc-700 text-white bg-black hover:border-white hover:bg-zinc-900 transition-colors"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Demo Categories Showcase */}
        <div className="space-y-8">
          <div className="border-b border-zinc-900 pb-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Demonstration Categories
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Select any capability below to explore representative implementations on our live service portal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEMO_CATEGORIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card
                  key={idx}
                  variant="interactive"
                  className="flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded bg-white text-black flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <CardTitle className="text-lg">{item.category}</CardTitle>
                    <CardDescription className="text-xs text-zinc-400 mt-2 leading-relaxed">
                      {item.description}
                    </CardDescription>

                    <ul className="space-y-2 mt-5 border-t border-zinc-900 pt-4">
                      {item.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="text-xs text-zinc-300 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-zinc-900 mt-6 flex items-center justify-between">
                    <span className="text-xs font-mono text-zinc-500">Live on Portal</span>
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono uppercase tracking-wider text-white hover:underline flex items-center gap-1.5"
                    >
                      <span>Open Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Contact Strip */}
        <div className="border border-zinc-800 rounded-xl bg-zinc-950 p-8 text-center space-y-4">
          <h3 className="text-xl font-bold text-white">
            Have a custom requirement?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-lg mx-auto">
            Contact JAC MediaLand IT Solutions directly to review your specifications and receive a tailored implementation plan.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Button
              href="/contact"
              variant="primary"
              size="sm"
              className="font-mono text-xs uppercase tracking-wider"
              rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
            >
              Contact Us
            </Button>
            <a
              href="https://wa.me/917338891367"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 rounded text-xs font-mono uppercase tracking-wider font-semibold border border-zinc-700 text-white hover:border-white hover:bg-zinc-900 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
              WhatsApp: +91 7338891367
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

