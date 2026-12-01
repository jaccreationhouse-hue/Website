import React from "react";
import { Link } from "react-router-dom";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  withLink?: boolean;
  variant?: "white" | "black";
}

export function Logo({
  className = "",
  size = "md",
  withLink = true,
  variant = "white",
}: LogoProps) {
  const sizeClasses = {
    sm: {
      mark: "h-7 w-7",
      title: "text-sm",
      sub: "text-[9px] -mt-0.5",
    },
    md: {
      mark: "h-8 sm:h-9 w-auto",
      title: "text-base sm:text-lg",
      sub: "text-[10px] sm:text-[11px] -mt-0.5",
    },
    lg: {
      mark: "h-11 w-auto",
      title: "text-xl sm:text-2xl",
      sub: "text-xs mt-0.5",
    },
  };

  const markSrc =
    variant === "white"
      ? "/assets/branding/logo-mark.png"
      : "/assets/branding/logo-mark-black.png";

  const titleColor = variant === "white" ? "text-white" : "text-black";
  const subColor = variant === "white" ? "text-zinc-400" : "text-zinc-600";

  const content = (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* Official White Brush Mark Emblem */}
      <img
        src={markSrc}
        alt="JAC MediaLand Emblem"
        className={`${sizeClasses[size].mark} object-contain shrink-0`}
      />

      {/* Brand Typography (Matching Official Header Identity) */}
      <div className="flex flex-col justify-center leading-tight">
        <span
          className={`${sizeClasses[size].title} font-heading font-extrabold ${titleColor} tracking-tight leading-none`}
        >
          JAC MediaLand
        </span>
        <span
          className={`${sizeClasses[size].sub} font-sans font-medium uppercase tracking-wider ${subColor} leading-normal`}
        >
          IT Solutions
        </span>
      </div>
    </div>
  );

  if (withLink) {
    return (
      <Link
        to="/"
        className="inline-flex items-center transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
        aria-label="JAC MediaLand IT Solutions Home"
      >
        {content}
      </Link>
    );
  }

  return content;
}
