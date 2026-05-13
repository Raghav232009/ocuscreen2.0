import type {
  AnalysisResult,
  ConfidenceLevel,
  IndicatorScore,
  ScreeningRecordPublic,
} from "@/backend";

export type {
  AnalysisResult,
  ConfidenceLevel,
  IndicatorScore,
  ScreeningRecordPublic,
};

export interface ColorSample {
  r: number;
  g: number;
  b: number;
}

export interface CalibrationData {
  whitePatch: ColorSample;
}

export interface EyeRegionSamples {
  scleral: ColorSample[];
  conjunctival: ColorSample[];
  corneal: ColorSample[];
}

export interface UserSettings {
  autoGenerateSummary: boolean;
}

export interface ScreeningSession {
  sessionId: string;
  result: AnalysisResult | null;
  imageDataUrl: string | null;
  calibrationImageDataUrl: string | null;
  calibrationData: CalibrationData | null;
  llmSummary: string | null;
  timestamp: number;
}

export type RiskLevel = "low" | "moderate" | "elevated";

export function scoreToRisk(score: bigint): RiskLevel {
  const n = Number(score);
  if (n <= 30) return "low";
  if (n <= 65) return "moderate";
  return "elevated";
}

export function confidenceLabel(level: ConfidenceLevel): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}
