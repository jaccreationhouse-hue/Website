import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import {
  Megaphone,
  CheckCircle2,
  ArrowUpRight,
  MessageCircle,
  TrendingUp,
  Target,
  BarChart,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Digital Marketing",
  description:
    "Digital marketing services by JAC MediaLand IT Solutions. Targeted campaigns, performance marketing, and lead acquisition strategies.",
};

export default function DigitalMarketingPage() {
  const capabilities = [
    {
      title: "Targeted Advertising Campaigns",
      desc: "Planning, executing, and optimizing digital ad campaigns focused on reaching relevant decision-makers and qualified prospects.",
    },
    {
      title: "Performance & Conversion Optimization",
      desc: "Structuring digital conversion funnels and landing experiences designed to maximize action and reduce acquisition costs.",
    },
    {
      title: "Audience Research & Segmentation",
      desc: "Identifying demographic and behavioral audience segments to deliver personalized messaging that drives measurable response.",
    },
    {
      title: "Analytics & Attribution Reporting",
      desc: "Transparent tracking and comprehensive campaign reporting to monitor engagement, reach, and marketing return on investment.",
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
            <span className="text-white">Digital Marketing</span>
          </div>

          <div className="max-w-4xl space-y-4">
            <Badge variant="dot">Service &bull; DREAM ZONE</Badge>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Digital Marketing
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
              JAC MediaLand IT Solutions creates targeted digital marketing strategies
              designed to expand your audience, elevate brand visibility, and generate
              qualified customer enquiries.
            </p>
          </div>
        </div>

        {/* Overview Box */}
        <div className="bg-black border border-zinc-800 rounded-2xl p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                Strategic Approach
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Data-Driven Marketing Aligned with Business Growth
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Modern digital marketing requires deliberate strategy rather than guesswork.
                We analyze your business offering, identify the digital channels where your
                audience is most receptive, and execute campaigns with disciplined targeting
                and measurable tracking.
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
                  href="/contact?service=Digital%20Marketing"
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
                What We Deliver
              </h3>
              <ul className="space-y-2.5 text-xs text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Audience research and competitive market positioning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Multi-channel digital campaign setup and management</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Conversion rate optimization for campaign landing pages</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Retargeting strategies to re-engage prospective buyers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <span>Transparent performance tracking and regular reporting</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Marketing Capabilities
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
              Visit Our Demonstration Portal
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Explore interactive projects and solutions at service.jacmedialand.com.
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

