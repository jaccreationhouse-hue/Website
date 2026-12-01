import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useTheme } from "@/context/ThemeContext";
import { Menu, X, ArrowUpRight, MessageCircle, ChevronDown } from "lucide-react";
import { NAV_LINKS, COMPANY_INFO } from "@/data/company.data";
import { cn } from "@/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const pathname = location.pathname;
  const { theme } = useTheme();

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
    setMobileServicesExpanded(false);
  }, [pathname]);

  // Close Services dropdown on outside click or Escape key
  useEffect(() => {
    if (!servicesDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesDropdownOpen]);

  if (isAdmin) return null;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.9)]"
            : "bg-white/80 dark:bg-black/80 backdrop-blur-sm border-b border-zinc-200/60 dark:border-white/10 py-4 sm:py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Official Logo (adapts to light/dark variant) */}
            <Logo size="md" variant={theme === "dark" ? "white" : "black"} />

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-zinc-100 dark:bg-black px-2.5 xl:px-4 py-1.5 rounded-full border border-zinc-250 dark:border-zinc-800">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.subItems && pathname.startsWith(link.href) && link.href !== "/");

                if (link.subItems) {
                  return (
                    <div
                      key={link.name}
                      ref={dropdownRef}
                      className="relative"
                    >
                      <button
                        type="button"
                        onClick={() => setServicesDropdownOpen((prev) => !prev)}
                        aria-expanded={servicesDropdownOpen}
                        aria-haspopup="true"
                        className={cn(
                          "px-2.5 xl:px-3.5 py-1.5 text-xs font-sans uppercase tracking-wider transition-all duration-200 rounded-full flex items-center gap-1 cursor-pointer",
                          isActive || servicesDropdownOpen
                            ? "text-black bg-white shadow-sm font-semibold dark:text-white dark:bg-white/15 dark:shadow-none"
                            : "text-zinc-600 hover:text-black hover:bg-white/60 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/5 font-medium"
                        )}
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          className={cn(
                            "w-3 h-3 text-zinc-500 dark:text-zinc-400 transition-transform duration-200",
                            servicesDropdownOpen && "rotate-180"
                          )}
                        />
                      </button>

                      {/* Services Dropdown Menu */}
                      {servicesDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg p-2 shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.95)] z-50">
                          <Link
                            to={link.href}
                            onClick={() => setServicesDropdownOpen(false)}
                            className={cn(
                              "block px-3 py-2 text-xs font-sans tracking-wide rounded transition-colors border-b border-zinc-200/70 dark:border-zinc-800 mb-1",
                              pathname === link.href
                                ? "text-black bg-zinc-100 dark:text-white dark:bg-zinc-900 font-semibold"
                                : "text-zinc-700 hover:text-black hover:bg-zinc-50 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-950 font-medium"
                            )}
                          >
                            All Services
                          </Link>
                          {link.subItems.map((sub) => (
                            <Link
                              key={sub.name}
                              to={sub.href}
                              onClick={() => setServicesDropdownOpen(false)}
                              className={cn(
                                "block px-3 py-2 text-xs font-sans tracking-wide rounded transition-colors",
                                pathname === sub.href
                                  ? "text-black bg-zinc-100 dark:text-white dark:bg-zinc-900 font-semibold"
                                  : "text-zinc-600 hover:text-black hover:bg-zinc-50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-950 font-normal"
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
                    to={link.href}
                    className={cn(
                      "px-2.5 xl:px-3.5 py-1.5 text-xs font-sans uppercase tracking-wider transition-all duration-200 rounded-full",
                      isActive
                        ? "text-black bg-white shadow-sm font-semibold dark:text-white dark:bg-white/15 dark:shadow-none"
                        : "text-zinc-600 hover:text-black hover:bg-white/60 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/5 font-medium"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Light / Dark Theme Icon */}
              <ThemeToggle size="md" />

              <Button
                href="/contact"
                variant="primary"
                size="sm"
                className="font-sans font-semibold text-xs uppercase tracking-wider"
                rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
              >
                Contact
              </Button>
            </div>

            {/* Mobile Menu Toggle & Theme Button */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Light / Dark Theme Icon */}
              <ThemeToggle size="sm" />

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="text-zinc-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 dark:bg-black/95 backdrop-blur-xl lg:hidden pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto border-b border-zinc-200 dark:border-zinc-800">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-850 pb-2">
              <span className="text-xs font-sans font-medium uppercase tracking-wider text-zinc-500">
                Menu &bull; {COMPANY_INFO.tagline}
              </span>
              <ThemeToggle showLabel size="sm" />
            </div>

            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <div key={link.name} className="border-b border-zinc-150 dark:border-zinc-900 py-2">
                    <div className="flex items-center justify-between">
                      <Link
                        to={link.href}
                        className={cn(
                          "py-1.5 text-base font-sans tracking-tight transition-colors",
                          isActive
                            ? "text-black dark:text-white font-semibold"
                            : "text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white font-medium"
                        )}
                      >
                        {link.name}
                      </Link>

                      {link.subItems ? (
                        <button
                          onClick={() => setMobileServicesExpanded(!mobileServicesExpanded)}
                          className="p-1.5 text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                          aria-label="Toggle services list"
                        >
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 transition-transform duration-200",
                              mobileServicesExpanded && "rotate-180"
                            )}
                          />
                        </button>
                      ) : (
                        <ArrowUpRight className="w-4 h-4 text-zinc-400 dark:text-zinc-600" />
                      )}
                    </div>

                    {link.subItems && mobileServicesExpanded && (
                      <div className="pl-3 mt-2 space-y-2 border-l border-zinc-300 dark:border-zinc-800 py-1">
                        {link.subItems.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.href}
                            className={cn(
                              "block text-xs py-1 transition-colors font-sans",
                              pathname === sub.href
                                ? "text-black dark:text-white font-semibold"
                                : "text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white font-normal"
                            )}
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

          <div className="space-y-3 pt-6 border-t border-zinc-200 dark:border-zinc-900">
            <Button
              href={COMPANY_INFO.whatsappUrl}
              variant="secondary"
              size="lg"
              className="w-full font-sans font-semibold text-xs uppercase tracking-wider"
              leftIcon={<MessageCircle className="w-4 h-4" />}
            >
              Chat on WhatsApp ({COMPANY_INFO.phone})
            </Button>
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full font-sans font-semibold text-xs uppercase tracking-wider"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Contact
            </Button>

            <p className="text-center text-[11px] font-mono text-zinc-500 pt-1">
              {COMPANY_INFO.name} &bull; {COMPANY_INFO.tagline}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
