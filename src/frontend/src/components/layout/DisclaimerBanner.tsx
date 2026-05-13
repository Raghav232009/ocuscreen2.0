import { AlertTriangle } from "lucide-react";

export function DisclaimerBanner() {
  return (
    <div
      className="w-full bg-muted border-b border-border px-4 py-2"
      role="banner"
      aria-label="Medical disclaimer"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-2 text-muted-foreground">
        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <p className="text-xs font-body">
          <strong className="font-semibold text-foreground">
            Research Use Only:
          </strong>{" "}
          OcuScreen+ is a prototype research tool and is{" "}
          <strong>not a medical diagnosis</strong>. Results are indicative only.
          Always consult a qualified medical professional for health concerns.
        </p>
      </div>
    </div>
  );
}
