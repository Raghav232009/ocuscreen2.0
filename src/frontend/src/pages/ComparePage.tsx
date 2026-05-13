import type { ScreeningRecordPublic } from "@/backend";
import { ComparePanel } from "@/components/compare/ComparePanel";
import { ScoreDeltaBadge } from "@/components/compare/ScoreDeltaBadge";
import { ComparisonExportButtons } from "@/components/export/ExportButtons";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { useScreeningStore } from "@/hooks/use-screening-store";
import { useScreeningHistory } from "@/hooks/useQueries";
import { useRouter } from "@tanstack/react-router";
import { AlertCircle, ArrowLeftRight } from "lucide-react";
import { useState } from "react";

const INDICATORS = [
  { key: "jaundice" as const, label: "Jaundice" },
  { key: "anemia" as const, label: "Anemia" },
  { key: "cornealArcus" as const, label: "Corneal Arcus" },
];

function GuestCompare() {
  const { state } = useScreeningStore();
  const sessions = state.guestSessions;

  if (sessions.length < 2 || !sessions[0].result || !sessions[1].result) {
    return (
      <Card
        className="border-dashed border-border"
        data-ocid="compare.empty_state"
      >
        <CardContent className="pt-12 pb-12 text-center">
          <p className="font-display font-semibold text-foreground mb-2">
            Not enough screenings
          </p>
          <p className="font-body text-muted-foreground text-sm mb-6">
            Complete at least 2 screenings in this session to compare.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Build synthetic records from guest sessions for delta display
  const a = sessions[1]; // older
  const b = sessions[0]; // newer

  return (
    <div className="space-y-6">
      <div
        className="flex items-center justify-between p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-300 text-xs font-body"
        role="note"
      >
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="ml-2">
          Comparing your 2 most recent session screenings. Sign in to compare
          any screenings from your history.
        </span>
      </div>

      {/* Score delta table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-5 py-3 bg-muted/30 border-b border-border">
          <h3 className="font-display font-semibold text-sm text-foreground">
            Score Delta Summary
          </h3>
        </div>
        <div className="p-4 space-y-3">
          {INDICATORS.map(({ key, label }) => {
            const scoreA = Number(a.result![key].score);
            const scoreB = Number(b.result![key].score);
            return (
              <div
                key={key}
                className="flex items-center justify-between gap-3"
                data-ocid={`compare.delta.${key}`}
              >
                <span className="text-sm font-body text-muted-foreground min-w-0">
                  {label}
                </span>
                <div className="flex items-center gap-3 font-mono text-sm">
                  <span className="text-foreground">{scoreA}</span>
                  <ArrowLeftRight
                    className="h-3.5 w-3.5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="text-foreground">{scoreB}</span>
                  <ScoreDeltaBadge scoreA={scoreA} scoreB={scoreB} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ComparePage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const { data, isLoading } = useScreeningHistory(0n, 20n);
  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(1);

  const records = data?.records ?? [];

  return (
    <Layout>
      <DisclaimerBanner />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 w-full">
        {/* Page header */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Compare Screenings
            </h1>
            <p className="mt-1.5 font-body text-muted-foreground text-sm">
              Side-by-side analysis of two screening sessions
            </p>
          </div>
          {isLoggedIn && records.length >= 2 && (
            <ComparisonExportButtons
              recordA={records[leftIdx]}
              recordB={records[rightIdx]}
              size="sm"
            />
          )}
        </div>

        {/* Guest flow */}
        {!isLoggedIn && <GuestCompare />}

        {/* Logged-in loading */}
        {isLoggedIn && isLoading && (
          <div className="grid md:grid-cols-2 gap-6">
            <Skeleton className="h-96 rounded-xl" />
            <Skeleton className="h-96 rounded-xl" />
          </div>
        )}

        {/* Logged-in: not enough records */}
        {isLoggedIn && !isLoading && records.length < 2 && (
          <Card
            className="border-dashed border-border"
            data-ocid="compare.empty_state"
          >
            <CardContent className="pt-12 pb-12 text-center">
              <p className="font-display font-semibold text-foreground mb-2">
                Not enough screenings
              </p>
              <p className="font-body text-muted-foreground text-sm mb-6">
                You need at least 2 saved screenings to use Compare mode.
              </p>
              <Button
                onClick={() => router.navigate({ to: "/screen" })}
                data-ocid="compare.start_screening_button"
              >
                Start Screening
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Logged-in: full compare UI */}
        {isLoggedIn && !isLoading && records.length >= 2 && (
          <div className="space-y-6">
            {/* Selector */}
            <div
              className="flex items-center gap-4 flex-wrap rounded-xl border border-border bg-card p-4"
              data-ocid="compare.selector"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-body text-muted-foreground">
                  Screening A:
                </span>
                <select
                  value={leftIdx}
                  onChange={(e) => setLeftIdx(Number(e.target.value))}
                  className="text-sm font-body border border-input bg-background rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring"
                  data-ocid="compare.left_select"
                >
                  {records.map((r, i) => (
                    <option key={r.id.toString()} value={i}>
                      #{i + 1} —{" "}
                      {new Date(
                        Number(r.createdAt / 1_000_000n),
                      ).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>
              <ArrowLeftRight
                className="h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <div className="flex items-center gap-2">
                <span className="text-sm font-body text-muted-foreground">
                  Screening B:
                </span>
                <select
                  value={rightIdx}
                  onChange={(e) => setRightIdx(Number(e.target.value))}
                  className="text-sm font-body border border-input bg-background rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring"
                  data-ocid="compare.right_select"
                >
                  {records.map((r, i) => (
                    <option key={r.id.toString()} value={i}>
                      #{i + 1} —{" "}
                      {new Date(
                        Number(r.createdAt / 1_000_000n),
                      ).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Delta summary row */}
            {records[leftIdx] && records[rightIdx] && (
              <div
                className="rounded-xl border border-border bg-card overflow-hidden"
                data-ocid="compare.delta_summary"
              >
                <div className="px-5 py-3 bg-muted/30 border-b border-border flex items-center justify-between">
                  <h3 className="font-display font-semibold text-sm text-foreground">
                    Score Delta Summary
                  </h3>
                  <span className="text-xs font-body text-muted-foreground">
                    A → B
                  </span>
                </div>
                <div className="p-4">
                  <div className="grid sm:grid-cols-3 gap-4">
                    {INDICATORS.map(({ key, label }) => {
                      const scoreA = Number(records[leftIdx].result[key].score);
                      const scoreB = Number(
                        records[rightIdx].result[key].score,
                      );
                      return (
                        <div
                          key={key}
                          className="flex flex-col gap-1"
                          data-ocid={`compare.delta.${key}`}
                        >
                          <span className="text-xs font-body text-muted-foreground">
                            {label}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm text-foreground font-medium">
                              {scoreA}
                            </span>
                            <ArrowLeftRight
                              className="h-3 w-3 text-muted-foreground"
                              aria-hidden="true"
                            />
                            <span className="font-mono text-sm text-foreground font-medium">
                              {scoreB}
                            </span>
                            <ScoreDeltaBadge scoreA={scoreA} scoreB={scoreB} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <Separator />

            {/* Side-by-side panels */}
            <div className="grid md:grid-cols-2 gap-5">
              {records[leftIdx] && (
                <ComparePanel
                  record={records[leftIdx]}
                  label="Screening A"
                  opponent={records[rightIdx]}
                  position="left"
                  dataOcid="compare.left_panel"
                />
              )}
              {records[rightIdx] && (
                <ComparePanel
                  record={records[rightIdx]}
                  label="Screening B"
                  opponent={records[leftIdx]}
                  position="right"
                  dataOcid="compare.right_panel"
                />
              )}
            </div>

            {/* Export CTA at bottom */}
            <div
              className="flex items-center justify-end gap-3 pt-2"
              data-ocid="compare.export_section"
            >
              <span className="text-xs font-body text-muted-foreground mr-auto">
                Export this comparison
              </span>
              <ComparisonExportButtons
                recordA={records[leftIdx]}
                recordB={records[rightIdx]}
              />
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
