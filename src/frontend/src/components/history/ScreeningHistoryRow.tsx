import type { ScreeningRecordPublic } from "@/backend";
import { RiskBadge } from "@/components/ui/RiskBadge";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useDeleteScreening } from "@/hooks/useQueries";
import { scoreToRisk } from "@/types/screening";
import { Brain, Calendar, ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import type React from "react";
import { useState } from "react";

interface ScreeningHistoryRowProps {
  record: ScreeningRecordPublic;
  index: number;
  onExportAction?: (
    record: ScreeningRecordPublic,
    index: number,
  ) => React.ReactNode;
}

export function ScreeningHistoryRow({
  record,
  index,
  onExportAction,
}: ScreeningHistoryRowProps) {
  const [expanded, setExpanded] = useState(false);
  const deleteScreening = useDeleteScreening();

  const scores = [
    { label: "Jaundice", score: Number(record.result.jaundice.score) },
    { label: "Anemia", score: Number(record.result.anemia.score) },
    { label: "Corneal Arcus", score: Number(record.result.cornealArcus.score) },
  ];
  const overallScore = Math.round(scores.reduce((s, x) => s + x.score, 0) / 3);
  const risk = scoreToRisk(BigInt(overallScore));
  const createdAt = new Date(Number(record.createdAt / 1_000_000n));

  return (
    <div
      className="rounded-xl border border-border bg-card overflow-hidden"
      data-ocid={`history.item.${index}`}
    >
      {/* Summary row */}
      <div className="flex items-center gap-3 p-4">
        {/* Thumbnail */}
        <div className="w-14 h-14 rounded-lg border border-border bg-muted/40 overflow-hidden shrink-0">
          <img
            src={record.imageBlob.getDirectURL()}
            alt={`Screening ${index}`}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>

        {/* Meta */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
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
                <Brain className="h-3 w-3" aria-hidden="true" /> AI Summary
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar
              className="h-3.5 w-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <span className="text-xs font-body text-muted-foreground">
              {createdAt.toLocaleDateString()}{" "}
              {createdAt.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div className="flex gap-2.5 mt-1.5 text-xs font-mono text-muted-foreground">
            <span>J:{record.result.jaundice.score.toString()}</span>
            <span>A:{record.result.anemia.score.toString()}</span>
            <span>CA:{record.result.cornealArcus.score.toString()}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 shrink-0">
          {onExportAction ? onExportAction(record, index) : null}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => deleteScreening.mutate(record.id)}
            disabled={deleteScreening.isPending}
            aria-label="Delete screening"
            data-ocid={`history.delete_button.${index}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? "Collapse details" : "Expand details"}
            aria-expanded={expanded}
            data-ocid={`history.expand_button.${index}`}
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Expanded preview */}
      {expanded && (
        <>
          <Separator />
          <div className="p-4 bg-muted/20 space-y-4">
            {/* Scores */}
            <div className="grid gap-3">
              {scores.map(({ label, score }) => (
                <ScoreBar
                  key={label}
                  score={score}
                  maxScore={100}
                  label={label}
                />
              ))}
            </div>

            {/* Reasoning */}
            <div className="space-y-3 border-t border-border pt-3">
              <h4 className="text-xs font-display font-semibold text-foreground uppercase tracking-wide">
                Analysis Reasoning
              </h4>
              {(
                [
                  {
                    label: "Jaundice",
                    indicator: record.result.jaundice,
                  },
                  { label: "Anemia", indicator: record.result.anemia },
                  {
                    label: "Corneal Arcus",
                    indicator: record.result.cornealArcus,
                  },
                ] as const
              ).map(({ label, indicator }) => (
                <div key={label} className="space-y-1">
                  <p className="text-xs font-body font-medium text-muted-foreground">
                    {label}
                  </p>
                  <p className="text-xs font-body text-foreground leading-relaxed">
                    {indicator.thresholdComparison}
                  </p>
                  {indicator.measurements.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {indicator.measurements.map((m) => (
                        <span
                          key={m}
                          className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded text-muted-foreground"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* LLM Summary */}
            {record.llmSummary && (
              <div className="bg-card rounded-lg p-3 border border-border">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Brain
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-display font-semibold text-foreground">
                    AI Summary
                  </span>
                </div>
                <p className="text-xs font-body text-muted-foreground leading-relaxed">
                  {record.llmSummary}
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
