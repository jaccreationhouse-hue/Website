import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { Button, Input, Modal, PageHeader, Textarea } from "@/components/ui/UiPrimitives";
import { Plus, Pencil, Trash2, ExternalLink, Image as ImageIcon } from "lucide-react";
import { resolveMediaUrl } from "@/utils";

interface PortfolioItem {
  _id: string;
  title: string;
  category: string;
  description: string;
  demoUrl: string;
  imageUrl?: string;
  sortOrder: number;
}

const EMPTY_FORM = {
  title: "",
  category: "Website Development",
  description: "",
  demoUrl: "https://service.jacmedialand.com/",
  imageUrl: "",
  sortOrder: 0,
};

export function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await api.get("/portfolio");
      setItems(res.data.items || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFile(null);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (item: PortfolioItem) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      category: item.category,
      description: item.description,
      demoUrl: item.demoUrl || "",
      imageUrl: item.imageUrl || "",
      sortOrder: item.sortOrder || 0,
    });
    setFile(null);
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("category", form.category);
      fd.append("description", form.description);
      fd.append("demoUrl", form.demoUrl);
      fd.append("sortOrder", String(form.sortOrder));
      if (form.imageUrl) fd.append("imageUrl", form.imageUrl);
      if (file) fd.append("image", file);

      if (editingId) {
        await api.patch(`/portfolio/${editingId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("/portfolio", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      setModalOpen(false);
      fetchItems();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to save portfolio item.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this portfolio project?")) return;
    await api.delete(`/portfolio/${id}`);
    setItems((prev) => prev.filter((i) => i._id !== id));
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <PageHeader
        badge="Portfolio Page"
        title="Portfolio & Showcase Projects"
        subtitle="Add, edit, reorder, or remove portfolio items and upload project previews."
        actions={
          <Button onClick={openCreate} size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
            Add Project
          </Button>
        }
      />

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-zinc-500">
          Loading portfolio items...
        </div>
      ) : items.length === 0 ? (
        <div className="py-16 text-center text-xs font-mono text-zinc-500 border border-zinc-800 rounded-xl bg-[#09090b]">
          No portfolio items yet. Click &quot;Add Project&quot; to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item._id}
              className="bg-[#09090b] border border-zinc-800 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-black border-b border-zinc-800 flex items-center justify-center overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={resolveMediaUrl(item.imageUrl)}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 text-zinc-600 text-xs font-mono">
                      <ImageIcon className="w-6 h-6" />
                      <span>No Preview Image</span>
                    </div>
                  )}
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-zinc-400">
                    <span>{item.category}</span>
                    <span>Order: {item.sortOrder}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-zinc-400 line-clamp-3">{item.description}</p>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-zinc-900 flex items-center justify-between">
                <a
                  href={item.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-zinc-400 hover:text-white flex items-center gap-1"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEdit(item)}
                    leftIcon={<Pencil className="w-3 h-3" />}
                  >
                    Edit
                  </Button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="p-2 text-zinc-500 hover:text-white"
                    title="Delete"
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
        subtitle="Portfolio Management"
        title={editingId ? "Edit Portfolio Project" : "New Portfolio Project"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded bg-red-950/50 border border-red-900 text-xs font-mono text-red-200">
              {error}
            </div>
          )}
          <Input
            label="Project Title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Category"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
            <Input
              label="Sort Order"
              type="number"
              value={form.sortOrder}
              onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
            />
          </div>
          <Textarea
            label="Description"
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Input
            label="Demo / Live URL"
            required
            value={form.demoUrl}
            onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
          />
          <Input
            label="Image URL (optional if uploading file)"
            placeholder="https://..."
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          />
          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Upload Image File (Cloudinary)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="text-xs text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-zinc-700 file:bg-zinc-900 file:text-white file:text-xs file:font-mono"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={saving}>
              {editingId ? "Update Project" : "Create Project"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
