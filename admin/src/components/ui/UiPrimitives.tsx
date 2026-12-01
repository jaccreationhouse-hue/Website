import React from "react";
import { Loader2, X } from "lucide-react";
import { cn } from "@/utils";

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "dot" | "active" | "muted";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider",
        variant === "active"
          ? "bg-white text-black font-semibold"
          : variant === "muted"
          ? "bg-zinc-900 text-zinc-400 border border-zinc-800"
          : "bg-zinc-950 text-zinc-300 border border-zinc-800",
        className
      )}
    >
      {variant === "dot" && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
      {children}
    </span>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger";
  size?: "sm" | "md";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded font-mono uppercase tracking-wider transition-colors disabled:opacity-50",
        size === "sm" ? "px-3 py-1.5 text-[11px]" : "px-4 py-2.5 text-xs",
        variant === "primary" && "bg-white text-black font-semibold hover:bg-zinc-200",
        variant === "secondary" && "bg-zinc-900 text-white border border-zinc-700 hover:bg-zinc-800",
        variant === "outline" && "bg-black text-zinc-300 border border-zinc-800 hover:text-white hover:border-zinc-600",
        variant === "danger" && "bg-red-950/60 text-red-200 border border-red-900 hover:bg-red-900/60",
        className
      )}
      {...props}
    >
      {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export function Input({
  label,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
          {label}
        </label>
      )}
      <input
        className={cn(
          "w-full h-10 px-3 rounded bg-black border border-zinc-800 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-white",
          className
        )}
        {...props}
      />
    </div>
  );
}

export function Textarea({
  label,
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          "w-full p-3 rounded bg-black border border-zinc-800 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-white resize-y",
          className
        )}
        {...props}
      />
    </div>
  );
}

export function PageHeader({
  badge,
  title,
  subtitle,
  actions,
}: {
  badge: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
      <div>
        <div className="inline-flex items-center gap-2 mb-2">
          <Badge variant="dot">{badge}</Badge>
          <span className="text-[11px] font-mono uppercase text-zinc-500">
            JAC MediaLand IT Solutions
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{title}</h1>
        {subtitle && <p className="text-xs text-zinc-400 mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2.5 flex-wrap">{actions}</div>}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  subtitle,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  subtitle?: string;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#09090b] border border-zinc-800 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.95)]">
        <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
          <div>
            {subtitle && (
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1">
                {subtitle}
              </span>
            )}
            <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-500 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
