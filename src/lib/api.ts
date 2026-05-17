const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export interface ClassResult {
  class: string;
  confidence: number;
  risk: string;
}

export interface PredictionResult {
  prediction: string;
  confidence: number;
  risk_level: string;
  all_classes: ClassResult[];
  gradcam: string | null;
}

export async function predict(file: File): Promise<PredictionResult> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${BASE}/predict`, { method: "POST", body: form });
  if (!res.ok) {
    let message = `Prediction failed (${res.status})`;
    try {
      const err = await res.json();
      console.error("Predict error:", err);
      if (err.detail) {
        if (Array.isArray(err.detail)) {
          message = err.detail.map((d: any) => d.msg).join("; ");
        } else {
          message = String(err.detail);
        }
      }
    } catch {
      console.error("Predict error: could not parse response");
    }
    throw new Error(message);
  }
  return res.json();
}
