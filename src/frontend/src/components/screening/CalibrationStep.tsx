import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { CalibrationData } from "@/types/screening";
import { buildCalibrationData } from "@/utils/imageProcessing";
import { readFileAsDataURL, validateImageFile } from "@/utils/imageProcessing";
import { CheckCircle2, HelpCircle, Square, Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";

interface CalibrationStepProps {
  enabled: boolean;
  onToggle: () => void;
  calibrationData: CalibrationData | null;
  calibrationImageUrl: string | null;
  onCalibrationChange: (
    data: CalibrationData | null,
    imageUrl: string | null,
  ) => void;
}

export function CalibrationStep({
  enabled,
  onToggle,
  calibrationData,
  calibrationImageUrl,
  onCalibrationChange,
}: CalibrationStepProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [processing, setProcessing] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    const err = validateImageFile(file, 5);
    if (err) {
      setLocalError(err);
      return;
    }
    setLocalError(null);
    setProcessing(true);
    try {
      const url = await readFileAsDataURL(file);
      const data = await buildCalibrationData(url);
      onCalibrationChange(data, url);
    } catch {
      setLocalError("Could not process calibration image.");
    } finally {
      setProcessing(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleRemove = () => {
    onCalibrationChange(null, null);
    if (fileRef.current) fileRef.current.value = "";
    setLocalError(null);
  };

  const { r, g, b } = calibrationData?.whitePatch ?? { r: 0, g: 0, b: 0 };

  return (
    <div
      className="border border-border rounded-xl p-4 space-y-3 bg-muted/20"
      data-ocid="screen.calibration_panel"
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Square
            className="h-4 w-4 text-muted-foreground shrink-0"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-display text-sm font-semibold text-foreground">
                White-Patch Calibration
              </p>
              <Badge
                variant="outline"
                className="text-[10px] font-body h-4 px-1"
              >
                Optional
              </Badge>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label="Learn about white-patch calibration"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs font-body text-xs">
                    <p>
                      A white-patch reference helps normalize colors under
                      different lighting. Hold a plain white surface (paper,
                      card) near the eye and capture it as the reference image.
                      Recommended for indoor or mixed-light conditions.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="font-body text-xs text-muted-foreground">
              Improves accuracy across different lighting conditions.
            </p>
          </div>
        </div>

        {/* Toggle switch */}
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label="Toggle white-patch calibration"
          onClick={onToggle}
          className={`relative shrink-0 w-10 h-6 rounded-full transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            enabled ? "bg-primary" : "bg-muted-foreground/30"
          }`}
          data-ocid="screen.calibration_toggle"
        >
          <span
            className={`absolute top-1 w-4 h-4 rounded-full bg-card shadow transition-smooth ${
              enabled ? "left-5" : "left-1"
            }`}
          />
        </button>
      </div>

      {/* Body — only when enabled */}
      {enabled && (
        <div className="space-y-3">
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleInputChange}
            data-ocid="screen.calibration_input"
          />

          {calibrationImageUrl && calibrationData ? (
            <div className="flex items-center gap-3 p-2 rounded-lg border border-border bg-card">
              <img
                src={calibrationImageUrl}
                alt="White-patch calibration reference"
                className="w-14 h-14 rounded-md object-cover border border-border shrink-0"
              />
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-body font-medium text-foreground">
                    Reference loaded
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
                  <span
                    className="w-3 h-3 rounded-sm border border-border shrink-0"
                    style={{ background: `rgb(${r},${g},${b})` }}
                    aria-hidden="true"
                  />
                  avg: R{r} G{g} B{b}
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleRemove}
                className="h-7 px-2 text-muted-foreground hover:text-destructive"
                aria-label="Remove calibration image"
                data-ocid="screen.calibration_remove_button"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={processing}
              className="w-full border border-dashed border-border rounded-lg p-3.5 flex items-center justify-center gap-2 text-sm font-body text-muted-foreground hover:border-primary/40 hover:bg-muted/20 hover:text-foreground disabled:opacity-60 disabled:cursor-not-allowed transition-smooth"
              data-ocid="screen.calibration_upload_button"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              {processing
                ? "Processing…"
                : "Upload white-patch reference image"}
            </button>
          )}

          {localError && (
            <p className="text-xs font-body text-destructive">{localError}</p>
          )}

          {/* Inline visual guide */}
          <div className="rounded-lg bg-muted/30 border border-border p-3 flex gap-3 items-start">
            <div className="w-8 h-8 rounded border border-border bg-card shrink-0 flex items-center justify-center">
              <Square
                className="h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
            <p className="text-xs font-body text-muted-foreground leading-relaxed">
              <span className="font-medium text-foreground">
                How to calibrate:
              </span>{" "}
              Hold a plain white piece of paper or card in the same lighting as
              the eye being examined. Photograph or upload that white surface as
              the reference. The system will use it to normalize colors.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
