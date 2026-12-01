import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { Badge, Button, Input, Modal, PageHeader, Textarea } from "@/components/ui/UiPrimitives";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface ProgramItem {
  _id: string;
  title: string;
  category: "INTERNSHIP" | "BOOTCAMP" | "WORKSHOP" | "CERTIFICATION";
  duration: string;
  mode: string;
  description: string;
  highlights: string[];
  fee?: string;
  isActive: boolean;
  sortOrder: number;
}

const EMPTY_FORM = {
  title: "",
  category: "INTERNSHIP" as ProgramItem["category"],
  duration: "8 Weeks",
  mode: "Hybrid (Erode / Online)",
  description: "",
  highlightsText: "",
  fee: "",
  isActive: true,
  sortOrder: 0,
};

export function ProgramsPage() {
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const fetchPrograms = async () => {
    setLoading(true);
    try {
      const res = await api.get("/programs");
      setPrograms(res.data.programs || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrograms();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p: ProgramItem) => {
    setEditingId(p._id);
    setForm({
      title: p.title,
      category: p.category,
      duration: p.duration,
      mode: p.mode,
      description: p.description,
      highlightsText: (p.highlights || []).join("\n"),
      fee: p.fee || "",
      isActive: p.isActive,
      sortOrder: p.sortOrder || 0,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        category: form.category,
        duration: form.duration,
        mode: form.mode,
        description: form.description,
        highlights: form.highlightsText
          .split("\n")
          .map((h) => h.trim())
          .filter(Boolean),
        fee: form.fee || undefined,
        isActive: form.isActive,
        sortOrder: Number(form.sortOrder),
      };
      if (editingId) {
        await api.patch(`/admin/programs/${editingId}`, payload);
      } else {
        await api.post("/admin/programs", payload);
      }
      setModalOpen(false);
      fetchPrograms();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this program?")) return;
    await api.delete(`/admin/programs/${id}`);
    setPrograms((prev) => prev.filter((p) => p._id !== id));
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <PageHeader
        badge="Our Programs"
        title="Internships, Bootcamps & Workshops"
        subtitle="Manage training programs, durations, modes, and curriculum highlights."
        actions={
          <Button onClick={openCreate} size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
            Add Program
          </Button>
        }
      />

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-zinc-500">Loading programs...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {programs.map((p) => (
            <div
              key={p._id}
              className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant={p.isActive ? "active" : "muted"}>{p.category}</Badge>
                  <span className="text-[11px] font-mono text-zinc-400">
                    {p.duration} &bull; {p.mode}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <p className="text-xs text-zinc-400">{p.description}</p>
                {p.highlights?.length > 0 && (
                  <ul className="pt-1 space-y-1 text-xs text-zinc-300 list-disc list-inside">
                    {p.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="pt-4 border-t border-zinc-900 flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-500">
                  {p.fee ? `Fee: ${p.fee}` : "Standard Enrollment"}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEdit(p)}
                    leftIcon={<Pencil className="w-3 h-3" />}
                  >
                    Edit
                  </Button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="p-2 text-zinc-500 hover:text-white"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        subtitle="Program Management"
        title={editingId ? "Edit Program" : "Add New Program"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Program Title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as ProgramItem["category"] })
                }
                className="w-full h-10 px-3 rounded bg-black border border-zinc-800 text-xs text-white"
              >
                <option value="INTERNSHIP">INTERNSHIP</option>
                <option value="BOOTCAMP">BOOTCAMP</option>
                <option value="WORKSHOP">WORKSHOP</option>
                <option value="CERTIFICATION">CERTIFICATION</option>
              </select>
            </div>
            <Input
              label="Duration"
              required
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Delivery Mode"
              required
              value={form.mode}
              onChange={(e) => setForm({ ...form, mode: e.target.value })}
            />
            <Input
              label="Fee / Stipend (optional)"
              value={form.fee}
              onChange={(e) => setForm({ ...form, fee: e.target.value })}
            />
          </div>
          <Textarea
            label="Description"
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Textarea
            label="Highlights (one per line)"
            rows={3}
            value={form.highlightsText}
            onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
          />
          <label className="flex items-center gap-2 text-xs font-mono text-zinc-300">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            <span>Active (visible on Programs page)</span>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={saving}>
              {editingId ? "Update Program" : "Create Program"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
