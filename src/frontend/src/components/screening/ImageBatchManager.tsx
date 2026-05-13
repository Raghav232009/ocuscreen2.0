import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, Trash2, X } from "lucide-react";

export interface BatchImage {
  id: string;
  url: string;
  name: string;
  status: "pending" | "analyzing" | "done" | "error";
  error?: string;
}

interface ImageBatchManagerProps {
  images: BatchImage[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

const statusConfig = {
  pending: {
    label: "Pending",
    className: "bg-muted text-muted-foreground border-border",
  },
  analyzing: {
    label: "Analyzing…",
    className: "bg-primary/10 text-primary border-primary/30",
  },
  done: {
    label: "Done",
    className: "bg-accent/20 text-accent-foreground border-accent/30",
  },
  error: {
    label: "Error",
    className: "bg-destructive/10 text-destructive border-destructive/30",
  },
} as const;

export function ImageBatchManager({
  images,
  onRemove,
  onClearAll,
}: ImageBatchManagerProps) {
  if (images.length === 0) return null;

  return (
    <div className="space-y-3" data-ocid="screen.batch_list">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-semibold text-foreground">
          {images.length} image{images.length !== 1 ? "s" : ""} in session
        </span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="h-7 px-2 text-xs text-muted-foreground hover:text-destructive font-body gap-1"
          data-ocid="screen.clear_all_button"
        >
          <Trash2 className="h-3 w-3" aria-hidden="true" />
          Clear all
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {images.map((img, index) => {
          const sc = statusConfig[img.status];
          return (
            <div
              key={img.id}
              className="relative rounded-lg overflow-hidden border border-border bg-card group"
              data-ocid={`screen.batch_item.${index + 1}`}
            >
              <img
                src={img.url}
                alt={`Eye ${index + 1}: ${img.name}`}
                className="w-full h-28 object-cover"
              />

              {/* Overlay status */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />

              {/* Status badge */}
              <div className="absolute top-2 left-2">
                <span
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-body font-medium border ${
                    sc.className
                  }`}
                >
                  {img.status === "analyzing" && (
                    <Loader2
                      className="h-2.5 w-2.5 animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  {img.status === "done" && (
                    <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                  )}
                  {sc.label}
                </span>
              </div>

              {/* Remove button */}
              {img.status !== "analyzing" && (
                <button
                  type="button"
                  aria-label={`Remove ${img.name}`}
                  onClick={() => onRemove(img.id)}
                  className="absolute top-2 right-2 w-6 h-6 rounded-full bg-card/90 border border-border flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-smooth opacity-0 group-hover:opacity-100 focus:opacity-100"
                  data-ocid={`screen.remove_image_button.${index + 1}`}
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}

              {/* Name */}
              <div className="absolute bottom-0 left-0 right-0 px-2 py-1.5">
                <p className="text-[10px] font-body text-card truncate">
                  {img.name}
                </p>
              </div>

              {/* Error tooltip */}
              {img.status === "error" && img.error && (
                <div className="absolute inset-x-0 bottom-0 bg-destructive/90 px-2 py-1">
                  <p className="text-[9px] font-body text-destructive-foreground line-clamp-2">
                    {img.error}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
