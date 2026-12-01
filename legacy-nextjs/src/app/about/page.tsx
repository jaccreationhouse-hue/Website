import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { ArrowUpRight, MessageCircle, CheckCircle2, Globe, Shield, Target, Eye } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about JAC MediaLand IT Solutions (DREAM ZONE). We deliver professional website development, mobile apps, UI/UX design, digital marketing, SEO, and social media management.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="dot">About Our Company</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            JAC MediaLand IT Solutions
          </h1>
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            Tagline: DREAM ZONE
          </p>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed pt-2">
            A dedicated technology and digital services firm committed to engineering
            modern websites, mobile applications, intuitive user interfaces, and result-oriented
            digital marketing strategies.
          </p>
        </div>

        {/* Company Overview Card */}
        <div className="bg-black border border-zinc-800 rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block">
                Who We Are
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Empowering businesses with robust technology and digital visibility.
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                At JAC MediaLand IT Solutions, we collaborate closely with businesses to
                build and enhance their digital infrastructure. Our focus is delivering
                cleanly architected software, functional web platforms, and strategic digital
                campaigns that solve tangible business challenges.
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Operating under the ethos of <strong className="text-white">DREAM ZONE</strong>, we believe every business deserves dependable technology solutions executed with precision, speed, and integrity.
              </p>
            </div>

            <div className="border border-zinc-800 rounded-xl bg-zinc-950 p-6 space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-widest text-white font-semibold">
                Core Competencies
              </h3>
              <ul className="space-y-3 text-sm text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Custom Website Development & Responsive Web Applications</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Cross-Platform & Native Mobile App Development</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>User-Centered UI/UX Interface Design & Prototyping</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Targeted Digital Marketing & Performance Campaigns</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Technical & On-Page Search Engine Optimization (SEO)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Social Media Brand Management & Audience Engagement</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card variant="default">
            <CardHeader>
              <div className="w-10 h-10 rounded bg-white text-black flex items-center justify-center mb-4">
                <Target className="w-5 h-5" />
              </div>
              <CardTitle className="text-xl">Our Mission</CardTitle>
              <CardDescription className="text-sm leading-relaxed text-zinc-400 mt-2">
                To engineer reliable, scalable, and modern digital solutions that empower
                businesses to establish a prominent online presence, streamline their
                operations, and connect meaningfully with their target audiences.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card variant="default">
            <CardHeader>
              <div className="w-10 h-10 rounded bg-white text-black flex items-center justify-center mb-4">
                <Eye className="w-5 h-5" />
              </div>
              <CardTitle className="text-xl">Our Vision</CardTitle>
              <CardDescription className="text-sm leading-relaxed text-zinc-400 mt-2">
                To be a trusted IT solutions partner recognized for technical excellence,
                clean execution, transparent communication, and consistent digital delivery
                under our DREAM ZONE standard.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Official Channels & Contact Prompt */}
        <div className="border border-zinc-800 rounded-xl bg-black p-8 text-center space-y-6">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Connect with JAC MediaLand IT Solutions
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Discuss your upcoming project or explore live demonstrations of our work.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/917338891367"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded text-xs font-mono uppercase tracking-widest font-semibold bg-white text-black hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp: +91 7338891367
            </a>
            <a
              href="https://service.jacmedialand.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded text-xs font-mono uppercase tracking-widest font-medium border border-zinc-700 text-white hover:border-white hover:bg-white/5 transition-colors"
            >
              <Globe className="w-4 h-4 mr-2" />
              Live Demos Portal
            </a>
            <Button
              href="/contact"
              variant="outline"
              size="md"
              className="font-mono text-xs uppercase tracking-widest"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Contact Form
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

