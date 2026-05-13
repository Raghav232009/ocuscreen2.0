import type { ScreeningRecordPublic } from "@/backend";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "@tanstack/react-router";
import { AlertCircle, ClipboardList } from "lucide-react";
import type React from "react";
import { ScreeningHistoryRow } from "./ScreeningHistoryRow";

interface ScreeningHistoryListProps {
  records: ScreeningRecordPublic[];
  isLoading: boolean;
  error: Error | null;
  onExportAction?: (
    record: ScreeningRecordPublic,
    index: number,
  ) => React.ReactNode;
}

function ListSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-3">
            <Skeleton className="w-14 h-14 rounded-lg shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-44" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ScreeningHistoryList({
  records,
  isLoading,
  error,
  onExportAction,
}: ScreeningHistoryListProps) {
  const router = useRouter();

  if (isLoading) return <ListSkeleton />;

  if (error) {
    return (
      <div
        className="flex items-center gap-2.5 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive font-body text-sm"
        data-ocid="history.error_state"
      >
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        Failed to load screening history. Please try again.
      </div>
    );
  }

  if (records.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 px-6 rounded-xl border border-dashed border-border bg-muted/20 text-center gap-4"
        data-ocid="history.empty_state"
      >
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
          <ClipboardList
            className="h-6 w-6 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
        <div>
          <p className="font-display font-semibold text-foreground mb-1">
            No screenings yet
          </p>
          <p className="font-body text-muted-foreground text-sm max-w-xs">
            Complete your first eye screening to see your history here.
          </p>
        </div>
        <Button
          onClick={() => router.navigate({ to: "/screen" })}
          data-ocid="history.start_first_button"
        >
          Start First Screening
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3" data-ocid="history.list">
      {records.map((record, i) => (
        <ScreeningHistoryRow
          key={record.id.toString()}
          record={record}
          index={i + 1}
          onExportAction={onExportAction}
        />
      ))}
    </div>
  );
}
