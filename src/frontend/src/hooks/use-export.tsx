import type {
  AnalysisResult,
  ScreeningRecordPublic,
  ScreeningSession,
} from "@/types/screening";
import { scoreToRisk } from "@/types/screening";
import { useCallback, useRef } from "react";

export const MEDICAL_DISCLAIMER =
  "IMPORTANT MEDICAL DISCLAIMER: OcuScreen+ is a research-oriented prototype and does NOT provide medical diagnoses. " +
  "The results, scores, and analyses presented are for informational and educational purposes only. " +
  "This tool is not a substitute for professional medical advice, diagnosis, or treatment. " +
  "Always consult a qualified healthcare provider for any concerns about your eye health or general wellbeing. " +
  "Never disregard or delay seeking medical advice based on information produced by this tool.";

export interface ExportRecord {
  id?: string;
  timestamp: number;
  sessionId?: string;
  result: AnalysisResult;
  imageDataUrl?: string | null;
  calibrationApplied: boolean;
  llmSummary?: string | null;
  label?: string;
}

function sessionToExportRecord(session: ScreeningSession): ExportRecord {
  if (!session.result) throw new Error("Session has no result");
  return {
    sessionId: session.sessionId,
    timestamp: session.timestamp,
    result: session.result,
    imageDataUrl: session.imageDataUrl,
    calibrationApplied: session.result.calibrationApplied,
    llmSummary: session.llmSummary,
  };
}

function recordToExportRecord(
  record: ScreeningRecordPublic,
  label?: string,
): ExportRecord {
  return {
    id: record.id.toString(),
    sessionId: record.sessionId,
    timestamp: Number(record.createdAt / 1_000_000n),
    result: record.result,
    calibrationApplied: record.result.calibrationApplied,
    llmSummary: record.llmSummary,
    label,
  };
}

function buildJsonPayload(records: ExportRecord[], title: string): object {
  return {
    exportMeta: {
      title,
      exportedAt: new Date().toISOString(),
      tool: "OcuScreen+",
      version: "1.0.0",
      disclaimer: MEDICAL_DISCLAIMER,
    },
    screenings: records.map((rec) => {
      const j = Number(rec.result.jaundice.score);
      const a = Number(rec.result.anemia.score);
      const ca = Number(rec.result.cornealArcus.score);
      const overall = Math.round((j + a + ca) / 3);
      return {
        id: rec.id ?? null,
        sessionId: rec.sessionId ?? null,
        label: rec.label ?? null,
        timestamp: new Date(rec.timestamp).toISOString(),
        calibrationApplied: rec.calibrationApplied,
        scores: {
          overall: { score: overall, risk: scoreToRisk(BigInt(overall)) },
          jaundice: {
            score: j,
            risk: scoreToRisk(rec.result.jaundice.score),
            confidence: rec.result.jaundice.confidence,
            regionsAnalyzed: rec.result.jaundice.regionsAnalyzed,
            measurements: rec.result.jaundice.measurements,
            thresholdComparison: rec.result.jaundice.thresholdComparison,
          },
          anemia: {
            score: a,
            risk: scoreToRisk(rec.result.anemia.score),
            confidence: rec.result.anemia.confidence,
            regionsAnalyzed: rec.result.anemia.regionsAnalyzed,
            measurements: rec.result.anemia.measurements,
            thresholdComparison: rec.result.anemia.thresholdComparison,
          },
          cornealArcus: {
            score: ca,
            risk: scoreToRisk(rec.result.cornealArcus.score),
            confidence: rec.result.cornealArcus.confidence,
            regionsAnalyzed: rec.result.cornealArcus.regionsAnalyzed,
            measurements: rec.result.cornealArcus.measurements,
            thresholdComparison: rec.result.cornealArcus.thresholdComparison,
          },
        },
        llmSummary: rec.llmSummary ?? null,
      };
    }),
  };
}

