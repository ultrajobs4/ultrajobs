"use client";

import Image from "next/image";
import { useState } from "react";

const ACCENT = "#FF1F6D";

const VARIANT_STYLES = {
  small: "h-8 max-h-[36px] w-auto max-w-[148px] md:h-9 md:max-h-[40px] md:max-w-[168px]",
  default: "h-10 max-h-[44px] w-auto max-w-[200px]",
  large:
    "h-16 max-h-[72px] w-auto max-w-[280px] md:h-24 md:max-h-[96px] md:max-w-[380px]",
} as const;

export type LogoVariant = keyof typeof VARIANT_STYLES;

type LogoProps = {
  variant?: LogoVariant;
  className?: string;
  priority?: boolean;
};

export function Logo({
  variant = "default",
  className = "",
  priority = false,
}: LogoProps) {
  const [failed, setFailed] = useState(false);
  const box = VARIANT_STYLES[variant];

  if (failed) {
    return (
      <span
        className={`uj-logo-in inline-flex items-center font-extrabold tracking-tight ${box} ${className}`}
        style={{ fontFamily: "var(--font-sora), system-ui, sans-serif" }}
        aria-label="UltraJobs"
      >
        <span className="text-white">Ultra</span>
        <span style={{ color: ACCENT }}>Jobs</span>
      </span>
    );
  }

  return (
    <span
      className={`uj-logo-in relative inline-flex shrink-0 items-center justify-start ${box} ${className}`}
    >
      <Image
        src="/logo-ultrajobs.png"
        alt="UltraJobs Logo"
        width={variant === "large" ? 96 : variant === "small" ? 40 : 44}
        height={variant === "large" ? 96 : variant === "small" ? 40 : 44}
        priority={priority}
        className="aspect-square h-full w-auto max-w-full object-contain object-left"
        style={{ maxHeight: "100%", width: "auto" }}
        onError={() => setFailed(true)}
      />
    </span>
  );
}
