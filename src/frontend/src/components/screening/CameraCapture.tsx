import { Button } from "@/components/ui/button";
import { Camera, FlipHorizontal, RefreshCw, Video } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface CameraCaptureProps {
  onCapture: (dataUrl: string, name: string) => void;
  onError: (msg: string) => void;
  disabled?: boolean;
}

export function CameraCapture({
  onCapture,
  onError,
  disabled = false,
}: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [streaming, setStreaming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const streamRef = useRef<MediaStream | null>(null);

  const stopStream = useCallback(() => {
    for (const t of streamRef.current?.getTracks() ?? []) t.stop();
    streamRef.current = null;
    setStreaming(false);
  }, []);

  const startStream = useCallback(
    async (facing: "user" | "environment" = facingMode) => {
      setLoading(true);
      stopStream();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: facing,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setStreaming(true);
      } catch {
        onError(
          "Camera access denied. Please allow camera permissions in your browser settings.",
        );
      } finally {
        setLoading(false);
      }
    },
    [facingMode, stopStream, onError],
  );

  useEffect(() => {
    return () => {
      stopStream();
    };
  }, [stopStream]);

  const handleCapture = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    const name = `capture-${Date.now()}.jpg`;
    onCapture(dataUrl, name);
  };

  const flipCamera = async () => {
    const next = facingMode === "user" ? "environment" : "user";
    setFacingMode(next);
    if (streaming) await startStream(next);
  };

  return (
    <div className="space-y-3" data-ocid="screen.camera_panel">
      {/* Viewfinder */}
      <div className="relative rounded-xl overflow-hidden border border-border bg-muted/40 aspect-video">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${
            streaming ? "opacity-100" : "opacity-0"
          } transition-opacity duration-300`}
          aria-label="Camera viewfinder"
        />

        {/* Idle state */}
        {!streaming && !loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-muted-foreground">
            <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
              <Video className="h-8 w-8 text-primary" aria-hidden="true" />
            </div>
            <p className="font-body text-sm">Camera is off</p>
          </div>
        )}

        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/60">
            <RefreshCw
              className="h-6 w-6 text-primary animate-spin"
              aria-hidden="true"
            />
            <p className="font-body text-sm text-muted-foreground">
              Starting camera…
            </p>
          </div>
        )}

        {/* Eye guide overlay — rule-of-thirds crosshair */}
        {streaming && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-16 rounded-full border-2 border-primary/60 opacity-70" />
            <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-body text-card/80 bg-foreground/40 px-2 py-0.5 rounded">
              Align eye within the guide
            </p>
          </div>
        )}

        {/* Flip button */}
        {streaming && (
          <button
            type="button"
            aria-label="Flip camera"
            onClick={flipCamera}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/80 border border-border flex items-center justify-center hover:bg-card transition-smooth"
            data-ocid="screen.flip_camera_button"
          >
            <FlipHorizontal
              className="h-4 w-4 text-foreground"
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        {!streaming ? (
          <Button
            type="button"
            variant="outline"
            className="flex-1 gap-2 font-body"
            onClick={() => startStream()}
            disabled={disabled || loading}
            data-ocid="screen.start_camera_button"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            {loading ? "Starting…" : "Start Camera"}
          </Button>
        ) : (
          <>
            <Button
              type="button"
              className="flex-1 gap-2 font-body"
              onClick={handleCapture}
              disabled={disabled}
              data-ocid="screen.capture_button"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Capture Photo
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={stopStream}
              className="font-body"
              data-ocid="screen.stop_camera_button"
            >
              Stop
            </Button>
          </>
        )}
      </div>
      <p className="text-xs font-body text-muted-foreground">
        Each capture is added to the batch. You can capture multiple images.
      </p>
    </div>
  );
}
