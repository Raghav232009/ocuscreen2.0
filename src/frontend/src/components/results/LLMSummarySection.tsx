import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGenerateScreeningSummary } from "@/hooks/useQueries";
import type { AnalysisResult } from "@/types/screening";
import { AlertTriangle, Brain, RefreshCw, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";

interface LLMSummarySectionProps {
  result: AnalysisResult;
  summary: string | null;
  onSummaryGenerated: (text: string) => void;
  /** If true, auto-generates on mount if no summary exists */
  autoGenerate?: boolean;
  sessionIndex?: number;
}

export function LLMSummarySection({
  result,
  summary,
  onSummaryGenerated,
  // autoGenerate kept in props for API compatibility; summary always auto-generates on mount
  sessionIndex = 0,
}: LLMSummarySectionProps) {
  const generate = useGenerateScreeningSummary();
  const autoFiredRef = useRef(false);

  /** Build a plain-language fallback summary from score data */
  const buildFallbackSummary = (): string => {
    const j = Number(result.jaundice.score);
    const a = Number(result.anemia.score);
    const ca = Number(result.cornealArcus.score);
    const overall = Math.round((j + a + ca) / 3);

    const findings: string[] = [];
    if (j > 30)
      findings.push(
        `jaundice indicator at ${j}/100 (${j > 65 ? "elevated" : "moderate"} concern)`,
      );
    if (a > 30)
      findings.push(
        `anemia indicator at ${a}/100 (${a > 65 ? "elevated" : "moderate"} concern)`,
      );
    if (ca > 30)
      findings.push(
        `corneal arcus indicator at ${ca}/100 (${ca > 65 ? "elevated" : "moderate"} concern)`,
      );

    if (findings.length === 0) {
      return `Your screening showed low-risk scores across all markers — jaundice: ${j}/100, anemia: ${a}/100, corneal arcus: ${ca}/100 (overall ${overall}/100). These results suggest no significant visual indicators detected at this time. Regular eye health check-ups with a qualified healthcare professional are still recommended.`;
    }

    return `Your screening detected ${findings.join(" and ")} (overall risk score: ${overall}/100). This may indicate potential underlying health conditions worth monitoring. Please consult a qualified healthcare professional for a thorough evaluation — this screening is not a medical diagnosis.`;
  };

  const handleGenerate = async () => {
    try {
      const text = await generate.mutateAsync(result);
      onSummaryGenerated(text);
    } catch {
      // Backend unavailable — fall back to client-side summary
      onSummaryGenerated(buildFallbackSummary());
    }
  };

  // Always auto-generate on mount if no summary exists yet
  // biome-ignore lint/correctness/useExhaustiveDependencies: mount-only auto-fire
  useEffect(() => {
    if (!summary && !autoFiredRef.current) {
      autoFiredRef.current = true;
      generate
        .mutateAsync(result)
        .then(onSummaryGenerated)
        .catch(() => {
          // Backend failed — produce client-side summary immediately
          onSummaryGenerated(buildFallbackSummary());
        });
    }
  }, []);

  return (
    <div
      className="space-y-3"
      data-ocid={`llm_summary.section.${sessionIndex + 1}`}
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          <p className="font-display text-sm font-semibold text-foreground">
            AI Plain-Language Summary
          </p>
        </div>
        {summary && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleGenerate}
            disabled={generate.isPending}
            className="gap-1.5 font-body text-xs h-7"
            data-ocid={`llm_summary.regenerate_button.${sessionIndex + 1}`}
          >
            <RefreshCw className="h-3 w-3" />
            Regenerate
          </Button>
        )}
      </div>

      {generate.isPending && (
        <div
          className="space-y-2 py-1"
          data-ocid={`llm_summary.loading_state.${sessionIndex + 1}`}
        >
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      )}

      {!generate.isPending && summary && (
        <div
          className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-3"
          data-ocid={`llm_summary.content.${sessionIndex + 1}`}
        >
          <p className="font-body text-sm text-foreground leading-relaxed">
            {summary}
          </p>
          <div className="flex items-start gap-2 pt-1 border-t border-border/60">
            <AlertTriangle
              className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs font-body text-muted-foreground">
              <strong className="font-semibold text-amber-700 dark:text-amber-400">
                Medical Disclaimer:
              </strong>{" "}
              This AI-generated summary is for informational purposes only and
              does not constitute medical advice or diagnosis. Always consult a
              qualified healthcare professional.
            </p>
          </div>
        </div>
      )}

      {!generate.isPending && !summary && (
        <div
          className="space-y-2 py-1"
          data-ocid={`llm_summary.loading_state.${sessionIndex + 1}`}
        >
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      )}
    </div>
  );
}
