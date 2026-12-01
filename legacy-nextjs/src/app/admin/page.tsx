"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import {
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  RefreshCw,
  FolderOpen,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

interface StatsData {
  metrics: {
    total: number;
    new: number;
    inProgress: number;
    contacted: number;
    closed: number;
  };
  byService: Array<{ service: string | null; _count: { id: number } }>;
  recent: Array<{
    id: string;
    name: string;
    email: string;
    phone: string | null;
    company: string | null;
    service: string | null;
    subject: string;
    message: string;
    status: string;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/stats");
      if (!res.ok) throw new Error("Failed to load statistics.");
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || "Failed to fetch stats.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="space-y-10 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <Badge variant="dot">JAC MediaLand IT Solutions</Badge>
            <span className="text-xs font-mono uppercase text-zinc-500">
              DREAM ZONE
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Administrative Console
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchStats}
            isLoading={loading}
            className="font-mono text-xs uppercase"
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Refresh
          </Button>

          <Button
            href="/admin/leads"
            variant="primary"
            size="sm"
            className="font-mono text-xs uppercase"
            rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
          >
            Manage Enquiries
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded bg-zinc-950 border border-white text-xs font-mono text-zinc-300">
          {error}
        </div>
      )}

      {/* KPI Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card variant="default">
          <CardHeader className="mb-0">
            <span className="text-xs font-mono uppercase text-zinc-500 block mb-1">
              Total Enquiries
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white font-mono">
                {data ? data.metrics.total : "—"}
              </span>
              <Mail className="w-5 h-5 text-zinc-500" />
            </div>
            <p className="text-[11px] font-mono text-zinc-500 mt-2">
              All time client submissions
            </p>
          </CardHeader>
        </Card>

        <Card variant="default">
          <CardHeader className="mb-0">
            <span className="text-xs font-mono uppercase text-zinc-400 block mb-1">
              New Enquiries
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white font-mono">
                {data ? data.metrics.new : "—"}
              </span>
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <p className="text-[11px] font-mono text-zinc-400 mt-2">
              Awaiting review and initial contact
            </p>
          </CardHeader>
        </Card>

        <Card variant="default">
          <CardHeader className="mb-0">
            <span className="text-xs font-mono uppercase text-zinc-500 block mb-1">
              In Progress
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white font-mono">
                {data ? data.metrics.inProgress : "—"}
              </span>
              <Clock className="w-5 h-5 text-zinc-500" />
            </div>
            <p className="text-[11px] font-mono text-zinc-500 mt-2">
              Discussions currently active
            </p>
          </CardHeader>
        </Card>

        <Card variant="default">
          <CardHeader className="mb-0">
            <span className="text-xs font-mono uppercase text-zinc-500 block mb-1">
              Completed / Contacted
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white font-mono">
                {data ? data.metrics.contacted + data.metrics.closed : "—"}
              </span>
              <CheckCircle2 className="w-5 h-5 text-zinc-500" />
            </div>
            <p className="text-[11px] font-mono text-zinc-500 mt-2">
              Contacted and closed enquiries
            </p>
          </CardHeader>
        </Card>
      </div>

      {/* Breakdown by Service & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Service Interest Breakdown */}
        <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-mono uppercase tracking-widest text-white font-semibold">
            Enquiries by Service
          </h2>
          <div className="space-y-3 pt-2">
            {data && data.byService && data.byService.length > 0 ? (
              data.byService.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b border-zinc-900 pb-2 text-xs"
                >
                  <span className="text-zinc-300">
                    {item.service || "Unspecified Service"}
                  </span>
                  <span className="font-mono text-white font-semibold">
                    {item._count.id}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs font-mono text-zinc-500 py-4">
                No service categorized enquiries yet.
              </p>
            )}
          </div>
        </div>

        {/* Recent Enquiries List */}
        <div className="lg:col-span-2 bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <h2 className="text-sm font-mono uppercase tracking-widest text-white font-semibold">
              Recent Submissions
            </h2>
            <Link
              href="/admin/leads"
              className="text-xs font-mono uppercase text-zinc-400 hover:text-white flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {data && data.recent && data.recent.length > 0 ? (
              data.recent.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded border border-zinc-900 bg-black hover:border-zinc-800 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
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
                    <p className="text-zinc-400 line-clamp-1 italic">
                      &quot;{inq.message}&quot;
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-end justify-between sm:justify-center shrink-0">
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

