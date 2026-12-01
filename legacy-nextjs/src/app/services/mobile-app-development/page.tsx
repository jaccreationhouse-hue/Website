import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import {
  Smartphone,
  CheckCircle2,
  ArrowUpRight,
  MessageCircle,
  Layers,
  Cpu,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Mobile App Development",
  description:
    "Mobile app development services by JAC MediaLand IT Solutions. Native and cross-platform iOS and Android applications.",
};

export default function MobileAppDevelopmentPage() {
  const capabilities = [
    {
      title: "Cross-Platform Mobile Apps",
      desc: "Efficient cross-platform development delivering consistent experiences across both iOS and Android from a unified codebase.",
    },
    {
      title: "Native Mobile Engineering",
      desc: "Platform-specific applications engineered to maximize device capabilities, camera features, sensors, and native performance.",
    },
    {
      title: "API & Cloud Integration",
      desc: "Seamless synchronization with backend servers, authentication providers, databases, and third-party web services.",
    },
    {
      title: "Maintenance & Platform Updates",
      desc: "Ongoing monitoring, compatibility updates for new OS releases, and routine performance optimizations.",
    },
  ];

  return (
    <div className="pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb & Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-white">Mobile App Development</span>
          </div>

          <div className="max-w-4xl space-y-4">
            <Badge variant="dot">Service &bull; DREAM ZONE</Badge>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Mobile App Development
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
              JAC MediaLand IT Solutions builds intuitive, stable, and responsive mobile
              applications for iOS and Android platforms.
            </p>
          </div>
        </div>

        {/* Overview Box */}
        <div className="bg-black border border-zinc-800 rounded-2xl p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                Engineering Approach
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Intuitive Mobile Experiences on Any Screen
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Mobile applications require careful attention to user interaction, network
                variability, and device responsiveness. We engineer mobile solutions that
                provide smooth touch interactions, secure data handling, and reliable
                offline capabilities where required.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/917338891367"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded text-xs font-mono uppercase tracking-wider font-semibold bg-white text-black hover:bg-zinc-200 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                  Discuss on WhatsApp
                </a>
                <Button
                  href="/contact?service=Mobile%20App%20Development"
                  variant="outline"
                  size="sm"
                  className="font-mono text-xs uppercase tracking-wider"
                  rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
                >
                  Send Enquiry
                </Button>
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                Key Features
              </h3>
              <ul className="space-y-2.5 text-xs text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Support for iOS and Android devices</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Fluid animations and ergonomic mobile touch controls</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Secure user authentication and local storage encryption</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Push notification and background sync architectures</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>App Store and Google Play publishing readiness</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Mobile Development Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((item, idx) => (
              <Card key={idx} variant="default">
                <CardHeader>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    {item.desc}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Live Demos Link */}
        <div className="border border-zinc-800 rounded-xl bg-zinc-950 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-1">
              Live Showcase
            </span>
            <h3 className="text-xl font-bold text-white">
              Explore Our Live Demo Hub
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Check active demonstrations on service.jacmedialand.com.
            </p>
          </div>
          <a
            href="https://service.jacmedialand.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded text-xs font-mono uppercase tracking-wider font-semibold bg-white text-black hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          >
            Visit service.jacmedialand.com
            <ArrowUpRight className="w-4 h-4 ml-1.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

