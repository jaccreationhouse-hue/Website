import React, { useState } from "react";
import { Link, useLocation, useNavigate, Outlet, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard,
  Mail,
  Briefcase,
  Layers,
  GraduationCap,
  Users,
  Settings,
  UserCog,
  UserCheck,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Shield,
} from "lucide-react";
import { cn } from "@/utils";

const FRONTEND_URL = import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";

export function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading, logout } = useAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-xs font-mono text-zinc-500">
        Verifying administrative session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: pathname }} />;
  }

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    navigate("/login");
  };

  const navGroups = [
    {
      label: "Overview",
      items: [
        { name: "Dashboard", href: "/", icon: LayoutDashboard, exact: true },
        { name: "Enquiries", href: "/inquiries", icon: Mail, exact: false },
      ],
    },
    {
      label: "Content & Pages",
      items: [
        { name: "Portfolio", href: "/portfolio", icon: Briefcase, exact: false },
        { name: "Services", href: "/services", icon: Layers, exact: false },
        { name: "Careers & Jobs", href: "/careers", icon: Users, exact: false },
        { name: "Programs", href: "/programs", icon: GraduationCap, exact: false },
      ],
    },
    {
      label: "Administration",
      items: [
        { name: "Employees", href: "/employees", icon: UserCheck, exact: false },
        { name: "Site Settings", href: "/settings", icon: Settings, exact: false },
        { name: "Admin Users", href: "/users", icon: UserCog, exact: false },
      ],
    },
  ];

  const renderNav = (onNavigate?: () => void) => (
    <div className="space-y-6">
      {navGroups.map((group) => (
        <div key={group.label} className="space-y-1">
          <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 px-3 mb-1.5">
            {group.label}
          </div>
          {group.items.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 px-3.5 py-2.5 rounded text-xs font-mono tracking-wide uppercase transition-colors",
                  isActive
                    ? "bg-white text-black font-semibold"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-[#09090b] border-r border-zinc-800 flex-col justify-between p-5 shrink-0">
        <div className="space-y-7">
          <div className="pt-1">
            <div className="text-base font-extrabold tracking-tight text-white">
              JAC <span className="text-zinc-400 font-normal">MediaLand</span>
            </div>
            <div className="mt-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase bg-zinc-900 border border-zinc-800 text-zinc-300">
              <Shield className="w-3 h-3 text-white" />
              <span>Admin Console</span>
            </div>
            {user && (
              <div className="mt-2.5 text-[11px] font-mono text-zinc-500 truncate">
                {user.email} &bull; {user.role}
              </div>
            )}
          </div>

          {renderNav()}
        </div>

        <div className="space-y-2 pt-6 border-t border-zinc-900">
          <a
            href={FRONTEND_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2 text-xs font-mono uppercase text-zinc-400 hover:text-white rounded hover:bg-zinc-900 transition-colors"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
          </a>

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
          <div className="text-sm font-bold tracking-tight text-white">
            JAC MediaLand <span className="text-zinc-400 font-mono text-xs">ADMIN</span>
          </div>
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
          <div className="md:hidden fixed inset-0 z-50 bg-black/95 pt-16 px-6 pb-6 overflow-y-auto flex flex-col justify-between">
            {renderNav(() => setMobileSidebarOpen(false))}
            <div className="space-y-3 pt-6 mt-6 border-t border-zinc-900">
              <a
                href={FRONTEND_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-2 text-xs font-mono uppercase text-zinc-400 hover:text-white border border-zinc-800 rounded"
              >
                Open Live Website
              </a>
              <button
                onClick={handleLogout}
                className="w-full py-2 text-xs font-mono uppercase text-black bg-white rounded font-semibold"
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
