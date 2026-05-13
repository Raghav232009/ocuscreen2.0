import { Badge } from "@/components/ui/badge";
import { readFileAsDataURL, validateImageFile } from "@/utils/imageProcessing";
import { ImagePlus, Upload } from "lucide-react";
import { useRef } from "react";

interface FileUploadZoneProps {
  onFilesAdded: (dataUrls: { url: string; name: string }[]) => void;
  onError: (msg: string) => void;
  disabled?: boolean;
}

export function FileUploadZone({
  onFilesAdded,
  onError,
  disabled = false,
}: FileUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const processFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const results: { url: string; name: string }[] = [];
    const errors: string[] = [];

    for (const file of Array.from(files)) {
      const err = validateImageFile(file);
      if (err) {
        errors.push(`${file.name}: ${err}`);
        continue;
      }
      try {
        const url = await readFileAsDataURL(file);
        results.push({ url, name: file.name });
      } catch {
        errors.push(`${file.name}: Failed to read`);
      }
    }

    if (errors.length > 0) onError(errors.join("\n"));
    if (results.length > 0) onFilesAdded(results);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) processFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
  };

  return (
    <>
      <input
        ref={inputRef}
        id="file-upload-input"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        disabled={disabled}
        onChange={(e) => processFiles(e.target.files)}
        data-ocid="screen.file_input"
      />
      <label
        htmlFor="file-upload-input"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`w-full border-2 border-dashed rounded-xl p-10 flex flex-col items-center gap-3 transition-smooth
          ${
            disabled
              ? "border-border/40 bg-muted/10 cursor-not-allowed opacity-60"
              : "border-border hover:border-primary/50 hover:bg-muted/30 cursor-pointer"
          }`}
        data-ocid="screen.dropzone"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="p-3 rounded-full bg-primary/10 border border-primary/20">
            <ImagePlus className="h-7 w-7 text-primary" aria-hidden="true" />
          </div>
          <p className="font-display text-base font-semibold text-foreground">
            Drop eye photos here
          </p>
          <p className="font-body text-sm text-muted-foreground text-center max-w-xs">
            Or click to browse. You can select multiple files at once.
          </p>
          <div className="flex gap-2 mt-1">
            <Badge variant="outline" className="text-xs font-body">
              JPEG
            </Badge>
            <Badge variant="outline" className="text-xs font-body">
              PNG
            </Badge>
            <Badge variant="outline" className="text-xs font-body">
              WebP
            </Badge>
            <Badge variant="outline" className="text-xs font-body">
              max 10 MB
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground font-body">
          <Upload className="h-3 w-3" aria-hidden="true" />
          <span>Batch upload supported</span>
        </div>
      </label>
    </>
  );
}
