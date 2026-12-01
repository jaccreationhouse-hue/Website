"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import {
  LayoutDashboard,
  Mail,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Shield,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth", { method: "DELETE" });
      router.push("/login");
      router.refresh();
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setLoggingOut(false);
    }
  };

  const navItems = [
    {
      name: "Dashboard Overview",
      href: "/admin",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      name: "Client Enquiries",
      href: "/admin/leads",
      icon: Mail,
      exact: false,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-[#09090b] border-r border-zinc-800 flex-col justify-between p-5 shrink-0">
        <div className="space-y-8">
          {/* Logo and Brand */}
          <div className="pt-2">
            <Logo size="sm" variant="white" withLink={false} />
            <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase bg-zinc-900 border border-zinc-800 text-zinc-400">
              <Shield className="w-3 h-3 text-white" />
              <span>Admin Console</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 px-3 mb-2">
              Management
            </div>
            {navItems.map((item) => {
              const isActive = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);

              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3.5 py-2.5 rounded text-xs font-mono tracking-wide uppercase transition-colors",
                    isActive
                      ? "bg-white text-black font-semibold"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="space-y-3 pt-6 border-t border-zinc-900">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 text-xs font-mono uppercase text-zinc-400 hover:text-white rounded hover:bg-zinc-900 transition-colors"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
          </Link>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-mono uppercase text-zinc-400 hover:text-white rounded hover:bg-zinc-900 transition-colors disabled:opacity-50"
          >
            <LogOut className="w-4 h-4" />
            <span>{loggingOut ? "Signing Out..." : "Sign Out"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-[#09090b] border-b border-zinc-800">
          <Logo size="sm" variant="white" withLink={false} />
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 text-zinc-400 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Mobile Sidebar Overlay */}
        {mobileSidebarOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-black/95 pt-20 px-6 pb-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">
                Navigation
              </div>
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded text-sm font-mono tracking-wider uppercase",
                      pathname === item.href
                        ? "bg-white text-black font-semibold"
                        : "text-zinc-300 hover:text-white hover:bg-zinc-900"
                    )}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-3 pt-6 border-t border-zinc-900">
              <Link
                href="/"
                className="block text-center py-2 text-xs font-mono uppercase text-zinc-400 hover:text-white border border-zinc-800 rounded"
              >
                Go to Public Website
              </Link>
              <button
                onClick={handleLogout}
                className="w-full py-2 text-xs font-mono uppercase text-black bg-white rounded font-semibold"
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        {/* Dashboard Content */}
        <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

