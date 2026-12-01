import React from "react";
import { cn } from "@/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "subtle" | "bordered" | "interactive";
}

export function Card({
  className,
  variant = "default",
  children,
  ...props
}: CardProps) {
  const variantStyles = {
    default: "bg-[#09090b] border border-[#27272a] shadow-[0_4px_24px_rgba(0,0,0,0.6)]",
    subtle: "bg-[#121214] border border-[#1f1f23]",
    bordered: "bg-transparent border border-[#27272a]",
    interactive:
      "bg-[#09090b] border border-[#27272a] hover:border-zinc-500 hover:shadow-[0_0_25px_rgba(255,255,255,0.08)] transition-all duration-300",
  };

  return (
    <div
      className={cn("rounded-lg p-6", variantStyles[variant], className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col space-y-1.5 mb-4", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-lg font-heading font-bold text-white tracking-tight", className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm font-sans font-normal text-zinc-400 leading-relaxed", className)} {...props}>
      {children}
    </p>
  );
}