function downloadJson(data: object, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function formatFilename(prefix: string, ext: string): string {
  const stamp = new Date().toISOString().slice(0, 16).replace(/[T:]/g, "-");
  return `ocuscreen-${prefix}-${stamp}.${ext}`;
}

export function useExport() {
  const printFrameRef = useRef<HTMLIFrameElement | null>(null);

  // ── JSON exports ──────────────────────────────────────────────────────────
  const exportSessionJson = useCallback((session: ScreeningSession) => {
    const rec = sessionToExportRecord(session);
    downloadJson(
      buildJsonPayload([rec], "Single Screening Report"),
      formatFilename("report", "json"),
    );
  }, []);

  const exportRecordJson = useCallback(
    (record: ScreeningRecordPublic, label?: string) => {
      const rec = recordToExportRecord(record, label);
      downloadJson(
        buildJsonPayload([rec], "Screening Report"),
        formatFilename("report", "json"),
      );
    },
    [],
  );

  const exportComparisonJson = useCallback(
    (recordA: ScreeningRecordPublic, recordB: ScreeningRecordPublic) => {
      const recs = [
        recordToExportRecord(recordA, "Screening A"),
        recordToExportRecord(recordB, "Screening B"),
      ];
      downloadJson(
        buildJsonPayload(recs, "Comparison Report"),
        formatFilename("comparison", "json"),
      );
    },
    [],
  );

  const exportBatchJson = useCallback((records: ScreeningRecordPublic[]) => {
    const recs = records.map((r, i) =>
      recordToExportRecord(r, `Screening ${i + 1}`),
    );
    downloadJson(
      buildJsonPayload(recs, "Batch Screening Report"),
      formatFilename("batch", "json"),
    );
  }, []);

  // ── PDF (print) exports ───────────────────────────────────────────────────
  const printReport = useCallback(
    (records: ExportRecord[], title: string, isComparison = false) => {
      const printEl = document.getElementById("ocuscreen-print-root");
      if (!printEl) return;

      // Stamp the print target with data so PrintableReport (portalled here) can render
      printEl.setAttribute(
        "data-print-mode",
        isComparison ? "comparison" : "single",
      );
      printEl.setAttribute("data-print-title", title);
      printEl.setAttribute("data-print-records", JSON.stringify(records));
      printEl.setAttribute("data-print-active", "true");

      // Allow React to flush the portal render before the print dialog opens
      setTimeout(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.print();

            // Cleanup after dialog closes
            setTimeout(() => {
              printEl.removeAttribute("data-print-active");
            }, 1500);
          });
        });
      }, 600);
    },
    [],
  );

  const exportSessionPdf = useCallback(
    (session: ScreeningSession) => {
      const rec = sessionToExportRecord(session);
      printReport([rec], "OcuScreen+ Screening Report");
    },
    [printReport],
  );

  const exportRecordPdf = useCallback(
    (record: ScreeningRecordPublic, label?: string) => {
      const rec = recordToExportRecord(record, label);
      printReport([rec], "OcuScreen+ Screening Report");
    },
    [printReport],
  );

  const exportComparisonPdf = useCallback(
    (recordA: ScreeningRecordPublic, recordB: ScreeningRecordPublic) => {
      const recs = [
        recordToExportRecord(recordA, "Screening A"),
        recordToExportRecord(recordB, "Screening B"),
      ];
      printReport(recs, "OcuScreen+ Comparison Report", true);
    },
    [printReport],
  );

  const exportBatchPdf = useCallback(
    (records: ScreeningRecordPublic[]) => {
      const recs = records.map((r, i) =>
        recordToExportRecord(r, `Screening ${i + 1}`),
      );
      printReport(recs, "OcuScreen+ Batch Screening Report");
    },
    [printReport],
  );

  return {
    // JSON
    exportSessionJson,
    exportRecordJson,
    exportComparisonJson,
    exportBatchJson,
    // PDF
    exportSessionPdf,
    exportRecordPdf,
    exportComparisonPdf,
    exportBatchPdf,
    // utils
    printFrameRef,
  };
}
