"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Lock, ArrowUpRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }

      router.push(callbackUrl);
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Invalid administrative credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 font-sans relative">
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Top back link */}
      <div className="absolute top-8 left-8">
        <Link
          href="/"
          className="text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Public Website</span>
        </Link>
      </div>

      <div className="relative w-full max-w-md space-y-8">
        {/* Logo and Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Logo size="lg" variant="white" withLink={false} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Enterprise Admin Portal
            </h1>
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mt-1">
              JAC MediaLand IT Solutions &bull; DREAM ZONE
            </p>
          </div>
        </div>

        {/* Login Box */}
        <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.9)]">
          {error && (
            <div className="mb-6 p-3.5 rounded bg-zinc-950 border border-white text-xs font-mono text-zinc-300 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="email"
              type="email"
              label="Admin Email Address"
              required
              autoComplete="email"
              placeholder="admin@jacmedialand.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              id="password"
              type="password"
              label="Password"
              required
              autoComplete="current-password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="w-full font-mono text-xs uppercase tracking-widest mt-2"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              Authenticate & Enter
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-zinc-900 text-center">
            <p className="text-[11px] font-mono text-zinc-600">
              Authorized Personnel Only &bull; Protected by Session Encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

