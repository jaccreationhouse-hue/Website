import React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "whiteOutline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  href?: string;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-sans font-semibold transition-all duration-200 select-none disabled:opacity-40 disabled:pointer-events-none rounded focus:outline-none focus-visible:ring-1 focus-visible:ring-white";

    const variantStyles = {
      primary:
        "bg-black text-white hover:bg-zinc-800 active:bg-zinc-900 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:active:bg-zinc-300 shadow-sm dark:shadow-[0_0_20px_rgba(255,255,255,0.15)]",
      secondary:
        "bg-white text-black border border-zinc-300 hover:border-black hover:bg-zinc-100 active:bg-zinc-200 dark:bg-black dark:text-white dark:border-zinc-700 dark:hover:border-white dark:hover:bg-zinc-900 dark:active:bg-zinc-850",
      outline:
        "border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 bg-transparent hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5",
      whiteOutline:
        "border border-white/35 text-white bg-transparent hover:border-white hover:bg-white hover:text-black active:bg-zinc-200 transition-all duration-200",
      ghost:
        "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 active:bg-black/10 dark:active:bg-white/15",
      danger:
        "bg-white text-zinc-800 border border-zinc-300 hover:border-black dark:bg-black dark:text-zinc-300 dark:border-zinc-700 dark:hover:border-white dark:hover:text-white active:bg-zinc-100 dark:active:bg-zinc-900",
    };

    const sizeStyles = {
      sm: "h-8 px-3 text-xs gap-1.5",
      md: "h-10 px-5 text-sm gap-2 tracking-wide",
      lg: "h-12 px-7 text-sm md:text-base gap-2.5 font-semibold tracking-wide",
      icon: "h-10 w-10 p-0",
    };

    const combinedClassName = cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      className
    );

    const innerContent = (
      <>
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin mr-2" />
        ) : (
          leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && (
          <span className="inline-flex shrink-0">{rightIcon}</span>
        )}
      </>
    );

    if (href) {
      if (
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#")
      ) {
        const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
          if (href.startsWith("#")) {
            e.preventDefault();
            const targetId = href.substring(1);
            const element = document.getElementById(targetId);
            if (element) {
              element.scrollIntoView({ behavior: "smooth", block: "start" });
              window.history.pushState(null, "", href);
            }
          }
          if (props.onClick) {
            props.onClick(e as any);
          }
        };

        return (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className={combinedClassName}
            onClick={handleAnchorClick}
          >
            {innerContent}
          </a>
        );
      }

      return (
        <Link to={href} className={combinedClassName} onClick={props.onClick as any}>
          {innerContent}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={combinedClassName}
        {...props}
      >
        {innerContent}
      </button>
    );
  }
);

Button.displayName = "Button";
