import { MEDICAL_DISCLAIMER } from "@/hooks/use-export";
import type { ExportRecord } from "@/hooks/use-export";
import { scoreToRisk } from "@/types/screening";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Risk color map — uses plain CSS values safe for print
const riskPrintClass: Record<
  string,
  { label: string; color: string; bar: string }
> = {
  low: { label: "Low Risk", color: "#166534", bar: "#22c55e" },
  moderate: { label: "Moderate Risk", color: "#92400e", bar: "#f59e0b" },
  elevated: { label: "Elevated Risk", color: "#991b1b", bar: "#ef4444" },
};

function ScoreRow({ label, score }: { label: string; score: number }) {
  const risk = scoreToRisk(BigInt(score));
  const cfg = riskPrintClass[risk];
  const pct = Math.min(100, Math.max(0, score));
  return (
    <div className="print-score-row">
      <div className="print-score-header">
        <span className="print-score-label">{label}</span>
        <span className="print-score-value" style={{ color: cfg.color }}>
          {score}/100 — {cfg.label}
        </span>
      </div>
      <div className="print-bar-track">
        <div
          className="print-bar-fill"
          style={{ width: `${pct}%`, backgroundColor: cfg.bar }}
        />
      </div>
    </div>
  );
}

function RecordSection({ rec }: { rec: ExportRecord }) {
  const j = Number(rec.result.jaundice.score);
  const a = Number(rec.result.anemia.score);
  const ca = Number(rec.result.cornealArcus.score);
  const overall = Math.round((j + a + ca) / 3);
  const overallRisk = scoreToRisk(BigInt(overall));
  const overallCfg = riskPrintClass[overallRisk];

  return (
    <div className="print-record-section">
      {rec.label && <h2 className="print-section-label">{rec.label}</h2>}

      <div className="print-meta-row">
        <span>Date: {new Date(rec.timestamp).toLocaleString()}</span>
        {rec.calibrationApplied && (
          <span className="print-badge-cal">✓ White-Patch Calibrated</span>
        )}
      </div>

      {/* Eye image thumbnail */}
      {rec.imageDataUrl && (
        <div className="print-thumb-wrap">
          <img
            src={rec.imageDataUrl}
            alt="Analyzed eye"
            className="print-thumb"
          />
        </div>
      )}

      {/* Overall */}
      <div className="print-overall">
        <span className="print-overall-label">Overall Risk Assessment</span>
        <span
          className="print-overall-badge"
          style={{ color: overallCfg.color }}
        >
          {overall}/100 — {overallCfg.label}
        </span>
      </div>

      {/* Scores */}
      <div className="print-scores">
        <ScoreRow label="Jaundice Indicator" score={j} />
        <ScoreRow label="Anemia Indicator" score={a} />
        <ScoreRow label="Corneal Arcus Indicator" score={ca} />
      </div>

      {/* Reasoning */}
      <div className="print-reasoning">
        <h3 className="print-section-heading">Indicator Reasoning</h3>
        {(
          [
            { name: "Jaundice", ind: rec.result.jaundice },
            { name: "Anemia", ind: rec.result.anemia },
            { name: "Corneal Arcus", ind: rec.result.cornealArcus },
          ] as const
        ).map(({ name, ind }) => (
          <div key={name} className="print-indicator-block">
            <strong>{name}</strong>
            <p className="print-threshold">{ind.thresholdComparison}</p>
            <div className="print-tag-row">
              <span className="print-tag-group">
                Regions: {ind.regionsAnalyzed.join(", ")}
              </span>
              <span className="print-tag-group">
                Measurements: {ind.measurements.join(", ")}
              </span>
              <span className="print-tag-group">
                Confidence: {ind.confidence}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* AI Summary */}
      {rec.llmSummary && (
        <div className="print-summary">
          <h3 className="print-section-heading">AI Plain-Language Summary</h3>
          <p>{rec.llmSummary}</p>
        </div>
      )}
    </div>
  );
}

export function PrintableReport() {
  const [records, setRecords] = useState<ExportRecord[]>([]);
  const [title, setTitle] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    const root = document.getElementById("ocuscreen-print-root");
    if (!root) return;

    const observer = new MutationObserver(() => {
      const isActive = root.hasAttribute("data-print-active");
      setActive(isActive);
      if (isActive) {
        const raw = root.getAttribute("data-print-records");
        const t = root.getAttribute("data-print-title") ?? "OcuScreen+ Report";
        setTitle(t);
        if (raw) {
          try {
            setRecords(JSON.parse(raw) as ExportRecord[]);
          } catch {
            setRecords([]);
          }
        }
      } else {
        setRecords([]);
      }
    });

    observer.observe(root, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const printRoot = document.getElementById("ocuscreen-print-root");
  if (!printRoot || !active || records.length === 0) return null;

  const exportedAt = new Date().toLocaleString();

  return createPortal(
    <div id="ocuscreen-printable" aria-hidden="true">
      {/* Header */}
      <div className="print-header">
        <div className="print-logo-row">
          <span className="print-logo-text">OcuScreen+</span>
          <span className="print-logo-sub">Eye Screening Research Tool</span>
        </div>
        <div className="print-report-meta">
          <p className="print-report-title">{title}</p>
          <p className="print-report-date">Generated: {exportedAt}</p>
        </div>
      </div>

      {/* Records */}
      {records.map((rec, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: print report
        <RecordSection key={i} rec={rec} />
      ))}

      {/* Disclaimer */}
      <div className="print-disclaimer">
        <strong>Medical Disclaimer</strong>
        <p>{MEDICAL_DISCLAIMER}</p>
      </div>

      {/* Footer */}
      <div className="print-footer">
        <span>OcuScreen+ &bull; caffeine.ai &bull; Research Use Only</span>
        <span>{exportedAt}</span>
      </div>
    </div>,
    printRoot,
  );
}
