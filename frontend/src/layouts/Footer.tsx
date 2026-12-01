import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";
import { useTheme } from "@/context/ThemeContext";
import { ArrowUpRight, MessageCircle, MapPin } from "lucide-react";

export function Footer() {
  const location = useLocation();
  const pathname = location.pathname;
  const { theme } = useTheme();

  // Hide public footer on admin pages
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-zinc-50 dark:bg-black border-t border-zinc-200 dark:border-zinc-850 text-zinc-600 dark:text-zinc-400 font-sans transition-colors duration-300">
      {/* Top Banner */}
      <div className="border-b border-zinc-200 dark:border-zinc-900 bg-zinc-100/70 dark:bg-zinc-950/70 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-sans font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1">
                DREAM ZONE &bull; JAC MediaLand IT Solutions
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-900 dark:text-white tracking-tight">
                Empowering businesses with modern digital solutions.
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/917338891367"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded text-xs font-sans font-semibold uppercase tracking-wider bg-black dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm dark:shadow-[0_0_20px_rgba(255,255,255,0.15)]"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp Us
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded text-xs font-sans font-semibold uppercase tracking-wider text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700 hover:border-black dark:hover:border-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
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
            <Logo size="lg" variant={theme === "dark" ? "white" : "black"} />
            <p className="text-xs font-sans font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Tagline: DREAM ZONE
            </p>
            <p className="text-sm font-sans font-normal text-zinc-600 dark:text-zinc-400 leading-relaxed">
              JAC MediaLand IT Solutions provides professional website development,
              mobile applications, UI/UX design, digital marketing, search engine
              optimization (SEO), and social media management.
            </p>
          </div>

          {/* Official Services Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm font-sans font-normal">
              <li>
                <Link
                  to="/services/website-development"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/mobile-app-development"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ui-ux-design"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  to="/services/digital-marketing"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/seo"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Search Engine Optimization (SEO)
                </Link>
              </li>
              <li>
                <Link
                  to="/services/social-media-management"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Social Media Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm font-sans font-normal">
              <li>
                <Link
                  to="/about"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/programs"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Our Programs
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Portfolio & Live Work
                </Link>
              </li>
              <li>
                <Link
                  to="/careers"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="/other-services"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Other Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Channels & Verification Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
              Official Channels
            </h4>
            <ul className="space-y-3 text-sm font-sans">
              <li>
                <span className="block text-xs font-sans font-medium text-zinc-500 uppercase tracking-wider">
                  Corporate Website
                </span>
                <a
                  href="https://www.jacmedialand.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-800 dark:text-zinc-200 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1.5 font-normal"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  jacmedialand.com
                </a>
              </li>
              <li>
                <span className="block text-xs font-sans font-medium text-zinc-500 uppercase tracking-wider">
                  Live Showcase Server
                </span>
                <a
                  href="https://service.jacmedialand.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-800 dark:text-zinc-200 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1.5 font-normal"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  service.jacmedialand.com
                </a>
              </li>
              <li>
                <span className="block text-xs font-sans font-medium text-zinc-500 uppercase tracking-wider">
                  WhatsApp Support
                </span>
                <a
                  href="https://wa.me/917338891367"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-800 dark:text-zinc-200 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1.5 font-normal"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  +91 7338891367
                </a>
              </li>
              <li>
                <span className="block text-xs font-sans font-medium text-zinc-500 uppercase tracking-wider">
                  Office Address
                </span>
                <div className="text-zinc-800 dark:text-zinc-200 text-xs font-normal leading-relaxed pt-0.5 flex items-start gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 shrink-0 mt-0.5" />
                  <span>
                    NGS Complex, Chennimalai Rd, near Erode Art&apos;s and Science College, Rangampalayam, Erode, Tamil Nadu 638009
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans font-normal text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} JAC MediaLand IT Solutions. All rights reserved. &bull; DREAM ZONE
          </div>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              className="hover:text-black dark:hover:text-zinc-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-zinc-300 dark:text-zinc-800">&bull;</span>
            <Link
              to="/terms-and-conditions"
              className="hover:text-black dark:hover:text-zinc-300 transition-colors"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
