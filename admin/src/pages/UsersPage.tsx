import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { Badge, Button, Input, Modal, PageHeader } from "@/components/ui/UiPrimitives";
import { Plus, Trash2, Shield } from "lucide-react";
import { formatDate } from "@/utils";

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: "SUPER_ADMIN" | "ADMIN";
  createdAt: string;
}

interface SessionItem {
  _id: string;
  sessionId: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
  expiresAt: string;
}

export function UsersPage() {
  const { user: currentUser, logout } = useAuth();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "ADMIN" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const isSuperAdmin = currentUser?.role === "SUPER_ADMIN";

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const [usersRes, sessionsRes] = await Promise.all([
        api.get("/admin/users"),
        api.get("/auth/sessions"),
      ]);
      setUsers(usersRes.data.users || []);
      setSessions(sessionsRes.data.sessions || []);
      setCurrentSessionId(sessionsRes.data.currentSessionId || null);
    } finally {
      setLoading(false);
    }
  };

  const handleRevokeSession = async (sid: string) => {
    await api.delete(`/auth/sessions/${sid}`);
    if (sid === currentSessionId) {
      await logout();
      return;
    }
    setSessions((prev) => prev.filter((s) => s.sessionId !== sid));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.post("/admin/users", form);
      setModalOpen(false);
      setForm({ name: "", email: "", password: "", role: "ADMIN" });
      fetchUsers();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to create admin user.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleRole = async (u: AdminUser) => {
    const nextRole = u.role === "SUPER_ADMIN" ? "ADMIN" : "SUPER_ADMIN";
    await api.patch(`/admin/users/${u._id}`, { role: nextRole });
    setUsers((prev) => prev.map((x) => (x._id === u._id ? { ...x, role: nextRole } : x)));
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this administrator account?")) return;
    await api.delete(`/admin/users/${id}`);
    setUsers((prev) => prev.filter((u) => u._id !== id));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <PageHeader
        badge="Access Control"
        title="Administrator Accounts"
        subtitle="Manage admin console access and role permissions."
        actions={
          isSuperAdmin ? (
            <Button
              onClick={() => {
                setError("");
                setModalOpen(true);
              }}
              size="sm"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
            >
              Add Admin
            </Button>
          ) : undefined
        }
      />

      <div className="bg-[#09090b] border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-black text-zinc-400 font-mono uppercase">
                <th className="py-3.5 px-4">Name</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4">Created</th>
                {isSuperAdmin && <th className="py-3.5 px-4 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-zinc-500 font-mono">
                    Loading administrators...
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u._id} className="hover:bg-zinc-950">
                    <td className="py-4 px-4 font-semibold text-white">{u.name}</td>
                    <td className="py-4 px-4 font-mono text-zinc-300">{u.email}</td>
                    <td className="py-4 px-4">
                      <Badge variant={u.role === "SUPER_ADMIN" ? "active" : "muted"}>
                        <Shield className="w-3 h-3" />
                        <span>{u.role}</span>
                      </Badge>
                    </td>
                    <td className="py-4 px-4 font-mono text-zinc-400">
                      {formatDate(u.createdAt)}
                    </td>
                    {isSuperAdmin && (
                      <td className="py-4 px-4 text-right space-x-2">
                        {currentUser?.id !== u._id && (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleToggleRole(u)}
                            >
                              Toggle Role
                            </Button>
                            <button
                              onClick={() => handleDelete(u._id)}
                              className="p-1.5 text-zinc-500 hover:text-white"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-sm font-mono uppercase tracking-widest text-white font-semibold">
            Active Cookie Sessions
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Server-side sessions stored in MongoDB and bound to your httpOnly cookie.
          </p>
        </div>
        <div className="space-y-2.5">
          {sessions.length === 0 ? (
            <div className="text-xs font-mono text-zinc-500 py-4">No active sessions found.</div>
          ) : (
            sessions.map((s) => {
              const isCurrent = s.sessionId === currentSessionId;
              return (
                <div
                  key={s._id}
                  className="p-3.5 rounded bg-black border border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-white">
                        {s.ipAddress || "Unknown IP"}
                      </span>
                      {isCurrent && <Badge variant="active">Current Session</Badge>}
                    </div>
                    <div className="text-[11px] font-mono text-zinc-500 truncate">
                      {s.userAgent || "Unknown Browser"}
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500">
                      Started: {formatDate(s.createdAt)} &bull; Expires: {formatDate(s.expiresAt)}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRevokeSession(s.sessionId)}
                  >
                    {isCurrent ? "Sign Out" : "Revoke"}
                  </Button>
                </div>
              );
            })
          )}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        subtitle="New Administrator"
        title="Create Admin Account"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {error && (
            <div className="p-3 rounded bg-red-950/50 border border-red-900 text-xs font-mono text-red-200">
              {error}
            </div>
          )}
          <Input
            label="Full Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <Input
            label="Password (min 6 chars)"
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <div className="space-y-1.5">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Role
            </label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full h-10 px-3 rounded bg-black border border-zinc-800 text-xs text-white"
            >
              <option value="ADMIN">ADMIN</option>
              <option value="SUPER_ADMIN">SUPER_ADMIN</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={saving}>
              Create Admin
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
