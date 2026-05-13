import { useEffect, useRef } from "react";

interface EyeRegionOverlayProps {
  imageUrl: string;
  className?: string;
  alt?: string;
}

/**
 * Renders an eye image with a canvas overlay that labels:
 * - Cornea (blue circle, center)
 * - Conjunctiva (green arcs, upper/lower bands)
 * - Sclera (amber ellipses, left/right sides)
 */
export function EyeRegionOverlay({
  imageUrl,
  className,
  alt = "Analyzed eye",
}: EyeRegionOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const imgEl = imgRef.current;
    if (!canvas || !imgEl || !imageUrl) return;

    const draw = () => {
      const W = canvas.offsetWidth || canvas.width;
      const H = canvas.offsetHeight || canvas.height;
      canvas.width = W;
      canvas.height = H;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2;

      // ── Sclera: amber semi-transparent ellipses (left + right) ────────────
      const scleraW = W * 0.22;
      const scleraH = H * 0.28;
      const scleraCenterY = cy;

      ctx.save();
      ctx.strokeStyle = "#F59E0B";
      ctx.fillStyle = "rgba(245,158,11,0.12)";
      ctx.lineWidth = 1.5;

      // Left sclera
      const lx = W * 0.18;
      ctx.beginPath();
      ctx.ellipse(lx, scleraCenterY, scleraW, scleraH, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Right sclera
      const rx = W * 0.82;
      ctx.beginPath();
      ctx.ellipse(rx, scleraCenterY, scleraW, scleraH, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Sclera labels
      drawLabel(
        ctx,
        "Sclera",
        lx - scleraW - 4,
        scleraCenterY - 6,
        "#F59E0B",
        "right",
      );
      drawLabel(
        ctx,
        "Sclera",
        rx + scleraW + 4,
        scleraCenterY - 6,
        "#F59E0B",
        "left",
      );

      // ── Conjunctiva: green arcs top and bottom ─────────────────────────────
      const arcSpanHalf = W * 0.3;
      ctx.save();
      ctx.strokeStyle = "#22C55E";
      ctx.lineWidth = 2;
      // Upper arc
      ctx.beginPath();
      ctx.arc(cx, H * 0.05, arcSpanHalf, 0.2, Math.PI - 0.2);
      ctx.stroke();
      // Lower arc
      ctx.beginPath();
      ctx.arc(cx, H * 0.95, arcSpanHalf, Math.PI + 0.2, -0.2);
      ctx.stroke();
      ctx.restore();

      drawLabel(
        ctx,
        "Conjunctiva",
        cx + arcSpanHalf + 6,
        H * 0.14,
        "#22C55E",
        "left",
      );

      // ── Cornea: blue circle at center ──────────────────────────────────────
      const corneaR = W * 0.18;
      ctx.save();
      ctx.strokeStyle = "#3B82F6";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, corneaR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Pointer line from cornea circle to label
      const labelX = cx + corneaR + 10;
      const labelY = cy - corneaR * 0.5;
      ctx.save();
      ctx.strokeStyle = "rgba(59,130,246,0.6)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx + corneaR * 0.7, cy - corneaR * 0.7);
      ctx.lineTo(labelX, labelY);
      ctx.stroke();
      ctx.restore();

      drawLabel(ctx, "Cornea", labelX, labelY, "#3B82F6", "left");
    };

    if (imgEl.complete && imgEl.naturalWidth > 0) {
      draw();
    } else {
      imgEl.onload = draw;
    }

    // Redraw on resize
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [imageUrl]);

  return (
    <div
      className={["relative overflow-hidden", className]
        .filter(Boolean)
        .join(" ")}
    >
      <img
        ref={imgRef}
        src={imageUrl}
        alt={alt}
        className="w-full h-full object-cover block"
      />
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

// ── Helpers ─────────────────────────────────────────────────────────────────

type TextAlign = "left" | "right" | "center";

function drawLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string,
  align: TextAlign = "left",
) {
  ctx.save();
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = align;
  ctx.textBaseline = "middle";

  const padding = 3;
  const measured = ctx.measureText(text);
  const tw = measured.width;
  const th = 13;

  // Pill background
  const bx = align === "right" ? x - tw - padding * 2 : x;
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  roundRect(ctx, bx - padding, y - th / 2 - 1, tw + padding * 2, th + 2, 4);
  ctx.fill();

  // Colored text
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);

  // Dot indicator
  ctx.fillStyle = color;
  ctx.beginPath();
  const dotX = align === "right" ? x + 5 : x - 5;
  ctx.arc(dotX, y, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
