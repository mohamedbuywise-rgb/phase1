import { HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glow?: boolean;
  tint?: "none" | "warn" | "good" | "bad";
}

export function Card({ children, className, glow, tint = "none", ...props }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl border bg-surface p-5 animate-fadeSlideUp",
        {
          "border-surface-border": tint === "none",
          "border-warn/40 bg-warn-bg": tint === "warn",
          "border-good/30 bg-good-bg": tint === "good",
          "border-bad/30 bg-bad-bg": tint === "bad",
        },
        glow && "shadow-goldGlow",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  icon,
  className,
}: {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <h3 className={clsx("flex items-center gap-2 text-base font-bold text-ink", className)}>
      {icon && <span className="text-gold shrink-0">{icon}</span>}
      {children}
    </h3>
  );
}
