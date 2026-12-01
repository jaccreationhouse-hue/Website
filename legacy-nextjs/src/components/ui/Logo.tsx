import React from "react";
import Link from "next/link";
import Image from "next/image";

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
  const heightClasses = {
    sm: "h-9 w-auto",
    md: "h-11 w-auto",
    lg: "h-14 w-auto",
  };

  const imageSrc =
    variant === "white"
      ? "/assets/branding/logo-white.jpg"
      : "/assets/branding/logo-black.jpg";

  const content = (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official JAC MediaLand Brand Logo */}
      <div className="relative overflow-hidden flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt="JAC MediaLand IT Solutions Official Logo"
          className={`${heightClasses[size]} object-contain brightness-100 contrast-100 transition-opacity duration-200`}
        />
      </div>
    </div>
  );

  if (withLink) {
    return (
      <Link
        href="/"
        className="inline-flex items-center transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded"
        aria-label="JAC MediaLand IT Solutions Home"
      >
        {content}
      </Link>
    );
  }

  return content;
}
