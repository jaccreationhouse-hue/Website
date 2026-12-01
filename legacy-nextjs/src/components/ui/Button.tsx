import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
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
      "inline-flex items-center justify-center font-medium transition-all duration-200 select-none disabled:opacity-40 disabled:pointer-events-none rounded focus:outline-none focus-visible:ring-1 focus-visible:ring-white";

    // Strict Pure Black & White Palette
    const variantStyles = {
      primary:
        "bg-white text-black font-semibold hover:bg-zinc-200 active:bg-zinc-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25)]",
      secondary:
        "bg-black text-white border border-zinc-700 hover:border-white hover:bg-zinc-900 active:bg-zinc-850",
      outline:
        "border border-zinc-700 text-zinc-300 bg-transparent hover:border-white hover:text-white hover:bg-white/5",
      ghost:
        "text-zinc-400 hover:text-white hover:bg-white/10 active:bg-white/15",
      danger:
        "bg-black text-zinc-300 border border-zinc-700 hover:border-white hover:text-white active:bg-zinc-900",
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
      return (
        <Link href={href} className={combinedClassName}>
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
