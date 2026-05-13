import {
  BatchExportButtons,
  RecordExportButtons,
} from "@/components/export/ExportButtons";
import { ScreeningHistoryList } from "@/components/history/ScreeningHistoryList";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useScreeningHistory } from "@/hooks/useQueries";
import { useRouter } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, GitCompare } from "lucide-react";
import { useState } from "react";

const PAGE_SIZE = 20n;

export default function HistoryPage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const [offset, setOffset] = useState(0n);
  const { data, isLoading, error } = useScreeningHistory(offset, PAGE_SIZE);

  if (!isLoggedIn) {
    return (
      <Layout>
        <DisclaimerBanner />
        <div
          className="flex-1 flex items-center justify-center flex-col gap-5 p-8"
          data-ocid="history.guest_state"
        >
          <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
            <AlertCircle
              className="h-7 w-7 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <div className="text-center">
            <p className="font-display font-semibold text-foreground text-lg mb-2">
              Sign in to view your history
            </p>
            <p className="font-body text-muted-foreground text-sm max-w-sm">
              Your screening history is saved to your account. Sign in with
              Internet Identity to access and manage previous screenings.
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => router.navigate({ to: "/" })}
              data-ocid="history.go_home_button"
            >
              Go to Home
            </Button>
            <Button
              variant="outline"
              onClick={() => router.navigate({ to: "/screen" })}
              className="gap-2"
              data-ocid="history.start_screening_button"
            >
              Start Screening
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <DisclaimerBanner />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Screening History
            </h1>
            <p className="mt-1 font-body text-muted-foreground text-sm">
              {data
                ? `${data.total.toString()} total screening${
                    data.total === 1n ? "" : "s"
                  }`
                : "Loading…"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {data && data.records.length >= 2 && (
              <Button
                variant="outline"
                className="gap-2 font-body"
                onClick={() => router.navigate({ to: "/compare" })}
                data-ocid="history.compare_button"
              >
                <GitCompare className="h-4 w-4" />
                Compare
              </Button>
            )}

            <BatchExportButtons records={data?.records ?? []} />
            <Button
              className="gap-2 font-body"
              onClick={() => router.navigate({ to: "/screen" })}
              data-ocid="history.new_screening_button"
            >
              New Screening
            </Button>
          </div>
        </div>

        {/* List */}
        <ScreeningHistoryList
          records={data?.records ?? []}
          isLoading={isLoading}
          error={error}
          onExportAction={(record, idx) => (
            <RecordExportButtons
              record={record}
              label={`Screening ${idx}`}
              ocidPrefix={`history.${idx}`}
            />
          )}
        />

        {/* Pagination placeholder */}
        {data && data.nextOffset !== undefined && data.nextOffset !== null && (
          <div
            className="mt-6 flex justify-center"
            data-ocid="history.load_more_button"
          >
            <Button
              variant="outline"
              className="font-body"
              onClick={() => {
                if (data.nextOffset !== undefined && data.nextOffset !== null) {
                  setOffset(data.nextOffset as bigint);
                }
              }}
            >
              Load more
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
