import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/services/api";
import { Button, Input } from "@/components/ui/UiPrimitives";
import { Shield, Lock } from "lucide-react";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      if (res.data.success && res.data.token) {
        login(res.data.token, res.data.user, res.data.sessionId);
        navigate("/");
      } else {
        setError(res.data.error || "Login failed.");
      }
    } catch (err: any) {
      if (!err.response) {
        setError(
          `Cannot reach backend API (${err.message || "Network / CORS error"}). Check that Render finished deploying and allows this domain.`
        );
      } else {
        setError(err.response?.data?.error || "Invalid administrative credentials.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#09090b] border border-zinc-800 rounded-xl p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
        <div className="space-y-2 text-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-widest bg-zinc-900 border border-zinc-800 text-zinc-300">
            <Shield className="w-3 h-3 text-white" />
            <span>JAC MediaLand Admin</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Administrative Sign In</h1>
          <p className="text-xs text-zinc-400">
            Manage enquiries, portfolio, services, careers, programs, and site settings.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded bg-red-950/50 border border-red-900 text-xs font-mono text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Admin Email"
            type="email"
            required
            placeholder="admin@jacmedialand.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            required
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            isLoading={loading}
            leftIcon={<Lock className="w-3.5 h-3.5" />}
            className="w-full"
          >
            Sign In to Console
          </Button>
        </form>
      </div>
    </div>
  );
}
