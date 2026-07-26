"use client";

import clsx from "clsx";
import { ReactNode } from "react";

export function Panel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={clsx("panel p-5", className)}>{children}</div>;
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "amber" | "emerald" | "rose" | "cyan" | "violet";
  className?: string;
}) {
  const toneMap: Record<string, string> = {
    neutral: "bg-white/5 text-text-secondary border-hairline",
    amber: "bg-amber/10 text-amber border-amber/30",
    emerald: "bg-emerald/10 text-emerald border-emerald/30",
    rose: "bg-rose/10 text-rose border-rose/30",
    cyan: "bg-cyan/10 text-cyan border-cyan/30",
    violet: "bg-violet/10 text-violet border-violet/30",
  };
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium font-mono uppercase tracking-wide",
        toneMap[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled,
  className,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}) {
  const variantMap: Record<string, string> = {
    primary:
      "bg-amber text-[#1a1300] hover:brightness-110 shadow-[0_0_0_1px_rgba(255,176,32,0.4),0_8px_24px_-8px_rgba(255,176,32,0.5)]",
    secondary:
      "bg-white/5 text-text-primary border border-hairline hover:bg-white/10",
    ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/5",
    danger: "bg-rose/15 text-rose border border-rose/30 hover:bg-rose/25",
  };
  const sizeMap: Record<string, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "focus-ring rounded-lg font-medium transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer",
        variantMap[variant],
        sizeMap[size],
        className
      )}
    >
      {children}
    </button>
  );
}

export function ProgressRing({
  percent,
  size = 120,
  stroke = 10,
  color = "var(--accent-amber)",
  label,
  sublabel,
}: {
  percent: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
  sublabel?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-hairline)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-semibold">{label ?? `${percent}%`}</span>
        {sublabel && <span className="text-[10px] uppercase tracking-wider text-text-tertiary font-mono">{sublabel}</span>}
      </div>
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={clsx("h-px w-full bg-hairline", className)} />;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-tertiary">
      {children}
    </div>
  );
}
