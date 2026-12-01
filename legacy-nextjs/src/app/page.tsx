import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import {
  ArrowUpRight,
  Code,
  Smartphone,
  Palette,
  Megaphone,
  Search,
  Share2,
  MessageCircle,
  ExternalLink,
  Layers,
} from "lucide-react";

export default function HomePage() {
  const services = [
    {
      title: "Website Development",
      slug: "website-development",
      description:
        "Custom responsive websites, enterprise web applications, and corporate platforms built with modern technologies for speed and reliability.",
      icon: Code,
    },
    {
      title: "Mobile App Development",
      slug: "mobile-app-development",
      description:
        "Native and cross-platform mobile solutions for iOS and Android engineered for seamless user experiences and robust backend performance.",
      icon: Smartphone,
    },
    {
      title: "UI/UX Design",
      slug: "ui-ux-design",
      description:
        "User-centered interface design, wireframes, interactive prototypes, and design systems crafted for intuitive digital interaction.",
      icon: Palette,
    },
    {
      title: "Digital Marketing",
      slug: "digital-marketing",
      description:
        "Strategic digital marketing campaigns, performance advertising, and audience targeting to expand brand reach and generate qualified enquiries.",
      icon: Megaphone,
    },
    {
      title: "Search Engine Optimization (SEO)",
      slug: "seo",
      description:
        "Technical SEO, on-page optimization, keyword architecture, and search visibility strategies to drive long-term organic web traffic.",
      icon: Search,
    },
    {
      title: "Social Media Management",
      slug: "social-media-management",
      description:
        "End-to-end social media strategy, content planning, audience engagement, and brand reputation management across major platforms.",
      icon: Share2,
    },
  ];

  return (
    <div className="relative pt-32 pb-20 overflow-hidden font-sans">
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center">
            <Badge variant="dot" className="border-zinc-700 bg-zinc-950/80">
              JAC MediaLand IT Solutions &bull; DREAM ZONE
            </Badge>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
            Professional IT Solutions for Modern Business
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            We provide end-to-end technology and digital services—spanning custom website
            development, mobile apps, UI/UX design, digital marketing, SEO, and social
            media management.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              href="/services"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto font-mono text-xs uppercase tracking-widest"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Explore Services
            </Button>
            <a
              href="https://wa.me/917338891367"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded text-xs font-mono uppercase tracking-widest font-semibold border border-zinc-700 text-white bg-black hover:border-white hover:bg-zinc-900 transition-colors"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-zinc-900">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block mb-2">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Our Core Services
            </h2>
          </div>
          <Link
            href="/services"
            className="mt-4 md:mt-0 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <span>View All Services Detail</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group block"
              >
                <Card
                  variant="interactive"
                  className="h-full flex flex-col justify-between group-hover:border-zinc-500"
                >
                  <CardHeader>
                    <div className="w-12 h-12 rounded bg-white text-black flex items-center justify-center mb-5 transition-transform group-hover:scale-105">
                      <Icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-xl group-hover:underline underline-offset-4 decoration-white/40">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="mt-2 text-zinc-400">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                  <div className="pt-4 border-t border-zinc-900 flex items-center justify-between text-xs font-mono text-zinc-500 group-hover:text-white transition-colors">
                    <span>Learn More</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Live Demos & Portfolio Teaser */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-zinc-900">
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <Badge variant="outline">Live Showcase</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Explore Our Portfolio & Interactive Demos
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Experience our work live. Browse actual interactive demos and solutions
                hosted on our dedicated demonstration portal.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="https://service.jacmedialand.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded text-xs font-mono uppercase tracking-widest font-semibold bg-white text-black hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                >
                  Visit Live Demos
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center px-6 py-3 rounded text-xs font-mono uppercase tracking-widest font-medium border border-zinc-700 text-white hover:border-white hover:bg-white/5 transition-colors"
                >
                  Portfolio Overview
                </Link>
              </div>
            </div>

            <div className="border border-zinc-800 rounded-xl bg-black p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                <span className="text-xs font-mono text-zinc-400">Portal Address</span>
                <span className="text-xs font-mono text-white">service.jacmedialand.com</span>
              </div>
              <div className="space-y-2 text-xs text-zinc-400 font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span>Interactive project demonstrations</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span>Responsive web and application previews</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span>UI/UX layouts & digital designs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-zinc-900">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block mb-2">
            Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Our Structured Process
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            A clear, transparent approach from initial discussion to project delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: "01",
              title: "Requirement Analysis",
              desc: "Understanding your business goals, target audience, and specific technical specifications.",
            },
            {
              step: "02",
              title: "Design & Planning",
              desc: "Creating structural wireframes, visual design layouts, and technical development roadmaps.",
            },
            {
              step: "03",
              title: "Development & Testing",
              desc: "Writing clean, standard code with thorough testing across devices and screen sizes.",
            },
            {
              step: "04",
              title: "Deployment & Support",
              desc: "Launching the project with post-deployment verification and continuous technical support.",
            },
          ].map((proc) => (
            <div
              key={proc.step}
              className="bg-black border border-zinc-800 rounded-xl p-6 relative flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-extrabold font-mono text-zinc-700 block mb-4">
                  {proc.step}
                </span>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {proc.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {proc.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/process"
            className="text-xs font-mono uppercase tracking-widest text-zinc-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Read full process details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-zinc-900">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <Badge variant="subtle">DREAM ZONE</Badge>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Have a project in mind? Let&apos;s talk.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Reach out through our online contact form or message our team directly on
            WhatsApp for immediate assistance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto font-mono text-xs uppercase tracking-widest"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Go to Contact Form
            </Button>
            <a
              href="https://wa.me/917338891367"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded text-xs font-mono uppercase tracking-widest font-semibold border border-zinc-700 text-white bg-black hover:border-white hover:bg-zinc-900 transition-colors"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat on WhatsApp: +91 7338891367
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
