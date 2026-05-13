import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/types/screening";

interface RiskBadgeProps {
  level: RiskLevel;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const riskConfig: Record<RiskLevel, { label: string; className: string }> = {
  low: {
    label: "Low Risk",
    className:
      "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/50",
  },
  moderate: {
    label: "Moderate Risk",
    className:
      "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/50",
  },
  elevated: {
    label: "Elevated Risk",
    className:
      "bg-red-100 text-red-800 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800/50",
  },
};

const sizeClass = {
  sm: "text-xs px-2 py-0.5",
  md: "text-xs px-2.5 py-1",
  lg: "text-sm px-3 py-1.5",
};

export function RiskBadge({ level, className, size = "md" }: RiskBadgeProps) {
  const config = riskConfig[level];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-semibold font-body rounded-md border",
        sizeClass[size],
        config.className,
        className,
      )}
    >
      <span
        className={cn("w-1.5 h-1.5 rounded-full", {
          "bg-emerald-500": level === "low",
          "bg-amber-500": level === "moderate",
          "bg-red-500": level === "elevated",
        })}
        aria-hidden="true"
      />
      {config.label}
    </span>
  );
}
