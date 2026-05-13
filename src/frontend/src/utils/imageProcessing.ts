import type {
  CalibrationData,
  ColorSample,
  EyeRegionSamples,
} from "@/types/screening";

/** Sample up to maxSamples pixel colors from a data URL */
export function sampleImagePixels(
  dataUrl: string,
  maxSamples = 50,
): Promise<ColorSample[]> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas not supported"));
        return;
      }
      ctx.drawImage(img, 0, 0);
      const samples: ColorSample[] = [];
      const step = Math.max(1, Math.floor(img.width / 10));
      for (let x = 0; x < img.width; x += step) {
        for (let y = 0; y < img.height; y += step) {
          const d = ctx.getImageData(x, y, 1, 1).data;
          // Explicitly coerce Uint8ClampedArray integers to float64 for Candid bindings
          samples.push({ r: d[0] * 1.0, g: d[1] * 1.0, b: d[2] * 1.0 });
        }
      }
      resolve(samples.slice(0, maxSamples));
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    // crossOrigin must be set before src to avoid tainted-canvas errors on object URLs
    img.crossOrigin = "anonymous";
    img.src = dataUrl;
  });
}

/** Derive EyeRegionSamples by splitting pixel samples into thirds */
export function pixelsToEyeRegions(pixels: ColorSample[]): EyeRegionSamples {
  const third = Math.floor(pixels.length / 3);
  return {
    scleral: pixels.slice(0, third),
    conjunctival: pixels.slice(third, 2 * third),
    corneal: pixels.slice(2 * third),
  };
}

/** Compute average color for calibration white-patch */
export function computeWhitePatchAverage(pixels: ColorSample[]): ColorSample {
  if (!pixels.length) return { r: 255, g: 255, b: 255 };
  return {
    r: Math.round(pixels.reduce((s, p) => s + p.r, 0) / pixels.length),
    g: Math.round(pixels.reduce((s, p) => s + p.g, 0) / pixels.length),
    b: Math.round(pixels.reduce((s, p) => s + p.b, 0) / pixels.length),
  };
}

/** Process a data URL into CalibrationData */
export async function buildCalibrationData(
  dataUrl: string,
): Promise<CalibrationData> {
  const pixels = await sampleImagePixels(dataUrl, 100);
  return { whitePatch: computeWhitePatchAverage(pixels) };
}

/** Validate a File as an accepted image type with max size check */
export function validateImageFile(file: File, maxMB = 10): string | null {
  const accepted = ["image/jpeg", "image/png", "image/webp"];
  if (!accepted.includes(file.type)) {
    return `Unsupported file type: ${file.type}. Use JPEG, PNG, or WebP.`;
  }
  if (file.size > maxMB * 1024 * 1024) {
    return `File is too large (${(file.size / 1024 / 1024).toFixed(1)} MB). Max ${maxMB} MB.`;
  }
  return null;
}

/** Read a File as a data URL */
export function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}
