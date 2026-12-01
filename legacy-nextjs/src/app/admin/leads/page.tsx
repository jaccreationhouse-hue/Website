"use client";

import React, { useState, useEffect } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Search,
  RefreshCw,
  Trash2,
  MessageCircle,
  Mail,
  Phone,
  Building,
  Check,
  ChevronDown,
  X,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string;
  service: string | null;
  message: string;
  status: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function AdminLeadsPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [internalNote, setInternalNote] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const url = new URL("/api/admin/inquiries", window.location.origin);
      if (search) url.searchParams.set("search", search);
      if (statusFilter !== "ALL") url.searchParams.set("status", statusFilter);

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to load enquiries");
      const data = await res.json();
      setInquiries(data.inquiries || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, [statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchInquiries();
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdating(true);
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
        );
        if (selectedInquiry && selectedInquiry.id === id) {
          setSelectedInquiry((prev) => prev ? { ...prev, status: newStatus } : null);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedInquiry) return;
    setUpdating(true);
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selectedInquiry.id, notes: internalNote }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((item) =>
            item.id === selectedInquiry.id ? { ...item, notes: internalNote } : item
          )
        );
        setSelectedInquiry((prev) => prev ? { ...prev, notes: internalNote } : null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this enquiry record?")) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/inquiries?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
        if (selectedInquiry?.id === id) {
          setSelectedInquiry(null);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const openModal = (inq: Inquiry) => {
    setSelectedInquiry(inq);
    setInternalNote(inq.notes || "");
  };

  const statuses = ["ALL", "NEW", "IN_PROGRESS", "CONTACTED", "CLOSED"];

  return (
    <div className="space-y-8 max-w-7xl mx-auto font-sans">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <Badge variant="dot">Lead Pipeline</Badge>
            <span className="text-xs font-mono uppercase text-zinc-500">
              JAC MediaLand IT Solutions
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Client Enquiries & Messages
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchInquiries}
            isLoading={loading}
            className="font-mono text-xs uppercase"
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Status Filter Buttons */}
        <div className="flex flex-wrap gap-1.5 bg-black p-1 rounded border border-zinc-800">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                statusFilter === st
                  ? "bg-white text-black font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 max-w-md w-full">
          <Input
            placeholder="Search by name, email, company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 text-xs"
          />
          <Button
            type="submit"
            variant="secondary"
            size="sm"
            className="font-mono text-xs uppercase h-10 px-4"
          >
            Search
          </Button>
        </form>
      </div>

      {/* Enquiries Table */}
      <div className="bg-[#09090b] border border-zinc-800 rounded-xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-black text-zinc-400 font-mono uppercase tracking-wider">
                <th className="py-3.5 px-4">Client Name</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Service Required</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-500 font-mono">
                    Loading client enquiries...
                  </td>
                </tr>
              ) : inquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-zinc-500 font-mono">
                    No enquiries found matching criteria.
                  </td>
                </tr>
              ) : (
                inquiries.map((inq) => (
                  <tr
                    key={inq.id}
                    className="hover:bg-zinc-950 transition-colors cursor-pointer group"
                    onClick={() => openModal(inq)}
                  >
                    <td className="py-4 px-4">
                      <div className="font-semibold text-white group-hover:underline">
                        {inq.name}
                      </div>
                      {inq.company && (
                        <div className="text-[11px] text-zinc-400 flex items-center gap-1 mt-0.5">
                          <Building className="w-3 h-3 text-zinc-500" />
                          <span>{inq.company}</span>
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4 font-mono text-[11px]">
                      <div className="text-zinc-300">{inq.email}</div>
                      {inq.phone && (
                        <div className="text-zinc-400 mt-0.5">{inq.phone}</div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-zinc-200 font-medium">
                        {inq.service || "General Enquiry"}
                      </span>
                      <div className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">
                        {inq.subject}
                      </div>
                    </td>
                    <td className="py-4 px-4 font-mono text-[11px] text-zinc-400 whitespace-nowrap">
                      {formatDate(inq.createdAt)}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-mono uppercase ${
                          inq.status === "NEW"
                            ? "bg-white text-black font-semibold"
                            : inq.status === "IN_PROGRESS"
                            ? "bg-zinc-800 text-zinc-200 border border-zinc-700"
                            : inq.status === "CONTACTED"
                            ? "bg-black border border-white text-white font-medium"
                            : "bg-zinc-900 text-zinc-400"
                        }`}
                      >
                        {inq.status}
                      </span>
                    </td>
                    <td
                      className="py-4 px-4 text-right space-x-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => openModal(inq)}
                        className="px-2.5 py-1 rounded bg-black border border-zinc-800 text-white hover:border-zinc-500 text-[11px] font-mono"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDelete(inq.id)}
                        className="p-1 text-zinc-500 hover:text-white transition-colors"
                        title="Delete Enquiry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#09090b] border border-zinc-800 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.95)]">
            <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                  Enquiry Details &bull; ID: {selectedInquiry.id}
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {selectedInquiry.name}
                </h2>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-1 text-zinc-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Contact & Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded bg-black border border-zinc-900 space-y-1">
                <span className="font-mono text-zinc-500 block text-[10px] uppercase">
                  Email
                </span>
                <a
                  href={`mailto:${selectedInquiry.email}`}
                  className="text-white hover:underline flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{selectedInquiry.email}</span>
                </a>
              </div>

              <div className="p-3 rounded bg-black border border-zinc-900 space-y-1">
                <span className="font-mono text-zinc-500 block text-[10px] uppercase">
                  Phone / WhatsApp
                </span>
                {selectedInquiry.phone ? (
                  <div className="flex items-center justify-between">
                    <span className="text-white">{selectedInquiry.phone}</span>
                    <a
                      href={`https://wa.me/${selectedInquiry.phone.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-zinc-300 hover:text-white flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                ) : (
                  <span className="text-zinc-500">Not provided</span>
                )}
              </div>

              <div className="p-3 rounded bg-black border border-zinc-900 space-y-1">
                <span className="font-mono text-zinc-500 block text-[10px] uppercase">
                  Service Requested
                </span>
                <span className="text-white font-medium">
                  {selectedInquiry.service || "General Enquiry"}
                </span>
              </div>

              <div className="p-3 rounded bg-black border border-zinc-900 space-y-1">
                <span className="font-mono text-zinc-500 block text-[10px] uppercase">
                  Submitted On
                </span>
                <span className="text-zinc-300 font-mono">
                  {new Date(selectedInquiry.createdAt).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Enquiry Message */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                Client Message: &quot;{selectedInquiry.subject}&quot;
              </h4>
              <div className="p-4 rounded bg-black border border-zinc-800 text-xs sm:text-sm text-zinc-200 whitespace-pre-wrap leading-relaxed">
                {selectedInquiry.message}
              </div>
            </div>

            {/* Status Change Control */}
            <div className="space-y-2 border-t border-zinc-900 pt-4">
              <label className="block text-xs font-mono uppercase tracking-widest text-zinc-400">
                Update Pipeline Status
              </label>
              <div className="flex flex-wrap gap-2">
                {["NEW", "IN_PROGRESS", "CONTACTED", "CLOSED"].map((st) => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(selectedInquiry.id, st)}
                    disabled={updating}
                    className={`px-3 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                      selectedInquiry.status === st
                        ? "bg-white text-black font-semibold"
                        : "bg-black border border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Internal Notes Section */}
            <div className="space-y-2 border-t border-zinc-900 pt-4">
              <label className="block text-xs font-mono uppercase tracking-widest text-zinc-400">
                Internal Administrative Notes
              </label>
              <textarea
                rows={3}
                className="w-full p-3 rounded bg-black border border-zinc-800 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white resize-y"
                placeholder="Log internal follow-up notes, phone call outcomes, or quotation details..."
                value={internalNote}
                onChange={(e) => setInternalNote(e.target.value)}
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleSaveNotes}
                  isLoading={updating}
                  variant="secondary"
                  size="sm"
                  className="font-mono text-xs uppercase"
                >
                  Save Internal Notes
                </Button>
              </div>
            </div>

            {/* Modal Bottom Footer */}
            <div className="border-t border-zinc-900 pt-4 flex items-center justify-between">
              <button
                onClick={() => handleDelete(selectedInquiry.id)}
                className="text-xs font-mono text-zinc-500 hover:text-white flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Record</span>
              </button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedInquiry(null)}
                className="font-mono text-xs uppercase"
              >
                Close Window
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

