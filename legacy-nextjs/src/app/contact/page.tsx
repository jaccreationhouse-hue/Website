import React from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  MessageCircle,
  Globe,
  ArrowUpRight,
  Clock,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact JAC MediaLand IT Solutions. Send an enquiry for website development, mobile apps, UI/UX design, digital marketing, SEO, or social media management.",
};

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { service?: string };
}) {
  const initialService = searchParams?.service || "";

  return (
    <div className="pt-32 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="dot">Get In Touch &bull; DREAM ZONE</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Contact JAC MediaLand IT Solutions
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Reach out with your project details, questions, or collaboration enquiries.
            Our technical team will review your message promptly.
          </p>
        </div>

        {/* Main Grid: Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Direct Channels Column */}
          <div className="space-y-6">
            <div className="bg-black border border-zinc-800 rounded-xl p-6 space-y-5">
              <h3 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                Direct Communications
              </h3>

              {/* WhatsApp Card */}
              <div className="border border-zinc-800 rounded-lg p-4 bg-zinc-950 space-y-2">
                <div className="flex items-center gap-2 text-white font-medium text-sm">
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>WhatsApp Direct</span>
                </div>
                <p className="text-xs text-zinc-400">
                  Connect instantly with our team for quick questions and project discussions.
                </p>
                <a
                  href="https://wa.me/917338891367"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-mono text-white hover:underline pt-1"
                >
                  <span>+91 7338891367</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>

              {/* Official Website */}
              <div className="border border-zinc-800 rounded-lg p-4 bg-zinc-950 space-y-2">
                <div className="flex items-center gap-2 text-white font-medium text-sm">
                  <Globe className="w-4 h-4 text-white" />
                  <span>Official Website</span>
                </div>
                <p className="text-xs text-zinc-400">
                  Main corporate portal and company information.
                </p>
                <a
                  href="https://www.jacmedialand.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-mono text-white hover:underline pt-1"
                >
                  <span>www.jacmedialand.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>

              {/* Live Showcase */}
              <div className="border border-zinc-800 rounded-lg p-4 bg-zinc-950 space-y-2">
                <div className="flex items-center gap-2 text-white font-medium text-sm">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                  <span>Portfolio & Live Demos</span>
                </div>
                <p className="text-xs text-zinc-400">
                  Explore active project demonstrations.
                </p>
                <a
                  href="https://service.jacmedialand.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-mono text-white hover:underline pt-1"
                >
                  <span>service.jacmedialand.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>

            {/* Response Time Notice */}
            <div className="border border-zinc-800 rounded-xl p-5 bg-zinc-950 text-xs text-zinc-400 space-y-2">
              <div className="flex items-center gap-2 text-white font-semibold font-mono uppercase tracking-wider">
                <Clock className="w-4 h-4 text-white" />
                <span>Response Commitment</span>
              </div>
              <p className="leading-relaxed">
                Enquiries submitted through this form are logged directly to our
                management system. We aim to respond within 24 business hours.
              </p>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-2">
            <ContactForm initialService={initialService} />
          </div>
        </div>
      </div>
    </div>
  );
}

