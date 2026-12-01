import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "@/services/api";
import { Button, PageHeader } from "@/components/ui/UiPrimitives";
import {
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  RefreshCw,
  Briefcase,
  Layers,
  Users,
  GraduationCap,
  UserCog,
  UserCheck,
} from "lucide-react";
import { formatDate } from "@/utils";

interface StatsData {
  metrics: {
    total: number;
    new: number;
    inProgress: number;
    contacted: number;
    closed: number;
  };
  overview?: {
    portfolioCount: number;
    servicesCount: number;
    jobsCount: number;
    applicationsCount: number;
    newApplicationsCount: number;
    programsCount: number;
    usersCount: number;
    employeesCount?: number;
  };
  byService: Array<{ _id: string | null; count: number }>;
  recent: Array<{
    _id: string;
    name: string;
    email: string;
    service?: string;
    subject: string;
    message: string;
    status: string;
    createdAt: string;
  }>;
}

export function DashboardPage() {
  const [data, setData] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/admin/stats");
      setData(res.data);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to fetch dashboard stats.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const timer = setInterval(fetchStats, 10000);
    return () => clearInterval(timer);
  }, []);

  const kpis = [
    {
      label: "Total Enquiries",
      value: data?.metrics.total ?? "—",
      sub: "All time client submissions",
      icon: Mail,
    },
    {
      label: "New Enquiries",
      value: data?.metrics.new ?? "—",
      sub: "Awaiting initial review",
      icon: AlertCircle,
    },
    {
      label: "In Progress",
      value: data?.metrics.inProgress ?? "—",
      sub: "Active client discussions",
      icon: Clock,
    },
    {
      label: "Completed / Contacted",
      value: data ? data.metrics.contacted + data.metrics.closed : "—",
      sub: "Contacted and closed leads",
      icon: CheckCircle2,
    },
  ];

  const moduleCards = [
    {
      title: "Portfolio Projects",
      count: data?.overview?.portfolioCount ?? "—",
      href: "/portfolio",
      icon: Briefcase,
      desc: "Manage showcase items & uploads",
    },
    {
      title: "Official Services",
      count: data?.overview?.servicesCount ?? "—",
      href: "/services",
      icon: Layers,
      desc: "Edit service offerings & features",
    },
    {
      title: "Careers & Applications",
      count: data?.overview
        ? `${data.overview.jobsCount} Jobs / ${data.overview.applicationsCount} Apps`
        : "—",
      href: "/careers",
      icon: Users,
      desc: `${data?.overview?.newApplicationsCount ?? 0} new applicant(s)`,
    },
    {
      title: "Programs & Training",
      count: data?.overview?.programsCount ?? "—",
      href: "/programs",
      icon: GraduationCap,
      desc: "Internships, bootcamps & workshops",
    },
    {
      title: "Employees",
      count: data?.overview?.employeesCount ?? "—",
      href: "/employees",
      icon: UserCheck,
      desc: "Active team & staff directory",
    },
    {
      title: "Admin Accounts",
      count: data?.overview?.usersCount ?? "—",
      href: "/users",
      icon: UserCog,
      desc: "Manage roles & console access",
    },
  ];

  return (
    <div className="space-y-10 max-w-7xl mx-auto">
      <PageHeader
        badge="Overview"
        title="Administrative Console"
        subtitle="Unified control center for enquiries, pages, content, careers, and site settings."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchStats}
              isLoading={loading}
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            >
              Refresh
            </Button>
            <Link to="/inquiries">
              <Button variant="primary" size="sm">
                Manage Enquiries
              </Button>
            </Link>
          </>
        }
      />

      {error && (
        <div className="p-4 rounded bg-red-950/40 border border-red-900 text-xs font-mono text-red-200">
          {error}
        </div>
      )}

      {/* Enquiry KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-[#09090b] border border-zinc-800 rounded-xl p-5 space-y-2"
            >
              <span className="text-[11px] font-mono uppercase text-zinc-400 block">
                {kpi.label}
              </span>
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-extrabold text-white font-mono">
                  {kpi.value}
                </span>
                <Icon className="w-5 h-5 text-zinc-500" />
              </div>
              <p className="text-[11px] font-mono text-zinc-500">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Content & Page Modules */}
      <div className="space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
          Page & Content Modules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {moduleCards.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.title}
                to={mod.href}
                className="bg-[#09090b] border border-zinc-800 hover:border-zinc-500 rounded-xl p-4 transition-colors flex flex-col justify-between space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{mod.title}</div>
                  <div className="text-xs font-mono text-zinc-300 mt-0.5">{mod.count}</div>
                  <div className="text-[11px] text-zinc-500 mt-1">{mod.desc}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Service Breakdown & Recent Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-mono uppercase tracking-widest text-white font-semibold">
            Enquiries by Service
          </h2>
          <div className="space-y-3 pt-2">
            {data?.byService && data.byService.length > 0 ? (
              data.byService.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b border-zinc-900 pb-2 text-xs"
                >
                  <span className="text-zinc-300">{item._id || "Unspecified Service"}</span>
                  <span className="font-mono text-white font-semibold">{item.count}</span>
                </div>
              ))
            ) : (
              <p className="text-xs font-mono text-zinc-500 py-4">
                No service categorized enquiries yet.
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <h2 className="text-sm font-mono uppercase tracking-widest text-white font-semibold">
              Recent Submissions
            </h2>
            <Link
              to="/inquiries"
              className="text-xs font-mono uppercase text-zinc-400 hover:text-white flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {data?.recent && data.recent.length > 0 ? (
              data.recent.map((inq) => (
                <div
                  key={inq._id}
                  className="p-4 rounded border border-zinc-900 bg-black flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{inq.name}</span>
                      <span className="text-zinc-500">&bull;</span>
                      <span className="text-zinc-400">{inq.email}</span>
                    </div>
                    <div className="text-zinc-400">
                      <span className="text-zinc-500">Service:</span>{" "}
                      {inq.service || "General Enquiry"}
                    </div>
                    <p className="text-zinc-400 line-clamp-1 italic">&quot;{inq.message}&quot;</p>
                  </div>
                  <div className="flex sm:flex-col items-end justify-between shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                        inq.status === "NEW"
                          ? "bg-white text-black font-semibold"
                          : "bg-zinc-900 border border-zinc-800 text-zinc-300"
                      }`}
                    >
                      {inq.status}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500 mt-1">
                      {formatDate(inq.createdAt)}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-xs font-mono text-zinc-500">
                No recent submissions logged in database.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
