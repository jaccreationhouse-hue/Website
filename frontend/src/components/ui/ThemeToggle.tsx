import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/utils";

interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "md";
  showLabel?: boolean;
}

export function ThemeToggle({
  className = "",
  size = "md",
  showLabel = false,
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-9 w-9 text-sm",
  };

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-4 h-4 sm:w-[18px] sm:h-[18px]",
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full transition-all duration-300 select-none group",
        "border border-zinc-250 dark:border-zinc-800",
        "bg-zinc-100 hover:bg-zinc-200 text-zinc-900",
        "dark:bg-zinc-900/90 dark:hover:bg-zinc-800 dark:text-zinc-100",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white",
        showLabel ? "px-3.5 py-1.5 h-9 gap-2 rounded-full" : sizeClasses[size],
        className
      )}
    >
      {/* Icon with micro-animation */}
      <span className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
        {isDark ? (
          <Sun
            className={cn(
              iconSizes[size],
              "text-zinc-100 transition-transform duration-500 rotate-0 group-hover:rotate-45"
            )}
            strokeWidth={2}
          />
        ) : (
          <Moon
            className={cn(
              iconSizes[size],
              "text-zinc-900 transition-transform duration-500 rotate-0 group-hover:-rotate-12"
            )}
            strokeWidth={2}
          />
        )}
      </span>

      {showLabel && (
        <span className="text-xs font-sans font-medium uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
          {isDark ? "Light Mode" : "Dark Mode"}
        </span>
      )}
    </button>
  );
}

