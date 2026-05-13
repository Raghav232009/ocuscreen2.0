import { RiskBadge } from "@/components/ui/RiskBadge";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { cn } from "@/lib/utils";
import type { AnalysisResult, RiskLevel } from "@/types/screening";
import { scoreToRisk } from "@/types/screening";

interface ScoreOverviewProps {
  result: AnalysisResult;
  className?: string;
}

const INDICATORS = [
  { key: "jaundice" as const, label: "Jaundice", short: "Bilirubin marker" },
  { key: "anemia" as const, label: "Anemia", short: "Hemoglobin marker" },
  {
    key: "cornealArcus" as const,
    label: "Corneal Arcus",
    short: "Lipid marker",
  },
] as const;

const riskRing: Record<RiskLevel, string> = {
  low: "ring-accent/60 dark:ring-accent/50",
  moderate: "ring-chart-2/60 dark:ring-chart-2/50",
  elevated: "ring-destructive/60 dark:ring-destructive/50",
};

export function ScoreOverview({ result, className }: ScoreOverviewProps) {
  const scores = INDICATORS.map(({ key, label, short }) => ({
    label,
    short,
    score: Number(result[key].score),
    risk: scoreToRisk(result[key].score),
    confidence: result[key].confidence,
  }));
  const composite = Math.round(
    scores.reduce((s, x) => s + x.score, 0) / scores.length,
  );
  const overallRisk = scoreToRisk(BigInt(composite));

  return (
    <div className={cn("space-y-5", className)}>
      {/* Composite */}
      <div className="flex items-center gap-4 flex-wrap">
        <div
          className={cn(
            "w-16 h-16 rounded-full ring-2 flex items-center justify-center bg-card shrink-0",
            riskRing[overallRisk],
          )}
        >
          <span className="font-mono text-xl font-bold text-foreground tabular-nums">
            {composite}
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-body text-muted-foreground">
            Composite Risk Score
          </p>
          <RiskBadge level={overallRisk} size="lg" className="mt-1" />
        </div>
      </div>

      {/* Per-indicator bars */}
      <div className="space-y-3">
        {scores.map(({ label, short, score, risk, confidence }) => (
          <div key={label} className="space-y-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-body text-sm font-medium text-foreground truncate">
                  {label}
                </span>
                <span className="font-body text-xs text-muted-foreground hidden sm:inline">
                  · {short}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <ConfidencePip level={confidence} />
                <RiskBadge level={risk} size="sm" />
              </div>
            </div>
            <ScoreBar score={score} maxScore={100} level={risk} showValue />
          </div>
        ))}
      </div>
    </div>
  );
}

function ConfidencePip({ level }: { level: string }) {
  const map: Record<string, { cls: string; label: string }> = {
    low: { cls: "bg-muted-foreground/50", label: "Low confidence" },
    medium: { cls: "bg-chart-2/80", label: "Medium confidence" },
    high: { cls: "bg-accent", label: "High confidence" },
  };
  const cfg = map[level] ?? map.medium;
  return (
    <span
      className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground"
      title={cfg.label}
    >
      <span className={cn("w-2 h-2 rounded-full shrink-0", cfg.cls)} />
      {level}
    </span>
  );
}
