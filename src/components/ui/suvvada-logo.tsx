import * as React from "react";
import { cn } from "@/lib/utils";

interface SuvvadaLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

const iconSizes = {
  sm: "h-7 w-7",
  md: "h-8 w-8",
  lg: "h-10 w-10",
};

export function SuvvadaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect width="36" height="36" rx="9" fill="#141413" />
      <path
        d="M23.5 11.75C23.5 9.95 21.35 8.75 18.2 8.75C15.1 8.75 12.75 10.1 12.75 12.2C12.75 14.4 14.95 15.25 18.35 15.85L20.1 16.15C23.35 16.72 25.25 18.1 25.25 20.95C25.25 24.15 22.35 26.25 17.95 26.25C14.1 26.25 11.4 24.6 10.75 21.95"
        stroke="#FAF9F6"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="24.2" cy="11.6" r="2.2" fill="#3B82F6" />
    </svg>
  );
}

export function SuvvadaLogo({
  className,
  showWordmark = true,
  size = "md",
}: SuvvadaLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <SuvvadaMark className={iconSizes[size]} />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            Suvvada
          </span>
          <span className="mt-0.5 text-[11px] font-normal text-muted-foreground">
            Ashok Kumar
          </span>
        </span>
      )}
    </span>
  );
}

