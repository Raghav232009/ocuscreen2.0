import { c as createLucideIcon } from "./Layout-DOSS2m-Y.js";
import { j as jsxRuntimeExports, c as cn } from "./index-gqXdlvDS.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode);
const riskConfig = {
  low: {
    label: "Low Risk",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/50"
  },
  moderate: {
    label: "Moderate Risk",
    className: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/50"
  },
  elevated: {
    label: "Elevated Risk",
    className: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800/50"
  }
};
const sizeClass = {
  sm: "text-xs px-2 py-0.5",
  md: "text-xs px-2.5 py-1",
  lg: "text-sm px-3 py-1.5"
};
function RiskBadge({ level, className, size = "md" }) {
  const config = riskConfig[level];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1 font-semibold font-body rounded-md border",
        sizeClass[size],
        config.className,
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn("w-1.5 h-1.5 rounded-full", {
              "bg-emerald-500": level === "low",
              "bg-amber-500": level === "moderate",
              "bg-red-500": level === "elevated"
            }),
            "aria-hidden": "true"
          }
        ),
        config.label
      ]
    }
  );
}
const trackColor = {
  low: "bg-emerald-500",
  moderate: "bg-amber-500",
  elevated: "bg-red-500"
};
function resolveLevel(score, max) {
  const pct = score / max * 100;
  if (pct <= 30) return "low";
  if (pct <= 65) return "moderate";
  return "elevated";
}
function ScoreBar({
  score,
  maxScore = 100,
  level,
  label,
  showValue = true,
  className
}) {
  const displayLevel = level ?? resolveLevel(score, maxScore);
  const pct = Math.min(100, Math.max(0, score / maxScore * 100));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex flex-col gap-1", className), children: [
    (label || showValue) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      label && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground truncate", children: label }),
      showValue && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono font-medium tabular-nums text-foreground shrink-0", children: [
        score,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          "/",
          maxScore
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-full h-2 rounded-full bg-muted overflow-hidden",
        role: "progressbar",
        tabIndex: 0,
        "aria-valuenow": score,
        "aria-valuemin": 0,
        "aria-valuemax": maxScore,
        "aria-label": label,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "h-full rounded-full transition-all duration-700 ease-out",
              trackColor[displayLevel]
            ),
            style: { width: `${pct}%` }
          }
        )
      }
    )
  ] });
}
export {
  Download as D,
  RiskBadge as R,
  ScoreBar as S
};
