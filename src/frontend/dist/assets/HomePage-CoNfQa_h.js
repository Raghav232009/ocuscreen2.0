import { u as useRouter, j as jsxRuntimeExports } from "./index-gqXdlvDS.js";
import { c as createLucideIcon, u as useAuth, L as Layout, B as Badge, a as Button } from "./Layout-DOSS2m-Y.js";
import { C as Card, a as CardContent } from "./card-Cpk02BpJ.js";
import { F as FlaskConical, Z as Zap } from "./zap-DHr_jae5.js";
import { C as Camera, U as Upload } from "./upload-I0YizQul.js";
import { A as ArrowRight } from "./arrow-right-Cx1iT_GY.js";
import { B as Brain } from "./brain-Gx5swGAz.js";
import { S as ShieldCheck } from "./shield-check-DeRyamPh.js";
import { C as ClipboardList } from "./clipboard-list-B09AieeO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode);
const features = [
  {
    icon: Brain,
    title: "Explainable Analysis",
    description: "Every result includes the reasoning behind it — region measurements, threshold comparisons, and confidence levels.",
    color: "text-primary",
    bg: "bg-primary/10"
  },
  {
    icon: Camera,
    title: "Dual Input Methods",
    description: "Capture eye images directly with your camera or upload batch images. Both methods offer equal analytical precision.",
    color: "text-accent",
    bg: "bg-accent/10"
  },
  {
    icon: ChartNoAxesColumn,
    title: "Health Indicators",
    description: "Analyzes jaundice (scleral yellowing), anemia (conjunctival pallor), and corneal arcus as separate scored indicators.",
    color: "text-chart-2",
    bg: "bg-chart-2/10"
  },
  {
    icon: Zap,
    title: "AI Plain-Language Summary",
    description: "Optional LLM-generated summary translates clinical findings into accessible language for personal reference.",
    color: "text-chart-5",
    bg: "bg-chart-5/10"
  },
  {
    icon: ShieldCheck,
    title: "Calibration Support",
    description: "White-patch calibration corrects for lighting variations, improving measurement consistency across different environments.",
    color: "text-accent",
    bg: "bg-accent/10"
  },
  {
    icon: ClipboardList,
    title: "Export & Compare",
    description: "Export full screening reports as PDF or JSON. Compare two screenings side-by-side to track changes over time.",
    color: "text-chart-4",
    bg: "bg-chart-4/10"
  }
];
const indicators = [
  {
    name: "Jaundice",
    region: "Sclera",
    color: "bg-chart-2",
    description: "Yellowing from bilirubin accumulation"
  },
  {
    name: "Anemia",
    region: "Conjunctiva",
    color: "bg-rose-400",
    description: "Pallor from reduced hemoglobin"
  },
  {
    name: "Corneal Arcus",
    region: "Cornea",
    color: "bg-sky-400",
    description: "Lipid ring around iris margin"
  }
];
function HomePage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative bg-card border-b border-border overflow-hidden",
        "data-ocid": "home.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 opacity-5 dark:opacity-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-primary blur-3xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-accent blur-3xl" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "mb-4 font-body text-xs border-primary/30 text-primary",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-3 w-3 mr-1.5" }),
                    "Research Prototype — Not for Clinical Use"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight", children: [
                "Early Eye Health ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Screening" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                "Research Platform"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-lg font-body text-muted-foreground leading-relaxed", children: "Analyze eye images for early visual indicators of potential medical conditions. Transparent scoring, explainable reasoning, and AI-assisted summaries — designed to promote timely medical consultation." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "lg",
                    onClick: () => router.navigate({ to: "/screen" }),
                    className: "gap-2 font-body",
                    "data-ocid": "home.start_screening_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-4 w-4" }),
                      "Start Screening",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                    ]
                  }
                ),
                !isLoggedIn && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "lg",
                    variant: "outline",
                    onClick: () => router.navigate({ to: "/screen" }),
                    className: "gap-2 font-body",
                    "data-ocid": "home.guest_mode_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-4 w-4" }),
                      "Try as Guest"
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-xl overflow-hidden border border-border shadow-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/hero-eye-scan.dim_1200x600.jpg",
                  alt: "Clinical eye scan analysis showing health indicator markers",
                  className: "w-full h-72 lg:h-80 object-cover"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap", children: indicators.map((ind) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-1.5 bg-card/90 backdrop-blur-sm border border-border rounded-md px-2.5 py-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-2 h-2 rounded-full ${ind.color}`,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-medium text-foreground", children: ind.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground", children: ind.region })
                  ]
                },
                ind.name
              )) })
            ] }) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/30 border-b border-border py-10 lg:py-14",
        "data-ocid": "home.indicators_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-center font-display text-2xl font-semibold text-foreground mb-8", children: "What We Screen For" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: indicators.map((ind) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `mt-0.5 w-3 h-3 rounded-full ${ind.color} shrink-0`,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: ind.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mt-0.5 mb-1", children: ind.region }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground", children: ind.description })
            ] })
          ] }) }) }, ind.name)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background py-14 lg:py-20",
        "data-ocid": "home.features_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground", children: "Platform Capabilities" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-body text-muted-foreground max-w-xl mx-auto", children: "Research-grade tooling built for explainability, auditability, and awareness — not diagnosis." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "border-border bg-card hover:shadow-subtle transition-smooth group",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `inline-flex items-center justify-center w-10 h-10 rounded-lg ${f.bg} mb-4`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      f.icon,
                      {
                        className: `h-5 w-5 ${f.color}`,
                        "aria-hidden": "true"
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: f.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground leading-relaxed", children: f.description })
              ] })
            },
            f.title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/40 border-t border-border py-14",
        "data-ocid": "home.cta_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-3", children: "Ready to begin a screening?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground mb-8", children: isLoggedIn ? "Your previous screenings are saved to your account. Start a new screening anytime." : "No account needed. Screen as a guest and sign in later to save your history." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              onClick: () => router.navigate({ to: "/screen" }),
              className: "gap-2 font-body",
              "data-ocid": "home.cta_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-4 w-4" }),
                "Begin Screening"
              ]
            }
          )
        ] })
      }
    )
  ] });
}
export {
  HomePage as default
};
