"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "md" | "lg" | "sm";
  fullWidth?: boolean;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth,
      loading,
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={clsx(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200",
          "disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]",
          {
            "bg-gold text-base hover:bg-gold-light shadow-goldGlow hover:shadow-goldGlowStrong":
              variant === "primary",
            "bg-surface text-ink border border-surface-border hover:bg-surface-hover":
              variant === "secondary",
            "bg-transparent text-ink-muted hover:text-ink hover:bg-surface/60":
              variant === "ghost",
            "bg-transparent text-gold border border-gold/40 hover:bg-gold/10":
              variant === "outline",
          },
          {
            "px-4 py-2 text-sm": size === "sm",
            "px-5 py-3 text-base": size === "md",
            "px-6 py-4 text-lg": size === "lg",
          },
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {loading && (
          <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
