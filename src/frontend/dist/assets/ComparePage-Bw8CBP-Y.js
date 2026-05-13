import { j as jsxRuntimeExports, c as cn, s as scoreToRisk, u as useRouter, r as reactExports, S as Skeleton, a as useScreeningStore } from "./index-gqXdlvDS.js";
import { R as RiskBadge, S as ScoreBar } from "./ScoreBar-BJInDe_r.js";
import { B as Badge, u as useAuth, L as Layout, D as DisclaimerBanner, a as Button } from "./Layout-DOSS2m-Y.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-Cpk02BpJ.js";
import { C as Calendar, a as ComparisonExportButtons } from "./ExportButtons-BktoMYtl.js";
import { B as Brain } from "./brain-Gx5swGAz.js";
import { S as Separator } from "./separator-COv2a6sT.js";
import { f as useScreeningHistory } from "./useQueries-D2uyAwr8.js";
import { A as ArrowLeftRight } from "./arrow-left-right-CpB2Jl97.js";
import { d as CircleAlert } from "./index-BBEKWfd6.js";
import "./index-R3DcVl1_.js";
function ScoreDeltaBadge({
  scoreA,
  scoreB,
  className
}) {
  const delta = scoreB - scoreA;
  const absDelta = Math.abs(delta);
  if (delta === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: cn(
          "inline-flex items-center gap-0.5 text-xs font-mono font-semibold px-1.5 py-0.5 rounded border",
          "bg-muted text-muted-foreground border-border",
          className
        ),
        "aria-label": "No change",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: "=" }),
          " 0"
        ]
      }
    );
  }
  const isWorsening = delta > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-0.5 text-xs font-mono font-semibold px-1.5 py-0.5 rounded border",
        isWorsening ? "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800/50" : "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800/50",
        className
      ),
      "aria-label": `${isWorsening ? "Worsened" : "Improved"} by ${absDelta}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: isWorsening ? "↑" : "↓" }),
        absDelta
      ]
    }
  );
}
const INDICATORS$1 = [
  { key: "jaundice", label: "Jaundice" },
  { key: "anemia", label: "Anemia" },
  { key: "cornealArcus", label: "Corneal Arcus" }
];
function ComparePanel({
  record,
  label,
  opponent,
  position,
  dataOcid
}) {
  const scores = INDICATORS$1.map(({ key, label: l }) => ({
    key,
    label: l,
    score: Number(record.result[key].score)
  }));
  const overallScore = Math.round(scores.reduce((s, x) => s + x.score, 0) / 3);
  const risk = scoreToRisk(BigInt(overallScore));
  const createdAt = new Date(Number(record.createdAt / 1000000n));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "border-border bg-card flex-1 min-w-0",
      "data-ocid": dataOcid ?? `compare.${position}_panel`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "font-body text-xs shrink-0", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3", "aria-hidden": "true" }),
              createdAt.toLocaleDateString(),
              " ",
              createdAt.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
              })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-36 rounded-lg overflow-hidden border border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: record.imageBlob.getDirectURL(),
              alt: `Screening ${label}`,
              className: "w-full h-full object-cover",
              onError: (e) => {
                e.target.style.display = "none";
              }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RiskBadge, { level: risk, size: "sm" }),
            record.result.calibrationApplied && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs font-body border-emerald-300 text-emerald-700 dark:text-emerald-400",
                children: "Calibrated"
              }
            ),
            record.llmSummary && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs font-body gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-3 w-3" }),
              " AI Summary"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: scores.map(({ key, label: l, score }) => {
            const opponentScore = opponent ? Number(opponent.result[key].score) : null;
            const delta = opponentScore !== null ? position === "left" ? opponentScore - score : score - opponentScore : null;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground", children: l }),
                delta !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ScoreDeltaBadge,
                  {
                    scoreA: position === "left" ? score : opponentScore,
                    scoreB: position === "left" ? opponentScore : score,
                    "data-ocid": `compare.${position}_delta.${key}`
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreBar, { score, maxScore: 100, showValue: true })
            ] }, key);
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 border-t border-border pt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-display font-semibold text-foreground uppercase tracking-wide", children: "Reasoning" }),
            INDICATORS$1.map(({ key, label: l }) => {
              const indicator = record.result[key];
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-medium text-muted-foreground", children: l }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-foreground leading-relaxed", children: indicator.thresholdComparison }),
                indicator.measurements.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: indicator.measurements.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-xs font-mono bg-muted/60 px-1.5 py-0.5 rounded text-muted-foreground",
                    children: m
                  },
                  m
                )) })
              ] }, key);
            })
          ] }),
          record.llmSummary && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-md p-3 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-3.5 w-3.5 text-primary", "aria-hidden": "true" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold text-foreground", children: "AI Summary" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground leading-relaxed", children: record.llmSummary })
          ] })
        ] })
      ]
    }
  );
}
const INDICATORS = [
  { key: "jaundice", label: "Jaundice" },
  { key: "anemia", label: "Anemia" },
  { key: "cornealArcus", label: "Corneal Arcus" }
];
function GuestCompare() {
  const { state } = useScreeningStore();
  const sessions = state.guestSessions;
  if (sessions.length < 2 || !sessions[0].result || !sessions[1].result) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "border-dashed border-border",
        "data-ocid": "compare.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-12 pb-12 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-2", children: "Not enough screenings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm mb-6", children: "Complete at least 2 screenings in this session to compare." })
        ] })
      }
    );
  }
  const a = sessions[1];
  const b = sessions[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-300 text-xs font-body",
        role: "note",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 shrink-0", "aria-hidden": "true" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2", children: "Comparing your 2 most recent session screenings. Sign in to compare any screenings from your history." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-3 bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Score Delta Summary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: INDICATORS.map(({ key, label }) => {
        const scoreA = Number(a.result[key].score);
        const scoreB = Number(b.result[key].score);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between gap-3",
            "data-ocid": `compare.delta.${key}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-muted-foreground min-w-0", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 font-mono text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: scoreA }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ArrowLeftRight,
                  {
                    className: "h-3.5 w-3.5 text-muted-foreground",
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: scoreB }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreDeltaBadge, { scoreA, scoreB })
              ] })
            ]
          },
          key
        );
      }) })
    ] })
  ] });
}
function ComparePage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const { data, isLoading } = useScreeningHistory(0n, 20n);
  const [leftIdx, setLeftIdx] = reactExports.useState(0);
  const [rightIdx, setRightIdx] = reactExports.useState(1);
  const records = (data == null ? void 0 : data.records) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DisclaimerBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 py-10 w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Compare Screenings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 font-body text-muted-foreground text-sm", children: "Side-by-side analysis of two screening sessions" })
        ] }),
        isLoggedIn && records.length >= 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ComparisonExportButtons,
          {
            recordA: records[leftIdx],
            recordB: records[rightIdx],
            size: "sm"
          }
        )
      ] }),
      !isLoggedIn && /* @__PURE__ */ jsxRuntimeExports.jsx(GuestCompare, {}),
      isLoggedIn && isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-96 rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-96 rounded-xl" })
      ] }),
      isLoggedIn && !isLoading && records.length < 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "border-dashed border-border",
          "data-ocid": "compare.empty_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-12 pb-12 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-2", children: "Not enough screenings" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm mb-6", children: "You need at least 2 saved screenings to use Compare mode." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => router.navigate({ to: "/screen" }),
                "data-ocid": "compare.start_screening_button",
                children: "Start Screening"
              }
            )
          ] })
        }
      ),
      isLoggedIn && !isLoading && records.length >= 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-4 flex-wrap rounded-xl border border-border bg-card p-4",
            "data-ocid": "compare.selector",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-muted-foreground", children: "Screening A:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    value: leftIdx,
                    onChange: (e) => setLeftIdx(Number(e.target.value)),
                    className: "text-sm font-body border border-input bg-background rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring",
                    "data-ocid": "compare.left_select",
                    children: records.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: i, children: [
                      "#",
                      i + 1,
                      " —",
                      " ",
                      new Date(
                        Number(r.createdAt / 1000000n)
                      ).toLocaleDateString()
                    ] }, r.id.toString()))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ArrowLeftRight,
                {
                  className: "h-4 w-4 text-muted-foreground",
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-muted-foreground", children: "Screening B:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    value: rightIdx,
                    onChange: (e) => setRightIdx(Number(e.target.value)),
                    className: "text-sm font-body border border-input bg-background rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring",
                    "data-ocid": "compare.right_select",
                    children: records.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: i, children: [
                      "#",
                      i + 1,
                      " —",
                      " ",
                      new Date(
                        Number(r.createdAt / 1000000n)
                      ).toLocaleDateString()
                    ] }, r.id.toString()))
                  }
                )
              ] })
            ]
          }
        ),
        records[leftIdx] && records[rightIdx] && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl border border-border bg-card overflow-hidden",
            "data-ocid": "compare.delta_summary",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 bg-muted/30 border-b border-border flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Score Delta Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground", children: "A → B" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-4", children: INDICATORS.map(({ key, label }) => {
                const scoreA = Number(records[leftIdx].result[key].score);
                const scoreB = Number(
                  records[rightIdx].result[key].score
                );
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col gap-1",
                    "data-ocid": `compare.delta.${key}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground", children: label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-foreground font-medium", children: scoreA }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ArrowLeftRight,
                          {
                            className: "h-3 w-3 text-muted-foreground",
                            "aria-hidden": "true"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-foreground font-medium", children: scoreB }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreDeltaBadge, { scoreA, scoreB })
                      ] })
                    ]
                  },
                  key
                );
              }) }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-5", children: [
          records[leftIdx] && /* @__PURE__ */ jsxRuntimeExports.jsx(
            ComparePanel,
            {
              record: records[leftIdx],
              label: "Screening A",
              opponent: records[rightIdx],
              position: "left",
              dataOcid: "compare.left_panel"
            }
          ),
          records[rightIdx] && /* @__PURE__ */ jsxRuntimeExports.jsx(
            ComparePanel,
            {
              record: records[rightIdx],
              label: "Screening B",
              opponent: records[leftIdx],
              position: "right",
              dataOcid: "compare.right_panel"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-end gap-3 pt-2",
            "data-ocid": "compare.export_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground mr-auto", children: "Export this comparison" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ComparisonExportButtons,
                {
                  recordA: records[leftIdx],
                  recordB: records[rightIdx]
                }
              )
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  ComparePage as default
};
