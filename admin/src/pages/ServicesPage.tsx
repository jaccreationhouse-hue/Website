import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { Button, Input, Modal, PageHeader, Textarea } from "@/components/ui/UiPrimitives";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface ServiceItem {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  sortOrder: number;
}

const EMPTY_FORM = {
  title: "",
  slug: "",
  shortDescription: "",
  fullDescription: "",
  featuresText: "",
  sortOrder: 0,
};

export function ServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await api.get("/services");
      setServices(res.data.services || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (svc: ServiceItem) => {
    setEditingId(svc._id);
    setForm({
      title: svc.title,
      slug: svc.slug,
      shortDescription: svc.shortDescription,
      fullDescription: svc.fullDescription,
      featuresText: (svc.features || []).join("\n"),
      sortOrder: svc.sortOrder || 0,
    });
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        title: form.title,
        slug: form.slug || undefined,
        shortDescription: form.shortDescription,
        fullDescription: form.fullDescription,
        features: form.featuresText
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
        sortOrder: Number(form.sortOrder),
      };
      if (editingId) {
        await api.patch(`/admin/services/${editingId}`, payload);
      } else {
        await api.post("/admin/services", payload);
      }
      setModalOpen(false);
      fetchServices();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to save service.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this service?")) return;
    await api.delete(`/admin/services/${id}`);
    setServices((prev) => prev.filter((s) => s._id !== id));
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <PageHeader
        badge="Services Pages"
        title="Official Services Catalog"
        subtitle="Manage corporate service offerings, descriptions, slugs, and feature lists."
        actions={
          <Button onClick={openCreate} size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
            Add Service
          </Button>
        }
      />

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-zinc-500">Loading services...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((svc) => (
            <div
              key={svc._id}
              className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase text-zinc-500">
                  <span>/{svc.slug}</span>
                  <span>Order: {svc.sortOrder}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{svc.title}</h3>
                <p className="text-xs text-zinc-400">{svc.shortDescription}</p>
                {svc.features?.length > 0 && (
                  <ul className="pt-2 space-y-1 text-xs text-zinc-300 list-disc list-inside">
                    {svc.features.slice(0, 4).map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="pt-4 border-t border-zinc-900 flex justify-end gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEdit(svc)}
                  leftIcon={<Pencil className="w-3 h-3" />}
                >
                  Edit
                </Button>
                <button
                  onClick={() => handleDelete(svc._id)}
                  className="p-2 text-zinc-500 hover:text-white"
                  title="Delete Service"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        subtitle="Services Management"
        title={editingId ? "Edit Service" : "Add New Service"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded bg-red-950/50 border border-red-900 text-xs font-mono text-red-200">
              {error}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Service Title"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <Input
              label="URL Slug (auto if blank)"
              placeholder="website-development"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
          </div>
          <Input
            label="Sort Order"
            type="number"
            value={form.sortOrder}
            onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
          />
          <Textarea
            label="Short Description"
            required
            rows={2}
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
          />
          <Textarea
            label="Full Description"
            required
            rows={4}
            value={form.fullDescription}
            onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
          />
          <Textarea
            label="Features (one per line)"
            rows={4}
            placeholder={"Custom Corporate Websites\nResponsive Web Apps"}
            value={form.featuresText}
            onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={saving}>
              {editingId ? "Update Service" : "Create Service"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
