import { j as jsxRuntimeExports, c as cn, r as reactExports, s as scoreToRisk, S as Skeleton, a as useScreeningStore, u as useRouter, b as useExport } from "./index-gqXdlvDS.js";
import { c as createLucideIcon, B as Badge, a as Button, T as TriangleAlert, u as useAuth, E as Eye, L as Layout, D as DisclaimerBanner } from "./Layout-DOSS2m-Y.js";
import { a as useGenerateScreeningSummary, b as useSaveScreening, c as useSetScreeningSummary, E as ExternalBlob, d as useMySettings } from "./useQueries-D2uyAwr8.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-Cpk02BpJ.js";
import { S as Separator } from "./separator-COv2a6sT.js";
import { F as FlaskConical, Z as Zap } from "./zap-DHr_jae5.js";
import { C as ChevronUp, a as ChevronDown } from "./chevron-up-B8y0qzgC.js";
import { B as Brain } from "./brain-Gx5swGAz.js";
import { R as RefreshCw } from "./refresh-cw-afl7TT3b.js";
import { R as RiskBadge, S as ScoreBar, D as Download } from "./ScoreBar-BJInDe_r.js";
import { L as LoaderCircle, C as CircleCheck } from "./loader-circle-BcvxpV6a.js";
import { A as ArrowLeftRight } from "./arrow-left-right-CpB2Jl97.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
];
const BookmarkCheck = createLucideIcon("bookmark-check", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 18h8", key: "1borvv" }],
  ["path", { d: "M3 22h18", key: "8prr45" }],
  ["path", { d: "M14 22a7 7 0 1 0 0-14h-1", key: "1jwaiy" }],
  ["path", { d: "M9 14h2", key: "197e7h" }],
  ["path", { d: "M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z", key: "1bmzmy" }],
  ["path", { d: "M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3", key: "1drr47" }]
];
const Microscope = createLucideIcon("microscope", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
      key: "icamh8"
    }
  ],
  ["path", { d: "m14.5 12.5 2-2", key: "inckbg" }],
  ["path", { d: "m11.5 9.5 2-2", key: "fmmyf7" }],
  ["path", { d: "m8.5 6.5 2-2", key: "vc6u1g" }],
  ["path", { d: "m17.5 15.5 2-2", key: "wo5hmg" }]
];
const Ruler = createLucideIcon("ruler", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
const thresholdBg = {
  low: "bg-accent/10 border-accent/30 dark:bg-accent/15 dark:border-accent/25",
  moderate: "bg-chart-2/10 border-chart-2/30 dark:bg-chart-2/15 dark:border-chart-2/25",
  elevated: "bg-destructive/10 border-destructive/30 dark:bg-destructive/15 dark:border-destructive/25"
};
function IndicatorExplain({
  title,
  icon,
  indicator,
  defaultOpen = false
}) {
  const [open, setOpen] = reactExports.useState(defaultOpen);
  const risk = scoreToRisk(indicator.score);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-lg overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors duration-200 text-left",
        onClick: () => setOpen((v) => !v),
        "aria-expanded": open,
        "data-ocid": `explainability.${title.toLowerCase().replace(/\s+/g, "_")}_toggle`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary shrink-0", "aria-hidden": "true", children: icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm font-medium text-foreground truncate", children: title })
          ] }),
          open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4 text-muted-foreground shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground shrink-0" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 pt-3 space-y-4 bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Microscope,
            {
              className: "h-3.5 w-3.5 text-muted-foreground",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wide", children: "Regions Analyzed" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: indicator.regionsAnalyzed.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs font-body", children: r }, r)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Ruler,
            {
              className: "h-3.5 w-3.5 text-muted-foreground",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wide", children: "Measurements" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: indicator.measurements.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "secondary",
            className: "text-xs font-mono",
            children: m
          },
          m
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            FlaskConical,
            {
              className: "h-3.5 w-3.5 text-muted-foreground",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wide", children: "Threshold Comparison" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "rounded-md border p-3 text-xs font-body text-foreground leading-relaxed",
              thresholdBg[risk]
            ),
            children: indicator.thresholdComparison
          }
        )
      ] })
    ] })
  ] });
}
function EyeAnatomyDiagram() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-4 mb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wide mb-3", children: "Eye Anatomy — Regions Analyzed" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        viewBox: "0 0 320 200",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-label": "Eye anatomy diagram showing sclera, conjunctiva, and cornea",
        role: "img",
        className: "w-full max-w-xs",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "ellipse",
            {
              cx: "160",
              cy: "100",
              rx: "130",
              ry: "80",
              fill: "#f8f8f0",
              stroke: "#c0b8a0",
              strokeWidth: "1.5"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "ellipse",
            {
              cx: "160",
              cy: "100",
              rx: "130",
              ry: "80",
              fill: "none",
              stroke: "#e8b4b0",
              strokeWidth: "4",
              strokeDasharray: "8 4",
              opacity: "0.6"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "ellipse",
            {
              cx: "160",
              cy: "100",
              rx: "52",
              ry: "52",
              fill: "#5b8fb9",
              stroke: "#3a6b8e",
              strokeWidth: "1"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "ellipse",
            {
              cx: "160",
              cy: "100",
              rx: "40",
              ry: "40",
              fill: "#4a7ea8",
              stroke: "none"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "ellipse",
            {
              cx: "160",
              cy: "100",
              rx: "28",
              ry: "28",
              fill: "#3a6b8e",
              stroke: "none"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "160", cy: "100", rx: "18", ry: "18", fill: "#111" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "ellipse",
            {
              cx: "160",
              cy: "100",
              rx: "52",
              ry: "52",
              fill: "none",
              stroke: "#93c5fd",
              strokeWidth: "3",
              opacity: "0.85"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "ellipse",
            {
              cx: "160",
              cy: "100",
              rx: "56",
              ry: "56",
              fill: "none",
              stroke: "#bfdbfe",
              strokeWidth: "1",
              opacity: "0.5"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "ellipse",
            {
              cx: "142",
              cy: "80",
              rx: "9",
              ry: "6",
              fill: "white",
              opacity: "0.6",
              transform: "rotate(-15 142 80)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "285",
              y1: "100",
              x2: "248",
              y2: "100",
              stroke: "#a0907a",
              strokeWidth: "1",
              markerEnd: "url(#arrowGray)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "290",
              y: "97",
              fontSize: "10",
              fill: "currentColor",
              fontFamily: "Arial, sans-serif",
              fontWeight: "600",
              className: "fill-foreground",
              children: "Sclera"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "290",
              y: "108",
              fontSize: "8",
              fill: "#9ca3af",
              fontFamily: "Arial, sans-serif",
              children: "(white of eye)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "268",
              y1: "52",
              x2: "232",
              y2: "70",
              stroke: "#c08080",
              strokeWidth: "1",
              markerEnd: "url(#arrowPink)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "220",
              y: "44",
              fontSize: "10",
              fill: "currentColor",
              fontFamily: "Arial, sans-serif",
              fontWeight: "600",
              className: "fill-foreground",
              children: "Conjunctiva"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "220",
              y: "55",
              fontSize: "8",
              fill: "#9ca3af",
              fontFamily: "Arial, sans-serif",
              children: "(mucous membrane)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "36",
              y1: "100",
              x2: "104",
              y2: "100",
              stroke: "#4a90d9",
              strokeWidth: "1",
              markerEnd: "url(#arrowBlue)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "2",
              y: "97",
              fontSize: "10",
              fill: "currentColor",
              fontFamily: "Arial, sans-serif",
              fontWeight: "600",
              className: "fill-foreground",
              children: "Cornea"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "2",
              y: "108",
              fontSize: "8",
              fill: "#9ca3af",
              fontFamily: "Arial, sans-serif",
              children: "(transparent)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "marker",
              {
                id: "arrowGray",
                markerWidth: "6",
                markerHeight: "6",
                refX: "5",
                refY: "3",
                orient: "auto",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0,0 L0,6 L6,3 z", fill: "#a0907a" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "marker",
              {
                id: "arrowPink",
                markerWidth: "6",
                markerHeight: "6",
                refX: "5",
                refY: "3",
                orient: "auto",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0,0 L0,6 L6,3 z", fill: "#c08080" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "marker",
              {
                id: "arrowBlue",
                markerWidth: "6",
                markerHeight: "6",
                refX: "5",
                refY: "3",
                orient: "auto",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0,0 L0,6 L6,3 z", fill: "#4a90d9" })
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-3 mt-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs font-body", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-3 h-3 rounded-full bg-[#f8f8f0] border border-[#c0b8a0]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Sclera" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs font-body", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-3 h-3 rounded-full border-2 border-dashed border-[#e8b4b0]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Conjunctiva" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs font-body", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-3 h-3 rounded-full border-2 border-[#93c5fd]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Cornea" })
      ] })
    ] })
  ] });
}
function ExplainabilityPanel({
  jaundice,
  anemia,
  cornealArcus,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn("space-y-2", className),
      "data-ocid": "explainability.panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wide mb-3", children: "Reasoning & Evidence" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(EyeAnatomyDiagram, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          IndicatorExplain,
          {
            title: "Jaundice Analysis",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-4 w-4" }),
            indicator: jaundice,
            defaultOpen: true
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          IndicatorExplain,
          {
            title: "Anemia Analysis",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Microscope, { className: "h-4 w-4" }),
            indicator: anemia
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          IndicatorExplain,
          {
            title: "Corneal Arcus Analysis",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Ruler, { className: "h-4 w-4" }),
            indicator: cornealArcus
          }
        )
      ]
    }
  );
}
function EyeRegionOverlay({
  imageUrl,
  className,
  alt = "Analyzed eye"
}) {
  const canvasRef = reactExports.useRef(null);
  const imgRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    const imgEl = imgRef.current;
    if (!canvas || !imgEl || !imageUrl) return;
    const draw = () => {
      const W = canvas.offsetWidth || canvas.width;
      const H = canvas.offsetHeight || canvas.height;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;
      const scleraW = W * 0.22;
      const scleraH = H * 0.28;
      const scleraCenterY = cy;
      ctx.save();
      ctx.strokeStyle = "#F59E0B";
      ctx.fillStyle = "rgba(245,158,11,0.12)";
      ctx.lineWidth = 1.5;
      const lx = W * 0.18;
      ctx.beginPath();
      ctx.ellipse(lx, scleraCenterY, scleraW, scleraH, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const rx = W * 0.82;
      ctx.beginPath();
      ctx.ellipse(rx, scleraCenterY, scleraW, scleraH, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      drawLabel(
        ctx,
        "Sclera",
        lx - scleraW - 4,
        scleraCenterY - 6,
        "#F59E0B",
        "right"
      );
      drawLabel(
        ctx,
        "Sclera",
        rx + scleraW + 4,
        scleraCenterY - 6,
        "#F59E0B",
        "left"
      );
      const arcSpanHalf = W * 0.3;
      ctx.save();
      ctx.strokeStyle = "#22C55E";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, H * 0.05, arcSpanHalf, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, H * 0.95, arcSpanHalf, Math.PI + 0.2, -0.2);
      ctx.stroke();
      ctx.restore();
      drawLabel(
        ctx,
        "Conjunctiva",
        cx + arcSpanHalf + 6,
        H * 0.14,
        "#22C55E",
        "left"
      );
      const corneaR = W * 0.18;
      ctx.save();
      ctx.strokeStyle = "#3B82F6";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, corneaR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      const labelX = cx + corneaR + 10;
      const labelY = cy - corneaR * 0.5;
      ctx.save();
      ctx.strokeStyle = "rgba(59,130,246,0.6)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx + corneaR * 0.7, cy - corneaR * 0.7);
      ctx.lineTo(labelX, labelY);
      ctx.stroke();
      ctx.restore();
      drawLabel(ctx, "Cornea", labelX, labelY, "#3B82F6", "left");
    };
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      draw();
    } else {
      imgEl.onload = draw;
    }
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [imageUrl]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: ["relative overflow-hidden", className].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            ref: imgRef,
            src: imageUrl,
            alt,
            className: "w-full h-full object-cover block"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "canvas",
          {
            ref: canvasRef,
            style: {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none"
            }
          }
        )
      ]
    }
  );
}
function drawLabel(ctx, text, x, y, color, align = "left") {
  ctx.save();
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  const padding = 3;
  const measured = ctx.measureText(text);
  const tw = measured.width;
  const th = 13;
  const bx = align === "right" ? x - tw - padding * 2 : x;
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  roundRect(ctx, bx - padding, y - th / 2 - 1, tw + padding * 2, th + 2, 4);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  const dotX = align === "right" ? x + 5 : x - 5;
  ctx.arc(dotX, y, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
function LLMSummarySection({
  result,
  summary,
  onSummaryGenerated,
  // autoGenerate kept in props for API compatibility; summary always auto-generates on mount
  sessionIndex = 0
}) {
  const generate = useGenerateScreeningSummary();
  const autoFiredRef = reactExports.useRef(false);
  const buildFallbackSummary = () => {
    const j = Number(result.jaundice.score);
    const a = Number(result.anemia.score);
    const ca = Number(result.cornealArcus.score);
    const overall = Math.round((j + a + ca) / 3);
    const findings = [];
    if (j > 30)
      findings.push(
        `jaundice indicator at ${j}/100 (${j > 65 ? "elevated" : "moderate"} concern)`
      );
    if (a > 30)
      findings.push(
        `anemia indicator at ${a}/100 (${a > 65 ? "elevated" : "moderate"} concern)`
      );
    if (ca > 30)
      findings.push(
        `corneal arcus indicator at ${ca}/100 (${ca > 65 ? "elevated" : "moderate"} concern)`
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
      onSummaryGenerated(buildFallbackSummary());
    }
  };
  reactExports.useEffect(() => {
    if (!summary && !autoFiredRef.current) {
      autoFiredRef.current = true;
      generate.mutateAsync(result).then(onSummaryGenerated).catch(() => {
        onSummaryGenerated(buildFallbackSummary());
      });
    }
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "space-y-3",
      "data-ocid": `llm_summary.section.${sessionIndex + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-4 w-4 text-primary shrink-0", "aria-hidden": "true" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-semibold text-foreground", children: "AI Plain-Language Summary" })
          ] }),
          summary && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              onClick: handleGenerate,
              disabled: generate.isPending,
              className: "gap-1.5 font-body text-xs h-7",
              "data-ocid": `llm_summary.regenerate_button.${sessionIndex + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3 w-3" }),
                "Regenerate"
              ]
            }
          )
        ] }),
        generate.isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "space-y-2 py-1",
            "data-ocid": `llm_summary.loading_state.${sessionIndex + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4/5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" })
            ]
          }
        ),
        !generate.isPending && summary && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-3",
            "data-ocid": `llm_summary.content.${sessionIndex + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground leading-relaxed", children: summary }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 pt-1 border-t border-border/60", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TriangleAlert,
                  {
                    className: "h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5",
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "font-semibold text-amber-700 dark:text-amber-400", children: "Medical Disclaimer:" }),
                  " ",
                  "This AI-generated summary is for informational purposes only and does not constitute medical advice or diagnosis. Always consult a qualified healthcare professional."
                ] })
              ] })
            ]
          }
        ),
        !generate.isPending && !summary && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "space-y-2 py-1",
            "data-ocid": `llm_summary.loading_state.${sessionIndex + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4/5" })
            ]
          }
        )
      ]
    }
  );
}
const INDICATORS = [
  { key: "jaundice", label: "Jaundice", short: "Bilirubin marker" },
  { key: "anemia", label: "Anemia", short: "Hemoglobin marker" },
  {
    key: "cornealArcus",
    label: "Corneal Arcus",
    short: "Lipid marker"
  }
];
const riskRing = {
  low: "ring-accent/60 dark:ring-accent/50",
  moderate: "ring-chart-2/60 dark:ring-chart-2/50",
  elevated: "ring-destructive/60 dark:ring-destructive/50"
};
function ScoreOverview({ result, className }) {
  const scores = INDICATORS.map(({ key, label, short }) => ({
    label,
    short,
    score: Number(result[key].score),
    risk: scoreToRisk(result[key].score),
    confidence: result[key].confidence
  }));
  const composite = Math.round(
    scores.reduce((s, x) => s + x.score, 0) / scores.length
  );
  const overallRisk = scoreToRisk(BigInt(composite));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("space-y-5", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "w-16 h-16 rounded-full ring-2 flex items-center justify-center bg-card shrink-0",
            riskRing[overallRisk]
          ),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xl font-bold text-foreground tabular-nums", children: composite })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Composite Risk Score" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RiskBadge, { level: overallRisk, size: "lg", className: "mt-1" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: scores.map(({ label, short, score, risk, confidence }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm font-medium text-foreground truncate", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-body text-xs text-muted-foreground hidden sm:inline", children: [
            "· ",
            short
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ConfidencePip, { level: confidence }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RiskBadge, { level: risk, size: "sm" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreBar, { score, maxScore: 100, level: risk, showValue: true })
    ] }, label)) })
  ] });
}
function ConfidencePip({ level }) {
  const map = {
    low: { cls: "bg-muted-foreground/50", label: "Low confidence" },
    medium: { cls: "bg-chart-2/80", label: "Medium confidence" },
    high: { cls: "bg-accent", label: "High confidence" }
  };
  const cfg = map[level] ?? map.medium;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "inline-flex items-center gap-1 text-xs font-mono text-muted-foreground",
      title: cfg.label,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("w-2 h-2 rounded-full shrink-0", cfg.cls) }),
        level
      ]
    }
  );
}
function ResultCard({
  session,
  sessionIndex,
  autoGenerateSummary,
  onSummaryUpdate,
  onExportJson,
  onExportPdf
}) {
  const { isLoggedIn } = useAuth();
  const saveScreening = useSaveScreening();
  const setScreeningSummary = useSetScreeningSummary();
  const [savedId, setSavedId] = reactExports.useState(null);
  const [saveError, setSaveError] = reactExports.useState(null);
  const [showExplain, setShowExplain] = reactExports.useState(false);
  const result = session.result;
  const idx = sessionIndex + 1;
  const handleSave = async () => {
    if (!isLoggedIn || !session.imageDataUrl) return;
    setSaveError(null);
    try {
      const imageBytes = await fetch(session.imageDataUrl).then((r) => r.arrayBuffer()).then((ab) => new Uint8Array(ab));
      const imageBlob = ExternalBlob.fromBytes(imageBytes);
      let calibrationBlob = null;
      if (session.calibrationImageDataUrl) {
        const calibBytes = await fetch(session.calibrationImageDataUrl).then((r) => r.arrayBuffer()).then((ab) => new Uint8Array(ab));
        calibrationBlob = ExternalBlob.fromBytes(calibBytes);
      }
      const id = await saveScreening.mutateAsync({
        sessionId: session.sessionId,
        imageBlob,
        calibrationBlob,
        result
      });
      setSavedId(id);
      if (session.llmSummary) {
        await setScreeningSummary.mutateAsync({
          screeningId: id,
          summary: session.llmSummary
        });
      }
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : "Save failed. Please try again."
      );
    }
  };
  const handleSummaryGenerated = async (text) => {
    onSummaryUpdate(text);
    if (savedId) {
      try {
        await setScreeningSummary.mutateAsync({
          screeningId: savedId,
          summary: text
        });
      } catch {
      }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "border-border bg-card overflow-hidden",
      "data-ocid": `results.card.${idx}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "bg-muted/30 border-b border-border pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 flex-wrap", children: [
            session.imageDataUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                EyeRegionOverlay,
                {
                  imageUrl: session.imageDataUrl,
                  alt: `Eye screening ${idx}`,
                  className: "w-20 h-20 rounded-lg border border-border shadow-sm"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-mono flex items-center justify-center font-bold", children: idx })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-lg bg-muted border border-border flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Eye,
              {
                className: "h-8 w-8 text-muted-foreground",
                "aria-hidden": "true"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-base font-semibold text-foreground", children: [
                  "Screening ",
                  idx
                ] }),
                result.calibrationApplied && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-xs font-body gap-1 border-emerald-300 text-emerald-700 dark:text-emerald-400",
                    "data-ocid": `results.calibration_badge.${idx}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3" }),
                      "Calibrated"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs font-body text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                new Date(session.timestamp).toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap shrink-0", children: [
              isLoggedIn && !savedId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "outline",
                  onClick: handleSave,
                  disabled: saveScreening.isPending || setScreeningSummary.isPending,
                  className: "gap-1.5 font-body h-8",
                  "data-ocid": `results.save_button.${idx}`,
                  children: [
                    saveScreening.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-3.5 w-3.5" }),
                    "Save"
                  ]
                }
              ),
              savedId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "inline-flex items-center gap-1.5 text-xs font-body text-emerald-700 dark:text-emerald-400",
                  "data-ocid": `results.saved_state.${idx}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCheck, { className: "h-3.5 w-3.5" }),
                    "Saved"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "ghost",
                  onClick: onExportJson,
                  className: "gap-1.5 font-body h-8 text-xs",
                  "data-ocid": `results.export_json_button.${idx}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                    "JSON"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "ghost",
                  onClick: onExportPdf,
                  className: "gap-1.5 font-body h-8 text-xs",
                  "data-ocid": `results.export_pdf_button.${idx}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                    "PDF"
                  ]
                }
              )
            ] })
          ] }),
          saveError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs font-body text-destructive mt-2",
              "data-ocid": `results.save_error.${idx}`,
              children: saveError
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreOverview, { result, "data-ocid": `results.scores.${idx}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setShowExplain((v) => !v),
                className: "flex items-center gap-2 text-sm font-body font-medium text-primary hover:text-primary/80 transition-colors duration-200",
                "data-ocid": `results.explainability_toggle.${idx}`,
                "aria-expanded": showExplain,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                  showExplain ? "Hide" : "Show",
                  " Reasoning & Evidence"
                ]
              }
            ),
            showExplain && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              ExplainabilityPanel,
              {
                jaundice: result.jaundice,
                anemia: result.anemia,
                cornealArcus: result.cornealArcus
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            LLMSummarySection,
            {
              result,
              summary: session.llmSummary,
              onSummaryGenerated: handleSummaryGenerated,
              autoGenerate: autoGenerateSummary,
              sessionIndex
            }
          )
        ] })
      ]
    }
  );
}
function ResultsPage() {
  var _a, _b;
  const { state, setSummary, addGuestSession } = useScreeningStore();
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const { data: settings } = useMySettings();
  const { exportSessionJson, exportSessionPdf } = useExport();
  const autoGenerateSummary = (settings == null ? void 0 : settings.autoGenerateSummary) ?? false;
  const sessions = [];
  if ((_a = state.currentSession) == null ? void 0 : _a.result) sessions.push(state.currentSession);
  for (const s of state.guestSessions) {
    if (s.result && s.sessionId !== ((_b = state.currentSession) == null ? void 0 : _b.sessionId)) {
      sessions.push(s);
    }
  }
  if (sessions.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex-1 flex items-center justify-center flex-col gap-5 p-8",
        "data-ocid": "results.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-8 w-8 text-muted-foreground", "aria-hidden": "true" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No results yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground max-w-xs", children: "Run an eye screening to see your analysis results here." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: () => router.navigate({ to: "/screen" }),
              "data-ocid": "results.start_screening_button",
              children: "Start Screening"
            }
          )
        ]
      }
    ) });
  }
  const handleSummaryUpdate = (summary) => {
    setSummary(summary);
    if (!isLoggedIn && state.currentSession) {
      addGuestSession({ ...state.currentSession, llmSummary: summary });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DisclaimerBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-4xl mx-auto px-4 sm:px-6 py-8 w-full space-y-6",
        "data-ocid": "results.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Screening Results" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 font-body text-sm text-muted-foreground", children: [
                sessions.length,
                " image",
                sessions.length !== 1 ? "s" : "",
                " analyzed in this session"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              sessions.length >= 2 && isLoggedIn && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => router.navigate({ to: "/compare" }),
                  className: "gap-1.5 font-body",
                  "data-ocid": "results.compare_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeftRight, { className: "h-3.5 w-3.5" }),
                    "Compare"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => {
                    for (const s of sessions) exportSessionJson(s);
                  },
                  className: "gap-1.5 font-body",
                  "data-ocid": "results.export_json_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                    "Export JSON"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => exportSessionPdf(sessions[0]),
                  className: "gap-1.5 font-body",
                  "data-ocid": "results.export_pdf_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                    "Export PDF"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  onClick: () => router.navigate({ to: "/screen" }),
                  className: "gap-1.5 font-body",
                  "data-ocid": "results.new_screening_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
                    "New Screening"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", "data-ocid": "results.cards_list", children: sessions.map((session, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ResultCard,
            {
              session,
              sessionIndex: idx,
              autoGenerateSummary,
              onSummaryUpdate: handleSummaryUpdate,
              onExportJson: () => exportSessionJson(session),
              onExportPdf: () => exportSessionPdf(session)
            },
            session.sessionId
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground text-center pb-2", children: [
            "OcuScreen+ is a research prototype.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "font-semibold", children: "Not a medical diagnosis." }),
            " ",
            "Consult a qualified healthcare professional for any health concerns."
          ] })
        ]
      }
    )
  ] });
}
export {
  ResultsPage as default
};
