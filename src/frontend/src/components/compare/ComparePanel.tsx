import type { ScreeningRecordPublic } from "@/backend";
import { RiskBadge } from "@/components/ui/RiskBadge";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { scoreToRisk } from "@/types/screening";
import { Brain, Calendar } from "lucide-react";
import { ScoreDeltaBadge } from "./ScoreDeltaBadge";

interface ComparePanelProps {
  record: ScreeningRecordPublic;
  label: string;
  opponent?: ScreeningRecordPublic;
  position: "left" | "right";
  dataOcid?: string;
}

const INDICATORS: {
  key: keyof Pick<
    ScreeningRecordPublic["result"],
    "jaundice" | "anemia" | "cornealArcus"
  >;
  label: string;
}[] = [
  { key: "jaundice", label: "Jaundice" },
  { key: "anemia", label: "Anemia" },
  { key: "cornealArcus", label: "Corneal Arcus" },
];

export function ComparePanel({
  record,
  label,
  opponent,
  position,
  dataOcid,
}: ComparePanelProps) {
  const scores = INDICATORS.map(({ key, label: l }) => ({
    key,
    label: l,
    score: Number(record.result[key].score),
  }));
  const overallScore = Math.round(scores.reduce((s, x) => s + x.score, 0) / 3);
  const risk = scoreToRisk(BigInt(overallScore));
  const createdAt = new Date(Number(record.createdAt / 1_000_000n));

  return (
    <Card
      className="border-border bg-card flex-1 min-w-0"
      data-ocid={dataOcid ?? `compare.${position}_panel`}
    >
      <CardHeader className="pb-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline" className="font-body text-xs shrink-0">
            {label}
          </Badge>
          <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            {createdAt.toLocaleDateString()}{" "}
            {createdAt.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>

        {/* Image thumbnail */}
        <div className="h-36 rounded-lg overflow-hidden border border-border bg-muted/30">
          <img
            src={record.imageBlob.getDirectURL()}
            alt={`Screening ${label}`}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <RiskBadge level={risk} size="sm" />
          {record.result.calibrationApplied && (
            <Badge
              variant="outline"
              className="text-xs font-body border-emerald-300 text-emerald-700 dark:text-emerald-400"
            >
              Calibrated
            </Badge>
          )}
          {record.llmSummary && (
            <Badge variant="secondary" className="text-xs font-body gap-1">
              <Brain className="h-3 w-3" /> AI Summary
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Score bars + deltas */}
        <div className="space-y-3">
          {scores.map(({ key, label: l, score }) => {
            const opponentScore = opponent
              ? Number(opponent.result[key].score)
              : null;
            const delta =
              opponentScore !== null
                ? position === "left"
                  ? opponentScore - score // delta from this to opponent
                  : score - opponentScore // delta from opponent to this
                : null;
            return (
              <div key={key} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-body text-muted-foreground">
                    {l}
                  </span>
                  {delta !== null && (
                    <ScoreDeltaBadge
                      scoreA={position === "left" ? score : opponentScore!}
                      scoreB={position === "left" ? opponentScore! : score}
                      data-ocid={`compare.${position}_delta.${key}`}
                    />
                  )}
                </div>
                <ScoreBar score={score} maxScore={100} showValue />
              </div>
            );
          })}
        </div>

        {/* Reasoning */}
        <div className="space-y-2 border-t border-border pt-3">
          <h4 className="text-xs font-display font-semibold text-foreground uppercase tracking-wide">
            Reasoning
          </h4>
          {INDICATORS.map(({ key, label: l }) => {
            const indicator = record.result[key];
            return (
              <div key={key} className="space-y-1">
                <p className="text-xs font-body font-medium text-muted-foreground">
                  {l}
                </p>
                <p className="text-xs font-body text-foreground leading-relaxed">
                  {indicator.thresholdComparison}
                </p>
                {indicator.measurements.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {indicator.measurements.map((m) => (
                      <span
                        key={m}
                        className="text-xs font-mono bg-muted/60 px-1.5 py-0.5 rounded text-muted-foreground"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* LLM Summary */}
        {record.llmSummary && (
          <div className="bg-muted/40 rounded-md p-3 border border-border">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Brain className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span className="text-xs font-display font-semibold text-foreground">
                AI Summary
              </span>
            </div>
            <p className="text-xs font-body text-muted-foreground leading-relaxed">
              {record.llmSummary}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
