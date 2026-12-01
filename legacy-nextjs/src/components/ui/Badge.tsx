import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "solid" | "outline" | "subtle" | "dot";
}

export function Badge({
  className,
  variant = "outline",
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    // Pure White on Black
    solid: "bg-white text-black font-semibold",
    // Crisp Monochrome Outline
    outline: "border border-zinc-700 text-zinc-200 bg-black/60",
    // Subtle Dark Surface
    subtle: "bg-zinc-900 text-zinc-300 border border-zinc-800",
    // Pulsing White Indicator Dot
    dot: "border border-zinc-700 bg-black/80 text-zinc-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase select-none transition-colors",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {variant === "dot" && (
        <span className="w-1.5 h-1.5 rounded-full bg-white mr-2 animate-pulse" />
      )}
      {children}
    </span>
  );
}
