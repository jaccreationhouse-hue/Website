import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { Badge, Button, Input, Modal, PageHeader, Textarea } from "@/components/ui/UiPrimitives";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { formatDate } from "@/utils";

interface JobOpening {
  _id: string;
  title: string;
  department: string;
  location: string;
  type: "FULL_TIME" | "PART_TIME" | "INTERNSHIP" | "CONTRACT";
  experienceLevel: string;
  description: string;
  requirements: string[];
  isActive: boolean;
  sortOrder: number;
}

interface JobApplication {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  experienceLevel: string;
  college?: string;
  portfolioUrl?: string;
  coverLetter?: string;
  status: string;
  notes?: string;
  createdAt: string;
}

const EMPTY_JOB = {
  title: "",
  department: "Engineering",
  location: "Erode / Hybrid",
  type: "FULL_TIME" as JobOpening["type"],
  experienceLevel: "Fresher / 0-2 Years",
  description: "",
  requirementsText: "",
  isActive: true,
  sortOrder: 0,
};

export function CareersPage() {
  const [tab, setTab] = useState<"jobs" | "applications">("jobs");
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [apps, setApps] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [jobForm, setJobForm] = useState(EMPTY_JOB);
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(null);
  const [appNote, setAppNote] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [jobsRes, appsRes] = await Promise.all([
        api.get("/admin/jobs"),
        api.get("/admin/applications"),
      ]);
      setJobs(jobsRes.data.jobs || []);
      setApps(appsRes.data.applications || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    const timer = setInterval(fetchAll, 10000);
    return () => clearInterval(timer);
  }, []);

  const openCreateJob = () => {
    setEditingJobId(null);
    setJobForm(EMPTY_JOB);
    setJobModalOpen(true);
  };

  const openEditJob = (job: JobOpening) => {
    setEditingJobId(job._id);
    setJobForm({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      experienceLevel: job.experienceLevel,
      description: job.description,
      requirementsText: (job.requirements || []).join("\n"),
      isActive: job.isActive,
      sortOrder: job.sortOrder || 0,
    });
    setJobModalOpen(true);
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: jobForm.title,
        department: jobForm.department,
        location: jobForm.location,
        type: jobForm.type,
        experienceLevel: jobForm.experienceLevel,
        description: jobForm.description,
        requirements: jobForm.requirementsText
          .split("\n")
          .map((r) => r.trim())
          .filter(Boolean),
        isActive: jobForm.isActive,
        sortOrder: Number(jobForm.sortOrder),
      };
      if (editingJobId) {
        await api.patch(`/admin/jobs/${editingJobId}`, payload);
      } else {
        await api.post("/admin/jobs", payload);
      }
      setJobModalOpen(false);
      fetchAll();
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteJob = async (id: string) => {
    if (!window.confirm("Delete this job opening?")) return;
    await api.delete(`/admin/jobs/${id}`);
    setJobs((prev) => prev.filter((j) => j._id !== id));
  };

  const handleAppStatus = async (id: string, status: string) => {
    const res = await api.patch(`/admin/applications/${id}`, { status });
    if (res.data.success) {
      setApps((prev) => prev.map((a) => (a._id === id ? { ...a, status } : a)));
      if (selectedApp?._id === id) setSelectedApp({ ...selectedApp, status });
    }
  };

  const handleSaveAppNote = async () => {
    if (!selectedApp) return;
    setSaving(true);
    try {
      await api.patch(`/admin/applications/${selectedApp._id}`, { notes: appNote });
      setApps((prev) =>
        prev.map((a) => (a._id === selectedApp._id ? { ...a, notes: appNote } : a))
      );
      setSelectedApp({ ...selectedApp, notes: appNote });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteApp = async (id: string) => {
    if (!window.confirm("Delete this application?")) return;
    await api.delete(`/admin/applications/${id}`);
    setApps((prev) => prev.filter((a) => a._id !== id));
    if (selectedApp?._id === id) setSelectedApp(null);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <PageHeader
        badge="Careers Page"
        title="Careers & Applicant Pipeline"
        subtitle="Publish open roles and review candidate applications."
        actions={
          tab === "jobs" ? (
            <Button onClick={openCreateJob} size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Post Job Opening
            </Button>
          ) : undefined
        }
      />

      <div className="flex gap-2 border-b border-zinc-800 pb-3">
        <button
          onClick={() => setTab("jobs")}
          className={`px-4 py-2 rounded text-xs font-mono uppercase ${
            tab === "jobs" ? "bg-white text-black font-semibold" : "text-zinc-400 hover:text-white"
          }`}
        >
          Job Openings ({jobs.length})
        </button>
        <button
          onClick={() => setTab("applications")}
          className={`px-4 py-2 rounded text-xs font-mono uppercase ${
            tab === "applications"
              ? "bg-white text-black font-semibold"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          Applications ({apps.length})
        </button>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-zinc-500">Loading...</div>
      ) : tab === "jobs" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant={job.isActive ? "active" : "muted"}>
                    {job.isActive ? "Active" : "Paused"}
                  </Badge>
                  <span className="text-[11px] font-mono text-zinc-400">{job.type}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{job.title}</h3>
                <div className="text-xs font-mono text-zinc-400">
                  {job.department} &bull; {job.location} &bull; {job.experienceLevel}
                </div>
                <p className="text-xs text-zinc-400 line-clamp-3">{job.description}</p>
              </div>
              <div className="pt-4 border-t border-zinc-900 flex justify-end gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEditJob(job)}
                  leftIcon={<Pencil className="w-3 h-3" />}
                >
                  Edit
                </Button>
                <button
                  onClick={() => handleDeleteJob(job._id)}
                  className="p-2 text-zinc-500 hover:text-white"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-[#09090b] border border-zinc-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-800 bg-black text-zinc-400 font-mono uppercase">
                  <th className="py-3.5 px-4">Candidate</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Experience</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {apps.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-zinc-500 font-mono">
                      No applications received yet.
                    </td>
                  </tr>
                ) : (
                  apps.map((app) => (
                    <tr
                      key={app._id}
                      onClick={() => {
                        setSelectedApp(app);
                        setAppNote(app.notes || "");
                      }}
                      className="hover:bg-zinc-950 cursor-pointer"
                    >
                      <td className="py-4 px-4">
                        <div className="font-semibold text-white">{app.fullName}</div>
                        <div className="text-[11px] font-mono text-zinc-400">{app.email}</div>
                      </td>
                      <td className="py-4 px-4 text-zinc-200">{app.position}</td>
                      <td className="py-4 px-4 text-zinc-400">{app.experienceLevel}</td>
                      <td className="py-4 px-4 font-mono text-[11px] text-zinc-400">
                        {formatDate(app.createdAt)}
                      </td>
                      <td className="py-4 px-4">
                        <Badge variant={app.status === "NEW" ? "active" : "muted"}>
                          {app.status}
                        </Badge>
                      </td>
                      <td
                        className="py-4 px-4 text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => handleDeleteApp(app._id)}
                          className="p-1 text-zinc-500 hover:text-white"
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
      )}

      {/* Job Modal */}
      <Modal
        open={jobModalOpen}
        onClose={() => setJobModalOpen(false)}
        subtitle="Job Openings"
        title={editingJobId ? "Edit Job Opening" : "Post New Job Opening"}
      >
        <form onSubmit={handleSaveJob} className="space-y-4">
          <Input
            label="Role Title"
            required
            value={jobForm.title}
            onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Department"
              required
              value={jobForm.department}
              onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })}
            />
            <Input
              label="Location"
              required
              value={jobForm.location}
              onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Employment Type
              </label>
              <select
                value={jobForm.type}
                onChange={(e) =>
                  setJobForm({ ...jobForm, type: e.target.value as JobOpening["type"] })
                }
                className="w-full h-10 px-3 rounded bg-black border border-zinc-800 text-xs text-white"
              >
                <option value="FULL_TIME">FULL_TIME</option>
                <option value="PART_TIME">PART_TIME</option>
                <option value="INTERNSHIP">INTERNSHIP</option>
                <option value="CONTRACT">CONTRACT</option>
              </select>
            </div>
            <Input
              label="Experience Level"
              required
              value={jobForm.experienceLevel}
              onChange={(e) => setJobForm({ ...jobForm, experienceLevel: e.target.value })}
            />
          </div>
          <Textarea
            label="Role Description"
            required
            rows={3}
            value={jobForm.description}
            onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
          />
          <Textarea
            label="Requirements (one per line)"
            rows={3}
            value={jobForm.requirementsText}
            onChange={(e) => setJobForm({ ...jobForm, requirementsText: e.target.value })}
          />
          <label className="flex items-center gap-2 text-xs font-mono text-zinc-300">
            <input
              type="checkbox"
              checked={jobForm.isActive}
              onChange={(e) => setJobForm({ ...jobForm, isActive: e.target.checked })}
            />
            <span>Active (visible on Careers page)</span>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setJobModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={saving}>
              {editingJobId ? "Update Job" : "Create Job"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Application Detail Modal */}
      <Modal
        open={!!selectedApp}
        onClose={() => setSelectedApp(null)}
        subtitle="Candidate Application"
        title={selectedApp?.fullName || ""}
      >
        {selectedApp && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded bg-black border border-zinc-900">
                <span className="text-[10px] font-mono uppercase text-zinc-500 block">Email</span>
                <span className="text-white">{selectedApp.email}</span>
              </div>
              <div className="p-3 rounded bg-black border border-zinc-900">
                <span className="text-[10px] font-mono uppercase text-zinc-500 block">Phone</span>
                <span className="text-white">{selectedApp.phone}</span>
              </div>
              <div className="p-3 rounded bg-black border border-zinc-900">
                <span className="text-[10px] font-mono uppercase text-zinc-500 block">Position</span>
                <span className="text-white">{selectedApp.position}</span>
              </div>
              <div className="p-3 rounded bg-black border border-zinc-900">
                <span className="text-[10px] font-mono uppercase text-zinc-500 block">College</span>
                <span className="text-white">{selectedApp.college || "—"}</span>
              </div>
            </div>
            {selectedApp.portfolioUrl && (
              <a
                href={selectedApp.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white underline font-mono"
              >
                <span>View Portfolio / Resume</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {selectedApp.coverLetter && (
              <div className="p-3 rounded bg-black border border-zinc-800 whitespace-pre-wrap text-zinc-300">
                {selectedApp.coverLetter}
              </div>
            )}
            <div className="space-y-2 pt-2 border-t border-zinc-900">
              <span className="text-[11px] font-mono uppercase text-zinc-400 block">Status</span>
              <div className="flex flex-wrap gap-2">
                {["NEW", "SHORTLISTED", "INTERVIEWED", "HIRED", "ARCHIVED"].map((st) => (
                  <button
                    key={st}
                    onClick={() => handleAppStatus(selectedApp._id, st)}
                    className={`px-3 py-1 rounded text-[11px] font-mono uppercase ${
                      selectedApp.status === st
                        ? "bg-white text-black font-semibold"
                        : "bg-black border border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
            <Textarea
              label="Reviewer Notes"
              rows={3}
              value={appNote}
              onChange={(e) => setAppNote(e.target.value)}
            />
            <div className="flex justify-end">
              <Button size="sm" onClick={handleSaveAppNote} isLoading={saving}>
                Save Notes
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
