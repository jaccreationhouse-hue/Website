"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Menu, X, ArrowUpRight, ShieldCheck, MessageCircle, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "About Us", href: "/about" },
  {
    name: "Services",
    href: "/services",
    subItems: [
      { name: "Website Development", href: "/services/website-development" },
      { name: "Mobile App Development", href: "/services/mobile-app-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "Digital Marketing", href: "/services/digital-marketing" },
      { name: "SEO", href: "/services/seo" },
      { name: "Social Media Management", href: "/services/social-media-management" },
    ],
  },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Our Process", href: "/process" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const pathname = usePathname();

  // Hide public navbar on admin pages
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  if (isAdmin) return null;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-black/95 backdrop-blur-md border-b border-zinc-800 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.9)]"
            : "bg-black/80 backdrop-blur-sm border-b border-white/10 py-4 sm:py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Official Logo */}
            <Logo size="md" variant="white" />

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-black px-4 py-1.5 rounded-full border border-zinc-800">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.subItems && pathname.startsWith(link.href));

                if (link.subItems) {
                  return (
                    <div
                      key={link.name}
                      className="relative"
                      onMouseEnter={() => setServicesDropdownOpen(true)}
                      onMouseLeave={() => setServicesDropdownOpen(false)}
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          "px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest transition-all duration-200 rounded-full flex items-center gap-1",
                          isActive
                            ? "text-white bg-white/15 font-semibold"
                            : "text-zinc-400 hover:text-white hover:bg-white/5"
                        )}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="w-3 h-3 text-zinc-400" />
                      </Link>

                      {/* Services Dropdown Menu */}
                      {servicesDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 w-64 bg-black border border-zinc-800 rounded-lg p-2 shadow-[0_10px_30px_rgba(0,0,0,0.95)] z-50">
                          {link.subItems.map((sub) => (
                            <Link
                              key={sub.name}
                              href={sub.href}
                              className={cn(
                                "block px-3 py-2 text-xs font-sans tracking-wide rounded transition-colors",
                                pathname === sub.href
                                  ? "text-white bg-zinc-900 font-medium"
                                  : "text-zinc-400 hover:text-white hover:bg-zinc-950"
                              )}
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest transition-all duration-200 rounded-full",
                      isActive
                        ? "text-white bg-white/15 font-semibold"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* WhatsApp Quick Chat */}
              <a
                href="https://wa.me/917338891367"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white px-3 py-2 transition-colors flex items-center gap-1.5 border border-zinc-800 rounded hover:border-zinc-600 bg-zinc-950"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>

              <Link
                href="/login"
                className="text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white px-2.5 py-2 transition-colors flex items-center gap-1"
                title="Admin Management Portal"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Portal</span>
              </Link>

              <Button
                href="/contact"
                variant="primary"
                size="sm"
                className="font-mono text-xs uppercase tracking-wider"
                rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
              >
                Contact Us
              </Button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href="https://wa.me/917338891367"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-zinc-300 hover:text-white border border-zinc-800 rounded bg-zinc-950"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="text-white hover:bg-white/10"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl lg:hidden pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto border-b border-zinc-800">
          <div className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">
              Menu &bull; DREAM ZONE
            </div>
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <div key={link.name} className="border-b border-zinc-900 py-2">
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center justify-between py-1.5 text-base font-medium tracking-tight transition-colors",
                        isActive ? "text-white font-semibold" : "text-zinc-300 hover:text-white"
                      )}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-600" />
                    </Link>

                    {link.subItems && (
                      <div className="pl-3 mt-1.5 space-y-1 border-l border-zinc-800">
                        {link.subItems.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className="block py-1 text-xs text-zinc-400 hover:text-white transition-colors"
                          >
                            &bull; {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 pt-6 border-t border-zinc-900">
            <Button
              href="https://wa.me/917338891367"
              variant="secondary"
              size="lg"
              className="w-full font-mono text-xs uppercase tracking-widest"
              leftIcon={<MessageCircle className="w-4 h-4" />}
            >
              Chat on WhatsApp
            </Button>
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full font-mono text-xs uppercase tracking-widest"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Contact JAC MediaLand
            </Button>
            <Button
              href="/login"
              variant="outline"
              size="sm"
              className="w-full font-mono text-xs uppercase tracking-widest"
              leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}
            >
              Admin Portal
            </Button>

            <p className="text-center text-[11px] font-mono text-zinc-500 pt-1">
              JAC MediaLand IT Solutions &bull; DREAM ZONE
            </p>
          </div>
        </div>
      )}
    </>
  );
}
