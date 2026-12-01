"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { ArrowUpRight, MessageCircle, Globe, ShieldCheck, MapPin } from "lucide-react";

export function Footer() {
  const pathname = usePathname();

  // Hide public footer on admin pages
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-black border-t border-zinc-800 text-zinc-400 font-sans">
      {/* Top Banner */}
      <div className="border-b border-zinc-900 bg-zinc-950/70 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block mb-1">
                DREAM ZONE &bull; JAC MediaLand IT Solutions
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Empowering businesses with modern digital solutions.
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/917338891367"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded text-xs font-mono uppercase tracking-wider font-semibold bg-white text-black hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)]"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp Us
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded text-xs font-mono uppercase tracking-wider font-medium text-white border border-zinc-700 hover:border-white hover:bg-white/5 transition-colors"
              >
                Send Enquiry
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Logo size="lg" variant="white" />
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              Tagline: DREAM ZONE
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              JAC MediaLand IT Solutions provides professional website development,
              mobile applications, UI/UX design, digital marketing, search engine
              optimization (SEO), and social media management.
            </p>
          </div>

          {/* Official Services Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/website-development"
                  className="hover:text-white transition-colors"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-app-development"
                  className="hover:text-white transition-colors"
                >
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ui-ux-design"
                  className="hover:text-white transition-colors"
                >
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/digital-marketing"
                  className="hover:text-white transition-colors"
                >
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/seo"
                  className="hover:text-white transition-colors"
                >
                  Search Engine Optimization (SEO)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/social-media-management"
                  className="hover:text-white transition-colors"
                >
                  Social Media Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio & Live Demos
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-white transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Channels Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              Official Channels
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <span className="block text-xs font-mono text-zinc-500 uppercase">
                  Official Website
                </span>
                <a
                  href="https://www.jacmedialand.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5" />
                  jacmedialand.com
                </a>
              </li>
              <li>
                <span className="block text-xs font-mono text-zinc-500 uppercase">
                  Portfolio & Live Demos
                </span>
                <a
                  href="https://service.jacmedialand.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  service.jacmedialand.com
                </a>
              </li>
              <li>
                <span className="block text-xs font-mono text-zinc-500 uppercase">
                  WhatsApp Support
                </span>
                <a
                  href="https://wa.me/917338891367"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  +91 7338891367
                </a>
              </li>
              <li>
                <span className="block text-xs font-mono text-zinc-500 uppercase">
                  Office Address
                </span>
                <div className="text-zinc-200 text-xs leading-relaxed pt-1 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                  <span>
                    NGS Complex, Chennimalai Rd, near Erode Art&apos;s and Science College, Rangampalayam, Erode, Tamil Nadu 638009
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-16 pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} JAC MediaLand IT Solutions. All rights reserved. &bull; DREAM ZONE
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-zinc-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-zinc-800">&bull;</span>
            <Link
              href="/terms-and-conditions"
              className="hover:text-zinc-300 transition-colors"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
