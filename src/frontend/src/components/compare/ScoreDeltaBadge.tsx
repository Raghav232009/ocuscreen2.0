import { cn } from "@/lib/utils";

interface ScoreDeltaBadgeProps {
  scoreA: number;
  scoreB: number;
  className?: string;
}

export function ScoreDeltaBadge({
  scoreA,
  scoreB,
  className,
}: ScoreDeltaBadgeProps) {
  const delta = scoreB - scoreA;
  const absDelta = Math.abs(delta);

  if (delta === 0) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-0.5 text-xs font-mono font-semibold px-1.5 py-0.5 rounded border",
          "bg-muted text-muted-foreground border-border",
          className,
        )}
        aria-label="No change"
      >
        <span aria-hidden="true">&#x3D;</span> 0
      </span>
    );
  }

  // For risk scores: higher = worse (elevated risk), so delta > 0 = worsening = red
  const isWorsening = delta > 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-mono font-semibold px-1.5 py-0.5 rounded border",
        isWorsening
          ? "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800/50"
          : "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800/50",
        className,
      )}
      aria-label={`${isWorsening ? "Worsened" : "Improved"} by ${absDelta}`}
    >
      <span aria-hidden="true">{isWorsening ? "↑" : "↓"}</span>
      {absDelta}
    </span>
  );
}
