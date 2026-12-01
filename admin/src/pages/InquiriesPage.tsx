import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { Button, Input, Modal, PageHeader, Textarea } from "@/components/ui/UiPrimitives";
import {
  RefreshCw,
  Trash2,
  MessageCircle,
  Mail,
  Building,
  Download,
} from "lucide-react";
import { formatDate } from "@/utils";

interface Inquiry {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  service?: string;
  message: string;
  status: string;
  notes?: string;
  createdAt: string;
}

export function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [internalNote, setInternalNote] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (statusFilter !== "ALL") params.status = statusFilter;
      const res = await api.get("/admin/inquiries", { params });
      setInquiries(res.data.inquiries || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
    const timer = setInterval(fetchInquiries, 10000);
    return () => clearInterval(timer);
  }, [statusFilter]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdating(true);
    try {
      const res = await api.patch(`/admin/inquiries/${id}`, { status: newStatus });
      if (res.data.success) {
        setInquiries((prev) =>
          prev.map((item) => (item._id === id ? { ...item, status: newStatus } : item))
        );
        if (selected?._id === id) {
          setSelected((prev) => (prev ? { ...prev, status: newStatus } : null));
        }
      }
    } finally {
      setUpdating(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selected) return;
    setUpdating(true);
    try {
      const res = await api.patch(`/admin/inquiries/${selected._id}`, { notes: internalNote });
      if (res.data.success) {
        setInquiries((prev) =>
          prev.map((item) =>
            item._id === selected._id ? { ...item, notes: internalNote } : item
          )
        );
        setSelected((prev) => (prev ? { ...prev, notes: internalNote } : null));
      }
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this enquiry record?")) return;
    const res = await api.delete(`/admin/inquiries/${id}`);
    if (res.data.success) {
      setInquiries((prev) => prev.filter((item) => item._id !== id));
      if (selected?._id === id) setSelected(null);
    }
  };

  const exportCsv = () => {
    const headers = ["Name", "Email", "Phone", "Company", "Service", "Subject", "Status", "Date"];
    const rows = inquiries.map((i) => [
      i.name,
      i.email,
      i.phone || "",
      i.company || "",
      i.service || "",
      i.subject,
      i.status,
      new Date(i.createdAt).toISOString(),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jac-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const statuses = ["ALL", "NEW", "IN_PROGRESS", "CONTACTED", "CLOSED"];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <PageHeader
        badge="Lead Pipeline"
        title="Client Enquiries & Messages"
        subtitle="Review incoming leads, update pipeline status, log internal notes, and export records."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={exportCsv}
              leftIcon={<Download className="w-3.5 h-3.5" />}
            >
              Export CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchInquiries}
              isLoading={loading}
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            >
              Refresh
            </Button>
          </>
        }
      />

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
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

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchInquiries();
          }}
          className="flex items-center gap-2 max-w-md w-full"
        >
          <Input
            placeholder="Search by name, email, company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button type="submit" variant="secondary" size="sm" className="h-10 px-4">
            Search
          </Button>
        </form>
      </div>

      <div className="bg-[#09090b] border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-black text-zinc-400 font-mono uppercase tracking-wider">
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Service</th>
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
                    key={inq._id}
                    className="hover:bg-zinc-950 transition-colors cursor-pointer"
                    onClick={() => {
                      setSelected(inq);
                      setInternalNote(inq.notes || "");
                    }}
                  >
                    <td className="py-4 px-4">
                      <div className="font-semibold text-white">{inq.name}</div>
                      {inq.company && (
                        <div className="text-[11px] text-zinc-400 flex items-center gap-1 mt-0.5">
                          <Building className="w-3 h-3 text-zinc-500" />
                          <span>{inq.company}</span>
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4 font-mono text-[11px]">
                      <div className="text-zinc-300">{inq.email}</div>
                      {inq.phone && <div className="text-zinc-400 mt-0.5">{inq.phone}</div>}
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-zinc-200 font-medium">
                        {inq.service || "General Enquiry"}
                      </div>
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
                            : "bg-zinc-900 border border-zinc-800 text-zinc-300"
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
                        onClick={() => {
                          setSelected(inq);
                          setInternalNote(inq.notes || "");
                        }}
                        className="px-2.5 py-1 rounded bg-black border border-zinc-800 text-white hover:border-zinc-500 text-[11px] font-mono"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDelete(inq._id)}
                        className="p-1 text-zinc-500 hover:text-white"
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

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        subtitle={selected ? `Enquiry ID: ${selected._id}` : ""}
        title={selected?.name || ""}
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded bg-black border border-zinc-900 space-y-1">
                <span className="font-mono text-zinc-500 block text-[10px] uppercase">Email</span>
                <a
                  href={`mailto:${selected.email}`}
                  className="text-white hover:underline flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{selected.email}</span>
                </a>
              </div>
              <div className="p-3 rounded bg-black border border-zinc-900 space-y-1">
                <span className="font-mono text-zinc-500 block text-[10px] uppercase">
                  Phone / WhatsApp
                </span>
                {selected.phone ? (
                  <div className="flex items-center justify-between">
                    <span className="text-white">{selected.phone}</span>
                    <a
                      href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, "")}`}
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
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono uppercase text-zinc-400">
                Subject: {selected.subject}
              </div>
              <div className="p-4 rounded bg-black border border-zinc-800 text-xs sm:text-sm text-zinc-200 whitespace-pre-wrap">
                {selected.message}
              </div>
            </div>

            <div className="space-y-2 border-t border-zinc-900 pt-4">
              <label className="block text-xs font-mono uppercase text-zinc-400">
                Pipeline Status
              </label>
              <div className="flex flex-wrap gap-2">
                {["NEW", "IN_PROGRESS", "CONTACTED", "CLOSED"].map((st) => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(selected._id, st)}
                    disabled={updating}
                    className={`px-3 py-1.5 rounded text-xs font-mono uppercase ${
                      selected.status === st
                        ? "bg-white text-black font-semibold"
                        : "bg-black border border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-zinc-900 pt-4">
              <Textarea
                label="Internal Notes"
                rows={3}
                value={internalNote}
                onChange={(e) => setInternalNote(e.target.value)}
                placeholder="Log follow-up notes or quotation details..."
              />
              <div className="flex justify-between pt-2">
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(selected._id)}
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                >
                  Delete
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleSaveNotes}
                  isLoading={updating}
                >
                  Save Notes
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
