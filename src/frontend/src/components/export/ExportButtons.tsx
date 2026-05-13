import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useExport } from "@/hooks/use-export";
import type {
  ScreeningRecordPublic,
  ScreeningSession,
} from "@/types/screening";
import { Download, FileJson, FileText } from "lucide-react";

// ── Session export (ResultsPage) ────────────────────────────────────────────
interface SessionExportButtonsProps {
  session: ScreeningSession;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

export function SessionExportButtons({
  session,
  variant = "outline",
  size = "sm",
}: SessionExportButtonsProps) {
  const { exportSessionJson, exportSessionPdf } = useExport();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className="gap-1.5 font-body"
          data-ocid="export.open_modal_button"
        >
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-48"
        data-ocid="export.dropdown_menu"
      >
        <DropdownMenuLabel className="font-body text-xs text-muted-foreground">
          Export Screening
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="gap-2 font-body cursor-pointer"
          onClick={() => exportSessionPdf(session)}
          data-ocid="export.pdf_button"
        >
          <FileText className="h-4 w-4 text-primary" />
          Export as PDF
        </DropdownMenuItem>
        <DropdownMenuItem
          className="gap-2 font-body cursor-pointer"
          onClick={() => exportSessionJson(session)}
          data-ocid="export.json_button"
        >
          <FileJson className="h-4 w-4 text-primary" />
          Export as JSON
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ── Record export (HistoryPage) ──────────────────────────────────────────────
interface RecordExportButtonsProps {
  record: ScreeningRecordPublic;
  label?: string;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  ocidPrefix?: string;
}

export function RecordExportButtons({
  record,
  label,
  variant = "ghost",
  size = "icon",
  ocidPrefix = "history",
}: RecordExportButtonsProps) {
  const { exportRecordJson, exportRecordPdf } = useExport();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className="h-9 w-9 text-muted-foreground"
          aria-label="Export screening"
          data-ocid={`${ocidPrefix}.open_modal_button`}
        >
          <Download className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-48"
        data-ocid={`${ocidPrefix}.dropdown_menu`}
      >
        <DropdownMenuLabel className="font-body text-xs text-muted-foreground">
          Export
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="gap-2 font-body cursor-pointer"
          onClick={() => exportRecordPdf(record, label)}
          data-ocid={`${ocidPrefix}.pdf_button`}
        >
          <FileText className="h-4 w-4 text-primary" />
          Export as PDF
        </DropdownMenuItem>
        <DropdownMenuItem
          className="gap-2 font-body cursor-pointer"
          onClick={() => exportRecordJson(record, label)}
          data-ocid={`${ocidPrefix}.json_button`}
        >
          <FileJson className="h-4 w-4 text-primary" />
          Export as JSON
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ── Comparison export (ComparePage) ─────────────────────────────────────────
interface ComparisonExportButtonsProps {
  recordA: ScreeningRecordPublic;
  recordB: ScreeningRecordPublic;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

export function ComparisonExportButtons({
  recordA,
  recordB,
  variant = "outline",
  size = "sm",
}: ComparisonExportButtonsProps) {
  const { exportComparisonJson, exportComparisonPdf } = useExport();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className="gap-1.5 font-body"
          data-ocid="compare.export_open_modal_button"
        >
          <Download className="h-3.5 w-3.5" />
          Export Comparison
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-52"
        data-ocid="compare.export_dropdown_menu"
      >
        <DropdownMenuLabel className="font-body text-xs text-muted-foreground">
          Export Comparison
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="gap-2 font-body cursor-pointer"
          onClick={() => exportComparisonPdf(recordA, recordB)}
          data-ocid="compare.export_pdf_button"
        >
          <FileText className="h-4 w-4 text-primary" />
          Export as PDF
        </DropdownMenuItem>
        <DropdownMenuItem
          className="gap-2 font-body cursor-pointer"
          onClick={() => exportComparisonJson(recordA, recordB)}
          data-ocid="compare.export_json_button"
        >
          <FileJson className="h-4 w-4 text-primary" />
          Export as JSON
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ── Batch export (HistoryPage) ───────────────────────────────────────────────
interface BatchExportButtonsProps {
  records: ScreeningRecordPublic[];
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

export function BatchExportButtons({
  records,
  variant = "outline",
  size = "sm",
}: BatchExportButtonsProps) {
  const { exportBatchJson, exportBatchPdf } = useExport();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className="gap-1.5 font-body"
          data-ocid="history.export_open_modal_button"
          disabled={records.length === 0}
        >
          <Download className="h-3.5 w-3.5" />
          Export All
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-48"
        data-ocid="history.export_dropdown_menu"
      >
        <DropdownMenuLabel className="font-body text-xs text-muted-foreground">
          Export All Screenings
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="gap-2 font-body cursor-pointer"
          onClick={() => exportBatchPdf(records)}
          data-ocid="history.export_pdf_button"
        >
          <FileText className="h-4 w-4 text-primary" />
          Export as PDF
        </DropdownMenuItem>
        <DropdownMenuItem
          className="gap-2 font-body cursor-pointer"
          onClick={() => exportBatchJson(records)}
          data-ocid="history.export_json_button"
        >
          <FileJson className="h-4 w-4 text-primary" />
          Export as JSON
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
