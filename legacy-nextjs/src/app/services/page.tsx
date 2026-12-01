import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import {
  Code,
  Smartphone,
  Palette,
  Megaphone,
  Search,
  Share2,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive IT and digital services by JAC MediaLand IT Solutions: Website Development, Mobile Apps, UI/UX Design, Digital Marketing, SEO, and Social Media Management.",
};

const SERVICES = [
  {
    title: "Website Development",
    slug: "website-development",
    shortDesc:
      "Custom responsive websites, enterprise web applications, and corporate platforms built with modern technologies for speed, security, and scalability.",
    features: [
      "Custom Corporate Websites",
      "Responsive Full-Stack Web Applications",
      "E-Commerce Solutions",
      "Performance & Speed Optimization",
      "Clean, Maintainable Codebase",
    ],
    icon: Code,
  },
  {
    title: "Mobile App Development",
    slug: "mobile-app-development",
    shortDesc:
      "Cross-platform and native mobile applications for iOS and Android engineered for smooth user journeys and dependable performance.",
    features: [
      "iOS and Android Application Development",
      "Cross-Platform Frameworks",
      "Secure API & Backend Integration",
      "Fluid Touch Interactions",
      "App Store & Google Play Readiness",
    ],
    icon: Smartphone,
  },
  {
    title: "UI/UX Design",
    slug: "ui-ux-design",
    shortDesc:
      "User-centered interface design, wireframing, high-fidelity prototypes, and cohesive design systems crafted for intuitive digital interaction.",
    features: [
      "User Interface (UI) Architecture",
      "User Experience (UX) Flow Mapping",
      "Interactive Prototypes & Wireframes",
      "Design Systems & Component Libraries",
      "Responsive Web & Mobile Layouts",
    ],
    icon: Palette,
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    shortDesc:
      "Strategic digital marketing campaigns, performance advertising, and audience targeting to expand brand reach and generate qualified enquiries.",
    features: [
      "Targeted Campaign Strategy",
      "Search & Display Advertising",
      "Lead Generation Funnels",
      "Performance Analytics & Reporting",
      "Audience Segmentation",
    ],
    icon: Megaphone,
  },
  {
    title: "SEO (Search Engine Optimization)",
    slug: "seo",
    shortDesc:
      "Technical SEO, on-page optimization, keyword architecture, and search visibility strategies to drive long-term organic traffic.",
    features: [
      "Technical SEO Auditing",
      "On-Page Meta & Content Optimization",
      "Keyword Research & Intent Mapping",
      "Page Speed & Core Web Vitals",
      "Search Visibility Monitoring",
    ],
    icon: Search,
  },
  {
    title: "Social Media Management",
    slug: "social-media-management",
    shortDesc:
      "End-to-end social media strategy, content planning, audience engagement, and brand reputation management across social platforms.",
    features: [
      "Channel Growth Strategy",
      "Content Calendar & Asset Planning",
      "Audience Interaction & Community Building",
      "Brand Consistency Across Platforms",
      "Social Metrics & Performance Review",
    ],
    icon: Share2,
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="dot">Our Services &bull; DREAM ZONE</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Comprehensive IT & Digital Solutions
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            JAC MediaLand IT Solutions provides specialized services to help businesses
            establish a robust digital foundation, reach target customers, and operate
            efficiently online.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <Card
                key={s.slug}
                variant="interactive"
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded bg-white text-black flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl mb-2">{s.title}</CardTitle>
                  <CardDescription className="text-sm text-zinc-400 mb-6 leading-relaxed">
                    {s.shortDesc}
                  </CardDescription>

                  <ul className="space-y-2 mb-6 border-t border-zinc-900 pt-4">
                    {s.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-zinc-300 flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-zinc-900 flex items-center justify-between">
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-xs font-mono uppercase tracking-wider text-white hover:underline flex items-center gap-1"
                  >
                    <span>Full Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/contact?service=${encodeURIComponent(s.title)}`}
                    className="text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white"
                  >
                    Enquire
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Quick CTA strip */}
        <div className="border border-zinc-800 rounded-xl bg-zinc-950 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-white">
              Need a tailored combination of services?
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Connect directly with JAC MediaLand IT Solutions to discuss your exact project goals.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/917338891367"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded text-xs font-mono uppercase tracking-wider font-semibold bg-white text-black hover:bg-zinc-200 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
              WhatsApp Us
            </a>
            <Button
              href="/contact"
              variant="outline"
              size="sm"
              className="font-mono text-xs uppercase tracking-wider"
            >
              Contact Form
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

