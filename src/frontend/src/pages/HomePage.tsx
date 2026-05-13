import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart2,
  Brain,
  Camera,
  ClipboardList,
  FlaskConical,
  ShieldCheck,
  Upload,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Explainable Analysis",
    description:
      "Every result includes the reasoning behind it — region measurements, threshold comparisons, and confidence levels.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Camera,
    title: "Dual Input Methods",
    description:
      "Capture eye images directly with your camera or upload batch images. Both methods offer equal analytical precision.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: BarChart2,
    title: "Health Indicators",
    description:
      "Analyzes jaundice (scleral yellowing), anemia (conjunctival pallor), and corneal arcus as separate scored indicators.",
    color: "text-chart-2",
    bg: "bg-chart-2/10",
  },
  {
    icon: Zap,
    title: "AI Plain-Language Summary",
    description:
      "Optional LLM-generated summary translates clinical findings into accessible language for personal reference.",
    color: "text-chart-5",
    bg: "bg-chart-5/10",
  },
  {
    icon: ShieldCheck,
    title: "Calibration Support",
    description:
      "White-patch calibration corrects for lighting variations, improving measurement consistency across different environments.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: ClipboardList,
    title: "Export & Compare",
    description:
      "Export full screening reports as PDF or JSON. Compare two screenings side-by-side to track changes over time.",
    color: "text-chart-4",
    bg: "bg-chart-4/10",
  },
];

const indicators = [
  {
    name: "Jaundice",
    region: "Sclera",
    color: "bg-chart-2",
    description: "Yellowing from bilirubin accumulation",
  },
  {
    name: "Anemia",
    region: "Conjunctiva",
    color: "bg-rose-400",
    description: "Pallor from reduced hemoglobin",
  },
  {
    name: "Corneal Arcus",
    region: "Cornea",
    color: "bg-sky-400",
    description: "Lipid ring around iris margin",
  },
];

export default function HomePage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative bg-card border-b border-border overflow-hidden"
        data-ocid="home.hero_section"
      >
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-accent blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge
                variant="outline"
                className="mb-4 font-body text-xs border-primary/30 text-primary"
              >
                <FlaskConical className="h-3 w-3 mr-1.5" />
                Research Prototype — Not for Clinical Use
              </Badge>
              <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
                Early Eye Health <span className="text-primary">Screening</span>
                <br />
                Research Platform
              </h1>
              <p className="mt-4 text-lg font-body text-muted-foreground leading-relaxed">
                Analyze eye images for early visual indicators of potential
                medical conditions. Transparent scoring, explainable reasoning,
                and AI-assisted summaries — designed to promote timely medical
                consultation.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={() => router.navigate({ to: "/screen" })}
                  className="gap-2 font-body"
                  data-ocid="home.start_screening_button"
                >
                  <Camera className="h-4 w-4" />
                  Start Screening
                  <ArrowRight className="h-4 w-4" />
                </Button>
                {!isLoggedIn && (
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => router.navigate({ to: "/screen" })}
                    className="gap-2 font-body"
                    data-ocid="home.guest_mode_button"
                  >
                    <Upload className="h-4 w-4" />
                    Try as Guest
                  </Button>
                )}
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-xl overflow-hidden border border-border shadow-elevated">
                <img
                  src="/assets/generated/hero-eye-scan.dim_1200x600.jpg"
                  alt="Clinical eye scan analysis showing health indicator markers"
                  className="w-full h-72 lg:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
                  {indicators.map((ind) => (
                    <div
                      key={ind.name}
                      className="flex items-center gap-1.5 bg-card/90 backdrop-blur-sm border border-border rounded-md px-2.5 py-1.5"
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${ind.color}`}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-body font-medium text-foreground">
                        {ind.name}
                      </span>
                      <span className="text-xs font-body text-muted-foreground">
                        {ind.region}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Indicators */}
      <section
        className="bg-muted/30 border-b border-border py-10 lg:py-14"
        data-ocid="home.indicators_section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-semibold text-foreground mb-8">
            What We Screen For
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {indicators.map((ind) => (
              <Card key={ind.name} className="border-border bg-card">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 w-3 h-3 rounded-full ${ind.color} shrink-0`}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display font-semibold text-foreground">
                        {ind.name}
                      </h3>
                      <p className="text-xs font-mono text-muted-foreground mt-0.5 mb-1">
                        {ind.region}
                      </p>
                      <p className="text-sm font-body text-muted-foreground">
                        {ind.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className="bg-background py-14 lg:py-20"
        data-ocid="home.features_section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground">
              Platform Capabilities
            </h2>
            <p className="mt-3 font-body text-muted-foreground max-w-xl mx-auto">
              Research-grade tooling built for explainability, auditability, and
              awareness — not diagnosis.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card
                key={f.title}
                className="border-border bg-card hover:shadow-subtle transition-smooth group"
              >
                <CardContent className="pt-6">
                  <div
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${f.bg} mb-4`}
                  >
                    <f.icon
                      className={`h-5 w-5 ${f.color}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm font-body text-muted-foreground leading-relaxed">
                    {f.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="bg-muted/40 border-t border-border py-14"
        data-ocid="home.cta_section"
      >
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-3">
            Ready to begin a screening?
          </h2>
          <p className="font-body text-muted-foreground mb-8">
            {isLoggedIn
              ? "Your previous screenings are saved to your account. Start a new screening anytime."
              : "No account needed. Screen as a guest and sign in later to save your history."}
          </p>
          <Button
            size="lg"
            onClick={() => router.navigate({ to: "/screen" })}
            className="gap-2 font-body"
            data-ocid="home.cta_button"
          >
            <Camera className="h-4 w-4" />
            Begin Screening
          </Button>
        </div>
      </section>
    </Layout>
  );
}
