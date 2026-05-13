import type { ExternalBlob, ScreeningId } from "@/backend";
import { ExternalBlob as ExternalBlobClass } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/use-auth";
import { useSaveScreening, useSetScreeningSummary } from "@/hooks/useQueries";
import type { AnalysisResult, ScreeningSession } from "@/types/screening";
import {
  BookmarkCheck,
  CalendarDays,
  CheckCircle2,
  Download,
  Eye,
  Loader2,
  Save,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { ExplainabilityPanel } from "./ExplainabilityPanel";
import { EyeRegionOverlay } from "./EyeRegionOverlay";
import { LLMSummarySection } from "./LLMSummarySection";
import { ScoreOverview } from "./ScoreOverview";

interface ResultCardProps {
  session: ScreeningSession;
  sessionIndex: number;
  autoGenerateSummary: boolean;
  onSummaryUpdate: (summary: string) => void;
  onExportJson: () => void;
  onExportPdf: () => void;
}

export function ResultCard({
  session,
  sessionIndex,
  autoGenerateSummary,
  onSummaryUpdate,
  onExportJson,
  onExportPdf,
}: ResultCardProps) {
  const { isLoggedIn } = useAuth();
  const saveScreening = useSaveScreening();
  const setScreeningSummary = useSetScreeningSummary();
  const [savedId, setSavedId] = useState<ScreeningId | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [showExplain, setShowExplain] = useState(false);

  const result = session.result as AnalysisResult;
  const idx = sessionIndex + 1;

  const handleSave = async () => {
    if (!isLoggedIn || !session.imageDataUrl) return;
    setSaveError(null);
    try {
      const imageBytes = await fetch(session.imageDataUrl)
        .then((r) => r.arrayBuffer())
        .then((ab) => new Uint8Array(ab));
      const imageBlob: ExternalBlob = ExternalBlobClass.fromBytes(imageBytes);
      let calibrationBlob: ExternalBlob | null = null;
      if (session.calibrationImageDataUrl) {
        const calibBytes = await fetch(session.calibrationImageDataUrl)
          .then((r) => r.arrayBuffer())
          .then((ab) => new Uint8Array(ab));
        calibrationBlob = ExternalBlobClass.fromBytes(calibBytes);
      }
      const id = await saveScreening.mutateAsync({
        sessionId: session.sessionId,
        imageBlob,
        calibrationBlob,
        result,
      });
      setSavedId(id);
      // If there's a summary, attach it to the saved record
      if (session.llmSummary) {
        await setScreeningSummary.mutateAsync({
          screeningId: id,
          summary: session.llmSummary,
        });
      }
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : "Save failed. Please try again.",
      );
    }
  };

  const handleSummaryGenerated = async (text: string) => {
    onSummaryUpdate(text);
    // If already saved, also persist the summary on the record
    if (savedId) {
      try {
        await setScreeningSummary.mutateAsync({
          screeningId: savedId,
          summary: text,
        });
      } catch {
        // Non-critical — summary displayed locally regardless
      }
    }
  };

  return (
    <Card
      className="border-border bg-card overflow-hidden"
      data-ocid={`results.card.${idx}`}
    >
      {/* Card header band */}
      <CardHeader className="bg-muted/30 border-b border-border pb-4">
        <div className="flex items-start gap-4 flex-wrap">
          {/* Thumbnail */}
          {session.imageDataUrl ? (
            <div className="relative shrink-0">
              <EyeRegionOverlay
                imageUrl={session.imageDataUrl}
                alt={`Eye screening ${idx}`}
                className="w-20 h-20 rounded-lg border border-border shadow-sm"
              />
              <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-mono flex items-center justify-center font-bold">
                {idx}
              </span>
            </div>
          ) : (
            <div className="w-20 h-20 rounded-lg bg-muted border border-border flex items-center justify-center shrink-0">
              <Eye
                className="h-8 w-8 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          )}

          {/* Meta */}
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-display text-base font-semibold text-foreground">
                Screening {idx}
              </p>
              {result.calibrationApplied && (
                <Badge
                  variant="outline"
                  className="text-xs font-body gap-1 border-emerald-300 text-emerald-700 dark:text-emerald-400"
                  data-ocid={`results.calibration_badge.${idx}`}
                >
                  <Zap className="h-3 w-3" />
                  Calibrated
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-xs font-body text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {new Date(session.timestamp).toLocaleString()}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            {isLoggedIn && !savedId && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleSave}
                disabled={
                  saveScreening.isPending || setScreeningSummary.isPending
                }
                className="gap-1.5 font-body h-8"
                data-ocid={`results.save_button.${idx}`}
              >
                {saveScreening.isPending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                Save
              </Button>
            )}
            {savedId && (
              <span
                className="inline-flex items-center gap-1.5 text-xs font-body text-emerald-700 dark:text-emerald-400"
                data-ocid={`results.saved_state.${idx}`}
              >
                <BookmarkCheck className="h-3.5 w-3.5" />
                Saved
              </span>
            )}
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={onExportJson}
              className="gap-1.5 font-body h-8 text-xs"
              data-ocid={`results.export_json_button.${idx}`}
            >
              <Download className="h-3.5 w-3.5" />
              JSON
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={onExportPdf}
              className="gap-1.5 font-body h-8 text-xs"
              data-ocid={`results.export_pdf_button.${idx}`}
            >
              <Download className="h-3.5 w-3.5" />
              PDF
            </Button>
          </div>
        </div>

        {saveError && (
          <p
            className="text-xs font-body text-destructive mt-2"
            data-ocid={`results.save_error.${idx}`}
          >
            {saveError}
          </p>
        )}
      </CardHeader>

      <CardContent className="pt-5 space-y-5">
        {/* Score overview */}
        <ScoreOverview result={result} data-ocid={`results.scores.${idx}`} />

        <Separator />

        {/* Explainability toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowExplain((v) => !v)}
            className="flex items-center gap-2 text-sm font-body font-medium text-primary hover:text-primary/80 transition-colors duration-200"
            data-ocid={`results.explainability_toggle.${idx}`}
            aria-expanded={showExplain}
          >
            <CheckCircle2 className="h-4 w-4" />
            {showExplain ? "Hide" : "Show"} Reasoning &amp; Evidence
          </button>
          {showExplain && (
            <div className="mt-4">
              <ExplainabilityPanel
                jaundice={result.jaundice}
                anemia={result.anemia}
                cornealArcus={result.cornealArcus}
              />
            </div>
          )}
        </div>

        <Separator />

        {/* LLM Summary */}
        <LLMSummarySection
          result={result}
          summary={session.llmSummary}
          onSummaryGenerated={handleSummaryGenerated}
          autoGenerate={autoGenerateSummary}
          sessionIndex={sessionIndex}
        />
      </CardContent>
    </Card>
  );
}
