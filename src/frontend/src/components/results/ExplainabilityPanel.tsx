import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { IndicatorScore, RiskLevel } from "@/types/screening";
import { scoreToRisk } from "@/types/screening";
import {
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Microscope,
  Ruler,
} from "lucide-react";
import { useState } from "react";

interface IndicatorExplainProps {
  title: string;
  icon: React.ReactNode;
  indicator: IndicatorScore;
  defaultOpen?: boolean;
}

const thresholdBg: Record<RiskLevel, string> = {
  low: "bg-accent/10 border-accent/30 dark:bg-accent/15 dark:border-accent/25",
  moderate:
    "bg-chart-2/10 border-chart-2/30 dark:bg-chart-2/15 dark:border-chart-2/25",
  elevated:
    "bg-destructive/10 border-destructive/30 dark:bg-destructive/15 dark:border-destructive/25",
};

function IndicatorExplain({
  title,
  icon,
  indicator,
  defaultOpen = false,
}: IndicatorExplainProps) {
  const [open, setOpen] = useState(defaultOpen);
  const risk = scoreToRisk(indicator.score);

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        type="button"
        className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors duration-200 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-ocid={`explainability.${title.toLowerCase().replace(/\s+/g, "_")}_toggle`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-primary shrink-0" aria-hidden="true">
            {icon}
          </span>
          <span className="font-body text-sm font-medium text-foreground truncate">
            {title}
          </span>
        </div>
        {open ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
        )}
      </button>

      {open && (
        <div className="px-4 pb-4 pt-3 space-y-4 bg-card">
          {/* Regions */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Microscope
                className="h-3.5 w-3.5 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wide">
                Regions Analyzed
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {indicator.regionsAnalyzed.map((r) => (
                <Badge key={r} variant="outline" className="text-xs font-body">
                  {r}
                </Badge>
              ))}
            </div>
          </div>

          {/* Measurements */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Ruler
                className="h-3.5 w-3.5 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wide">
                Measurements
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {indicator.measurements.map((m) => (
                <Badge
                  key={m}
                  variant="secondary"
                  className="text-xs font-mono"
                >
                  {m}
                </Badge>
              ))}
            </div>
          </div>

          {/* Threshold comparison */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <FlaskConical
                className="h-3.5 w-3.5 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wide">
                Threshold Comparison
              </p>
            </div>
            <div
              className={cn(
                "rounded-md border p-3 text-xs font-body text-foreground leading-relaxed",
                thresholdBg[risk],
              )}
            >
              {indicator.thresholdComparison}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Eye Anatomy Diagram ──────────────────────────────────────────────────────
function EyeAnatomyDiagram() {
  return (
    <div className="rounded-lg border border-border bg-card p-4 mb-4">
      <p className="text-xs font-mono text-muted-foreground uppercase tracking-wide mb-3">
        Eye Anatomy — Regions Analyzed
      </p>
      <div className="flex items-center justify-center">
        <svg
          viewBox="0 0 320 200"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Eye anatomy diagram showing sclera, conjunctiva, and cornea"
          role="img"
          className="w-full max-w-xs"
        >
          {/* Sclera — outer white of the eye */}
          <ellipse
            cx="160"
            cy="100"
            rx="130"
            ry="80"
            fill="#f8f8f0"
            stroke="#c0b8a0"
            strokeWidth="1.5"
          />

          {/* Conjunctiva — thin membrane over sclera, slightly pinkish tint */}
          <ellipse
            cx="160"
            cy="100"
            rx="130"
            ry="80"
            fill="none"
            stroke="#e8b4b0"
            strokeWidth="4"
            strokeDasharray="8 4"
            opacity="0.6"
          />

          {/* Iris */}
          <ellipse
            cx="160"
            cy="100"
            rx="52"
            ry="52"
            fill="#5b8fb9"
            stroke="#3a6b8e"
            strokeWidth="1"
          />

          {/* Iris detail rings */}
          <ellipse
            cx="160"
            cy="100"
            rx="40"
            ry="40"
            fill="#4a7ea8"
            stroke="none"
          />
          <ellipse
            cx="160"
            cy="100"
            rx="28"
            ry="28"
            fill="#3a6b8e"
            stroke="none"
          />

          {/* Pupil */}
          <ellipse cx="160" cy="100" rx="18" ry="18" fill="#111" />

          {/* Cornea — transparent dome over iris */}
          <ellipse
            cx="160"
            cy="100"
            rx="52"
            ry="52"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="3"
            opacity="0.85"
          />
          <ellipse
            cx="160"
            cy="100"
            rx="56"
            ry="56"
            fill="none"
            stroke="#bfdbfe"
            strokeWidth="1"
            opacity="0.5"
          />

          {/* Catchlight / specular highlight */}
          <ellipse
            cx="142"
            cy="80"
            rx="9"
            ry="6"
            fill="white"
            opacity="0.6"
            transform="rotate(-15 142 80)"
          />

          {/* ── LABELS ── */}

          {/* Sclera label — right side */}
          <line
            x1="285"
            y1="100"
            x2="248"
            y2="100"
            stroke="#a0907a"
            strokeWidth="1"
            markerEnd="url(#arrowGray)"
          />
          <text
            x="290"
            y="97"
            fontSize="10"
            fill="currentColor"
            fontFamily="Arial, sans-serif"
            fontWeight="600"
            className="fill-foreground"
          >
            Sclera
          </text>
          <text
            x="290"
            y="108"
            fontSize="8"
            fill="#9ca3af"
            fontFamily="Arial, sans-serif"
          >
            (white of eye)
          </text>

          {/* Conjunctiva label — top right */}
          <line
            x1="268"
            y1="52"
            x2="232"
            y2="70"
            stroke="#c08080"
            strokeWidth="1"
            markerEnd="url(#arrowPink)"
          />
          <text
            x="220"
            y="44"
            fontSize="10"
            fill="currentColor"
            fontFamily="Arial, sans-serif"
            fontWeight="600"
            className="fill-foreground"
          >
            Conjunctiva
          </text>
          <text
            x="220"
            y="55"
            fontSize="8"
            fill="#9ca3af"
            fontFamily="Arial, sans-serif"
          >
            (mucous membrane)
          </text>

          {/* Cornea label — left side */}
          <line
            x1="36"
            y1="100"
            x2="104"
            y2="100"
            stroke="#4a90d9"
            strokeWidth="1"
            markerEnd="url(#arrowBlue)"
          />
          <text
            x="2"
            y="97"
            fontSize="10"
            fill="currentColor"
            fontFamily="Arial, sans-serif"
            fontWeight="600"
            className="fill-foreground"
          >
            Cornea
          </text>
          <text
            x="2"
            y="108"
            fontSize="8"
            fill="#9ca3af"
            fontFamily="Arial, sans-serif"
          >
            (transparent)
          </text>

          {/* Arrow marker defs */}
          <defs>
            <marker
              id="arrowGray"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L6,3 z" fill="#a0907a" />
            </marker>
            <marker
              id="arrowPink"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L6,3 z" fill="#c08080" />
            </marker>
            <marker
              id="arrowBlue"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L6,3 z" fill="#4a90d9" />
            </marker>
          </defs>
        </svg>
      </div>
      <div className="flex flex-wrap justify-center gap-3 mt-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-body">
          <span className="inline-block w-3 h-3 rounded-full bg-[#f8f8f0] border border-[#c0b8a0]" />
          <span className="text-muted-foreground">Sclera</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-body">
          <span className="inline-block w-3 h-3 rounded-full border-2 border-dashed border-[#e8b4b0]" />
          <span className="text-muted-foreground">Conjunctiva</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-body">
          <span className="inline-block w-3 h-3 rounded-full border-2 border-[#93c5fd]" />
          <span className="text-muted-foreground">Cornea</span>
        </span>
      </div>
    </div>
  );
}

export interface ExplainabilityPanelProps {
  jaundice: IndicatorScore;
  anemia: IndicatorScore;
  cornealArcus: IndicatorScore;
  className?: string;
}

export function ExplainabilityPanel({
  jaundice,
  anemia,
  cornealArcus,
  className,
}: ExplainabilityPanelProps) {
  return (
    <div
      className={cn("space-y-2", className)}
      data-ocid="explainability.panel"
    >
      <p className="text-xs font-mono text-muted-foreground uppercase tracking-wide mb-3">
        Reasoning &amp; Evidence
      </p>
      <EyeAnatomyDiagram />
      <IndicatorExplain
        title="Jaundice Analysis"
        icon={<FlaskConical className="h-4 w-4" />}
        indicator={jaundice}
        defaultOpen
      />
      <IndicatorExplain
        title="Anemia Analysis"
        icon={<Microscope className="h-4 w-4" />}
        indicator={anemia}
      />
      <IndicatorExplain
        title="Corneal Arcus Analysis"
        icon={<Ruler className="h-4 w-4" />}
        indicator={cornealArcus}
      />
    </div>
  );
}
