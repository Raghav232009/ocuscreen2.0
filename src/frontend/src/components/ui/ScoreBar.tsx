import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/types/screening";

interface ScoreBarProps {
  score: number;
  maxScore?: number;
  level?: RiskLevel;
  label?: string;
  showValue?: boolean;
  className?: string;
}

const trackColor: Record<RiskLevel, string> = {
  low: "bg-emerald-500",
  moderate: "bg-amber-500",
  elevated: "bg-red-500",
};

function resolveLevel(score: number, max: number): RiskLevel {
  const pct = (score / max) * 100;
  if (pct <= 30) return "low";
  if (pct <= 65) return "moderate";
  return "elevated";
}

export function ScoreBar({
  score,
  maxScore = 100,
  level,
  label,
  showValue = true,
  className,
}: ScoreBarProps) {
  const displayLevel = level ?? resolveLevel(score, maxScore);
  const pct = Math.min(100, Math.max(0, (score / maxScore) * 100));

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <span className="text-xs font-body text-muted-foreground truncate">
              {label}
            </span>
          )}
          {showValue && (
            <span className="text-xs font-mono font-medium tabular-nums text-foreground shrink-0">
              {score}
              <span className="text-muted-foreground">/{maxScore}</span>
            </span>
          )}
        </div>
      )}
      <div
        className="w-full h-2 rounded-full bg-muted overflow-hidden"
        role="progressbar"
        tabIndex={0}
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={maxScore}
        aria-label={label}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700 ease-out",
            trackColor[displayLevel],
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
