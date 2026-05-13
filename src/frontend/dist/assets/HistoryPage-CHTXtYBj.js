import { r as reactExports, s as scoreToRisk, j as jsxRuntimeExports, u as useRouter, S as Skeleton } from "./index-gqXdlvDS.js";
import { C as Calendar, B as BatchExportButtons, R as RecordExportButtons } from "./ExportButtons-BktoMYtl.js";
import { c as createLucideIcon, B as Badge, a as Button, u as useAuth, L as Layout, D as DisclaimerBanner } from "./Layout-DOSS2m-Y.js";
import { R as RiskBadge, S as ScoreBar } from "./ScoreBar-BJInDe_r.js";
import { S as Separator } from "./separator-COv2a6sT.js";
import { e as useDeleteScreening, f as useScreeningHistory } from "./useQueries-D2uyAwr8.js";
import { B as Brain } from "./brain-Gx5swGAz.js";
import { T as Trash2 } from "./trash-2-B8LLT7Bd.js";
import { C as ChevronUp, a as ChevronDown } from "./chevron-up-B8y0qzgC.js";
import { d as CircleAlert } from "./index-BBEKWfd6.js";
import { C as ClipboardList } from "./clipboard-list-B09AieeO.js";
import { A as ArrowRight } from "./arrow-right-Cx1iT_GY.js";
import "./index-R3DcVl1_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M13 6h3a2 2 0 0 1 2 2v7", key: "1yeb86" }],
  ["path", { d: "M11 18H8a2 2 0 0 1-2-2V9", key: "19pyzm" }]
];
const GitCompare = createLucideIcon("git-compare", __iconNode);
function ScreeningHistoryRow({
  record,
  index,
  onExportAction
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const deleteScreening = useDeleteScreening();
  const scores = [
    { label: "Jaundice", score: Number(record.result.jaundice.score) },
    { label: "Anemia", score: Number(record.result.anemia.score) },
    { label: "Corneal Arcus", score: Number(record.result.cornealArcus.score) }
  ];
  const overallScore = Math.round(scores.reduce((s, x) => s + x.score, 0) / 3);
  const risk = scoreToRisk(BigInt(overallScore));
  const createdAt = new Date(Number(record.createdAt / 1000000n));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card overflow-hidden",
      "data-ocid": `history.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-lg border border-border bg-muted/40 overflow-hidden shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: record.imageBlob.getDirectURL(),
              alt: `Screening ${index}`,
              className: "w-full h-full object-cover",
              onError: (e) => {
                e.target.style.display = "none";
              }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-1", children: [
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
                /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-3 w-3", "aria-hidden": "true" }),
                " AI Summary"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Calendar,
                {
                  className: "h-3.5 w-3.5 text-muted-foreground",
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-muted-foreground", children: [
                createdAt.toLocaleDateString(),
                " ",
                createdAt.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit"
                })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2.5 mt-1.5 text-xs font-mono text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "J:",
                record.result.jaundice.score.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "A:",
                record.result.anemia.score.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "CA:",
                record.result.cornealArcus.score.toString()
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
            onExportAction ? onExportAction(record, index) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-8 w-8 text-muted-foreground hover:text-destructive",
                onClick: () => deleteScreening.mutate(record.id),
                disabled: deleteScreening.isPending,
                "aria-label": "Delete screening",
                "data-ocid": `history.delete_button.${index}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-8 w-8 text-muted-foreground",
                onClick: () => setExpanded((v) => !v),
                "aria-label": expanded ? "Collapse details" : "Expand details",
                "aria-expanded": expanded,
                "data-ocid": `history.expand_button.${index}`,
                children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
              }
            )
          ] })
        ] }),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-muted/20 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3", children: scores.map(({ label, score }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              ScoreBar,
              {
                score,
                maxScore: 100,
                label
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 border-t border-border pt-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-display font-semibold text-foreground uppercase tracking-wide", children: "Analysis Reasoning" }),
              [
                {
                  label: "Jaundice",
                  indicator: record.result.jaundice
                },
                { label: "Anemia", indicator: record.result.anemia },
                {
                  label: "Corneal Arcus",
                  indicator: record.result.cornealArcus
                }
              ].map(({ label, indicator }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-medium text-muted-foreground", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-foreground leading-relaxed", children: indicator.thresholdComparison }),
                indicator.measurements.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: indicator.measurements.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-xs font-mono bg-muted px-1.5 py-0.5 rounded text-muted-foreground",
                    children: m
                  },
                  m
                )) })
              ] }, label))
            ] }),
            record.llmSummary && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-lg p-3 border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Brain,
                  {
                    className: "h-3.5 w-3.5 text-primary",
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold text-foreground", children: "AI Summary" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground leading-relaxed", children: record.llmSummary })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function ListSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-14 h-14 rounded-lg shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-44" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" })
    ] })
  ] }) }, i)) });
}
function ScreeningHistoryList({
  records,
  isLoading,
  error,
  onExportAction
}) {
  const router = useRouter();
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ListSkeleton, {});
  if (error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2.5 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive font-body text-sm",
        "data-ocid": "history.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 shrink-0", "aria-hidden": "true" }),
          "Failed to load screening history. Please try again."
        ]
      }
    );
  }
  if (records.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 px-6 rounded-xl border border-dashed border-border bg-muted/20 text-center gap-4",
        "data-ocid": "history.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ClipboardList,
            {
              className: "h-6 w-6 text-muted-foreground",
              "aria-hidden": "true"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-1", children: "No screenings yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm max-w-xs", children: "Complete your first eye screening to see your history here." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => router.navigate({ to: "/screen" }),
              "data-ocid": "history.start_first_button",
              children: "Start First Screening"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "history.list", children: records.map((record, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    ScreeningHistoryRow,
    {
      record,
      index: i + 1,
      onExportAction
    },
    record.id.toString()
  )) });
}
const PAGE_SIZE = 20n;
function HistoryPage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const [offset, setOffset] = reactExports.useState(0n);
  const { data, isLoading, error } = useScreeningHistory(offset, PAGE_SIZE);
  if (!isLoggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DisclaimerBanner, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex-1 flex items-center justify-center flex-col gap-5 p-8",
          "data-ocid": "history.guest_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              CircleAlert,
              {
                className: "h-7 w-7 text-muted-foreground",
                "aria-hidden": "true"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-lg mb-2", children: "Sign in to view your history" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm max-w-sm", children: "Your screening history is saved to your account. Sign in with Internet Identity to access and manage previous screenings." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => router.navigate({ to: "/" }),
                  "data-ocid": "history.go_home_button",
                  children: "Go to Home"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  onClick: () => router.navigate({ to: "/screen" }),
                  className: "gap-2",
                  "data-ocid": "history.start_screening_button",
                  children: [
                    "Start Screening",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                  ]
                }
              )
            ] })
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DisclaimerBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-10 w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8 flex-wrap gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Screening History" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-body text-muted-foreground text-sm", children: data ? `${data.total.toString()} total screening${data.total === 1n ? "" : "s"}` : "Loading…" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          data && data.records.length >= 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "gap-2 font-body",
              onClick: () => router.navigate({ to: "/compare" }),
              "data-ocid": "history.compare_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GitCompare, { className: "h-4 w-4" }),
                "Compare"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(BatchExportButtons, { records: (data == null ? void 0 : data.records) ?? [] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "gap-2 font-body",
              onClick: () => router.navigate({ to: "/screen" }),
              "data-ocid": "history.new_screening_button",
              children: "New Screening"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ScreeningHistoryList,
        {
          records: (data == null ? void 0 : data.records) ?? [],
          isLoading,
          error,
          onExportAction: (record, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            RecordExportButtons,
            {
              record,
              label: `Screening ${idx}`,
              ocidPrefix: `history.${idx}`
            }
          )
        }
      ),
      data && data.nextOffset !== void 0 && data.nextOffset !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "mt-6 flex justify-center",
          "data-ocid": "history.load_more_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              className: "font-body",
              onClick: () => {
                if (data.nextOffset !== void 0 && data.nextOffset !== null) {
                  setOffset(data.nextOffset);
                }
              },
              children: "Load more"
            }
          )
        }
      )
    ] })
  ] });
}
export {
  HistoryPage as default
};
