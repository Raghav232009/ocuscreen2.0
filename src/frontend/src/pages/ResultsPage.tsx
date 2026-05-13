import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { Layout } from "@/components/layout/Layout";
import { ResultCard } from "@/components/results/ResultCard";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useExport } from "@/hooks/use-export";
import { useScreeningStore } from "@/hooks/use-screening-store";
import { useMySettings } from "@/hooks/useQueries";
import type { ScreeningSession } from "@/types/screening";
import { useRouter } from "@tanstack/react-router";
import { ArrowLeftRight, Download, Eye, RefreshCw } from "lucide-react";

export default function ResultsPage() {
  const { state, setSummary, addGuestSession } = useScreeningStore();
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const { data: settings } = useMySettings();
  const { exportSessionJson, exportSessionPdf } = useExport();

  const autoGenerateSummary = settings?.autoGenerateSummary ?? false;

  // Collect all sessions with results
  const sessions: ScreeningSession[] = [];
  if (state.currentSession?.result) sessions.push(state.currentSession);
  // Include guest sessions that have results
  for (const s of state.guestSessions) {
    if (s.result && s.sessionId !== state.currentSession?.sessionId) {
      sessions.push(s);
    }
  }

  if (sessions.length === 0) {
    return (
      <Layout>
        <div
          className="flex-1 flex items-center justify-center flex-col gap-5 p-8"
          data-ocid="results.empty_state"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
            <Eye className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
          </div>
          <div className="text-center space-y-1">
            <p className="font-display font-semibold text-foreground">
              No results yet
            </p>
            <p className="font-body text-sm text-muted-foreground max-w-xs">
              Run an eye screening to see your analysis results here.
            </p>
          </div>
          <Button
            type="button"
            onClick={() => router.navigate({ to: "/screen" })}
            data-ocid="results.start_screening_button"
          >
            Start Screening
          </Button>
        </div>
      </Layout>
    );
  }

  const handleSummaryUpdate = (summary: string) => {
    setSummary(summary);
    if (!isLoggedIn && state.currentSession) {
      addGuestSession({ ...state.currentSession, llmSummary: summary });
    }
  };

  return (
    <Layout>
      <DisclaimerBanner />
      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 py-8 w-full space-y-6"
        data-ocid="results.page"
      >
        {/* Page header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Screening Results
            </h1>
            <p className="mt-1 font-body text-sm text-muted-foreground">
              {sessions.length} image{sessions.length !== 1 ? "s" : ""} analyzed
              in this session
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {sessions.length >= 2 && isLoggedIn && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => router.navigate({ to: "/compare" })}
                className="gap-1.5 font-body"
                data-ocid="results.compare_button"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                Compare
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                for (const s of sessions) exportSessionJson(s);
              }}
              className="gap-1.5 font-body"
              data-ocid="results.export_json_button"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => exportSessionPdf(sessions[0])}
              className="gap-1.5 font-body"
              data-ocid="results.export_pdf_button"
            >
              <Download className="h-3.5 w-3.5" />
              Export PDF
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => router.navigate({ to: "/screen" })}
              className="gap-1.5 font-body"
              data-ocid="results.new_screening_button"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              New Screening
            </Button>
          </div>
        </div>

        {/* Result cards — one per session */}
        <div className="space-y-6" data-ocid="results.cards_list">
          {sessions.map((session, idx) => (
            <ResultCard
              key={session.sessionId}
              session={session}
              sessionIndex={idx}
              autoGenerateSummary={autoGenerateSummary}
              onSummaryUpdate={handleSummaryUpdate}
              onExportJson={() => exportSessionJson(session)}
              onExportPdf={() => exportSessionPdf(session)}
            />
          ))}
        </div>

        {/* Non-diagnostic reminder at bottom */}
        <p className="text-xs font-body text-muted-foreground text-center pb-2">
          OcuScreen+ is a research prototype.{" "}
          <strong className="font-semibold">Not a medical diagnosis.</strong>{" "}
          Consult a qualified healthcare professional for any health concerns.
        </p>
      </div>
    </Layout>
  );
}
