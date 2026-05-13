import type { AnalysisResult } from "@/backend";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { Layout } from "@/components/layout/Layout";
import { CalibrationStep } from "@/components/screening/CalibrationStep";
import { CameraCapture } from "@/components/screening/CameraCapture";
import { FileUploadZone } from "@/components/screening/FileUploadZone";
import {
  type BatchImage,
  ImageBatchManager,
} from "@/components/screening/ImageBatchManager";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useScreeningStore } from "@/hooks/use-screening-store";
import { useAnalyzeEyeRegions } from "@/hooks/useQueries";
import type { CalibrationData, ScreeningSession } from "@/types/screening";
import { pixelsToEyeRegions, sampleImagePixels } from "@/utils/imageProcessing";
import { useRouter } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  Camera,
  Layers,
  Loader2,
  Upload,
} from "lucide-react";
import { useId, useState } from "react";

type InputMode = "upload" | "camera";

export default function ScreenPage() {
  const uid = useId();
  const [mode, setMode] = useState<InputMode>("upload");
  const [batchImages, setBatchImages] = useState<BatchImage[]>([]);
  const [calibEnabled, setCalibEnabled] = useState(false);
  const [calibData, setCalibData] = useState<CalibrationData | null>(null);
  const [calibImageUrl, setCalibImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { setCurrentSession, setResult } = useScreeningStore();
  const analyzeEyeRegions = useAnalyzeEyeRegions();
  const router = useRouter();

  /* ---- Batch helpers ---- */
  const addImages = (items: { url: string; name: string }[]) => {
    const newImages: BatchImage[] = items.map((item) => ({
      id: `${uid}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      url: item.url,
      name: item.name,
      status: "pending",
    }));
    setBatchImages((prev) => [...prev, ...newImages]);
    setError(null);
  };

  const removeImage = (id: string) => {
    setBatchImages((prev) => prev.filter((img) => img.id !== id));
  };

  const clearAll = () => {
    setBatchImages([]);
    setError(null);
  };

  const markStatus = (
    id: string,
    status: BatchImage["status"],
    errMsg?: string,
  ) => {
    setBatchImages((prev) =>
      prev.map((img) =>
        img.id === id ? { ...img, status, error: errMsg } : img,
      ),
    );
  };

  /* ---- Analysis ---- */
  const handleAnalyze = async () => {
    const pendingImages = batchImages.filter((img) => img.status !== "done");
    if (pendingImages.length === 0) return;
    setError(null);
    setIsSubmitting(true);

    // Use first image as the "primary" session image for now;
    // process all images and send for analysis
    const primary = pendingImages[0];
    let lastResult: AnalysisResult | null = null;
    let lastSessionId = "";

    for (const img of pendingImages) {
      markStatus(img.id, "analyzing");
      try {
        const pixels = await sampleImagePixels(img.url, 50);
        const eyeRegions = pixelsToEyeRegions(pixels);
        const sessionId = `session-${Date.now()}-${img.id.slice(-6)}`;
        const result = await analyzeEyeRegions.mutateAsync({
          sessionId,
          samples: eyeRegions,
          calibration: calibEnabled && calibData ? calibData : undefined,
        });
        markStatus(img.id, "done");
        lastResult = result;
        lastSessionId = sessionId;
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Analysis failed.";
        markStatus(img.id, "error", msg);
        // Surface the first encountered error to the top-level error banner
        setError((prev) => prev ?? `Analysis error for "${img.name}": ${msg}`);
      }
    }

    setIsSubmitting(false);

    // Navigate with the last successful result
    if (lastResult) {
      const session: ScreeningSession = {
        sessionId: lastSessionId,
        result: lastResult,
        imageDataUrl: primary.url,
        calibrationImageDataUrl: calibImageUrl,
        calibrationData: calibEnabled ? calibData : null,
        llmSummary: null,
        timestamp: Date.now(),
      };
      setCurrentSession(session);
      setResult(lastResult);
      router.navigate({ to: "/results" });
    } else {
      setError(
        "All images failed to analyze. Please check images and try again.",
      );
    }
  };

  const hasPending = batchImages.some((img) => img.status !== "done");
  const canAnalyze = hasPending && !isSubmitting;

  return (
    <Layout>
      {/* Disclaimer */}
      <DisclaimerBanner />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full space-y-8">
        {/* Page header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Layers className="h-5 w-5 text-primary" aria-hidden="true" />
            <span className="text-xs font-body font-medium text-primary uppercase tracking-widest">
              Eye Screening
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            New Screening Session
          </h1>
          <p className="mt-2 font-body text-muted-foreground max-w-xl">
            Submit one or more eye images for analysis. The system evaluates
            scleral, conjunctival, and corneal regions for visual indicators.
          </p>
        </div>

        {/* Input zone — two-column on md+ */}
        <div
          className="grid md:grid-cols-2 gap-4"
          data-ocid="screen.input_panel"
        >
          {/* Upload card */}
          <Card
            className={`border-2 transition-smooth ${
              mode === "upload"
                ? "border-primary/60 bg-card"
                : "border-border bg-card/60"
            }`}
            data-ocid="screen.upload_card"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="font-display text-base flex items-center gap-2">
                  <Upload className="h-4 w-4 text-primary" aria-hidden="true" />
                  File Upload
                </CardTitle>
                {mode === "upload" && (
                  <span className="text-[10px] font-body font-semibold text-primary bg-primary/10 border border-primary/20 px-1.5 py-0.5 rounded">
                    Active
                  </span>
                )}
              </div>
              <CardDescription className="font-body text-xs">
                Select multiple JPEG, PNG, or WebP files at once.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FileUploadZone
                onFilesAdded={(items) => {
                  setMode("upload");
                  addImages(items);
                }}
                onError={setError}
              />
            </CardContent>
          </Card>

          {/* Camera card */}
          <Card
            className={`border-2 transition-smooth ${
              mode === "camera"
                ? "border-primary/60 bg-card"
                : "border-border bg-card/60"
            }`}
            data-ocid="screen.camera_card"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="font-display text-base flex items-center gap-2">
                  <Camera className="h-4 w-4 text-primary" aria-hidden="true" />
                  Camera Capture
                </CardTitle>
                {mode === "camera" && (
                  <span className="text-[10px] font-body font-semibold text-primary bg-primary/10 border border-primary/20 px-1.5 py-0.5 rounded">
                    Active
                  </span>
                )}
              </div>
              <CardDescription className="font-body text-xs">
                Capture photos sequentially — each is added to the batch.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CameraCapture
                onCapture={(url, name) => {
                  setMode("camera");
                  addImages([{ url, name }]);
                }}
                onError={setError}
              />
            </CardContent>
          </Card>
        </div>

        {/* Batch manager */}
        {batchImages.length > 0 && (
          <Card className="border-border bg-card" data-ocid="screen.batch_card">
            <CardContent className="pt-5">
              <ImageBatchManager
                images={batchImages}
                onRemove={removeImage}
                onClearAll={clearAll}
              />
            </CardContent>
          </Card>
        )}

        {/* Calibration */}
        <CalibrationStep
          enabled={calibEnabled}
          onToggle={() => setCalibEnabled((v) => !v)}
          calibrationData={calibData}
          calibrationImageUrl={calibImageUrl}
          onCalibrationChange={(data, url) => {
            setCalibData(data);
            setCalibImageUrl(url);
          }}
        />

        {/* Error */}
        {error && (
          <div
            className="flex items-start gap-2 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm font-body"
            role="alert"
            data-ocid="screen.error_state"
          >
            <AlertCircle
              className="h-4 w-4 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span className="whitespace-pre-wrap">{error}</span>
          </div>
        )}

        {/* Submit */}
        <div className="flex items-center gap-4">
          <Button
            type="button"
            size="lg"
            className="gap-2 font-body px-8"
            onClick={handleAnalyze}
            disabled={!canAnalyze}
            data-ocid="screen.analyze_button"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Analyzing…
              </>
            ) : (
              <>
                Analyze{" "}
                {batchImages.length > 0
                  ? `${batchImages.filter((i) => i.status !== "done").length} Image${
                      batchImages.filter((i) => i.status !== "done").length !==
                      1
                        ? "s"
                        : ""
                    }`
                  : "Images"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
          {batchImages.length === 0 && (
            <p className="font-body text-sm text-muted-foreground">
              Add images above to begin analysis.
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
}
