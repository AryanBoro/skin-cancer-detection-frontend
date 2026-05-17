import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Upload, X, ShieldCheck, ScanLine, ArrowUpRight, Activity, Microscope, AlertTriangle } from "lucide-react";
import DermaScanShell, { PrimaryButton } from "@/components/ui/dermascan-shell";
import { predict, type PredictionResult } from "@/lib/api";

const ScanPage = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [phase, setPhase] = useState<"form" | "loading" | "done">("form");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = useCallback((f: File) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setError(null);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const f = e.dataTransfer.files[0];
      if (f && f.type.startsWith("image/")) handleFile(f);
    },
    [handleFile]
  );

  const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const handleScan = async () => {
    if (!file) {
      setError("Please upload an image of the skin lesion.");
      return;
    }
    setPhase("loading");
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 8, 90));
    }, 200);
    try {
      const res = await predict(file);
      clearInterval(interval);
      setProgress(100);
      setResult(res);
      setTimeout(() => setPhase("done"), 600);
    } catch (err: any) {
      clearInterval(interval);
      setError(err?.message || "Scan failed. Please try again.");
      setPhase("form");
      setProgress(0);
    }
  };

  const riskColor = (risk: string) => {
    if (risk === "Malignant") return "text-red-600";
    if (risk === "Pre-cancerous") return "text-orange-500";
    return "text-green-600";
  };

  const riskBg = (risk: string) => {
    if (risk === "Malignant") return "bg-red-50 border-red-100";
    if (risk === "Pre-cancerous") return "bg-orange-50 border-orange-100";
    return "bg-green-50 border-green-100";
  };

  return (
    <DermaScanShell>
      <section className="grid grid-cols-1 gap-10 pt-4 lg:grid-cols-2 lg:gap-12 lg:pt-8">
        {/* Left: heading + form card */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5F0] px-3 py-1 text-xs font-medium text-[#7A5240] mb-4">
              <ScanLine className="h-3.5 w-3.5" /> AI Skin Scanner
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tight">
              Scan your skin{" "}
              <span className="block text-neutral-400">in seconds.</span>
            </h1>
            <p className="mt-4 max-w-md text-base text-neutral-600">
              Upload a clear photo of the skin lesion. Our AI will classify it
              across 7 lesion types and show you a Grad-CAM heatmap.
            </p>
          </motion.div>

          {phase === "form" && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 rounded-3xl bg-white shadow-xl shadow-neutral-200/60 border border-neutral-100 p-6 space-y-5"
            >
              <div
                className={`relative rounded-2xl border-2 border-dashed transition-colors cursor-pointer flex flex-col items-center justify-center min-h-[220px] ${
                  dragOver
                    ? "border-[#B07D62] bg-[#FFF5F0]"
                    : "border-neutral-200 hover:border-[#B07D62]/50 bg-neutral-50"
                }`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={onDrop}
                onClick={() => document.getElementById("file-input")?.click()}
              >
                <input
                  id="file-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onFileInput}
                />
                {preview ? (
                  <div className="relative w-full h-56">
                    <img
                      src={preview}
                      alt="Lesion preview"
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <button
                      className="absolute top-2 right-2 bg-white border border-neutral-200 rounded-full p-1.5 shadow"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                        setPreview(null);
                      }}
                    >
                      <X className="w-4 h-4 text-neutral-700" />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-neutral-400 mb-2" />
                    <p className="text-sm text-neutral-600">
                      Drag & drop or{" "}
                      <span className="font-medium text-[#B07D62]">browse</span>
                    </p>
                    <p className="text-xs text-neutral-400 mt-1">
                      Dermoscopic or clinical photo of skin lesion
                    </p>
                  </>
                )}
              </div>

              {error && (
                <p className="text-sm text-red-600 text-center">{error}</p>
              )}

              <PrimaryButton onClick={handleScan} className="w-full">
                <ScanLine className="w-4 h-4" /> Analyze Lesion
                <ArrowUpRight className="h-4 w-4" />
              </PrimaryButton>
            </motion.div>
          )}

          {phase === "loading" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 rounded-3xl bg-white shadow-xl shadow-neutral-200/60 border border-neutral-100 p-10 text-center space-y-6"
            >
              <div
                className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center animate-pulse"
                style={{ background: "linear-gradient(135deg, #FFF5F0, #E8C5B5)" }}
              >
                <Microscope className="w-8 h-8 text-[#7A5240]" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-neutral-900">Analyzing your lesion</h2>
                <p className="text-sm text-neutral-500">Our AI is examining the image…</p>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full rounded-full bg-neutral-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${progress}%`, background: "#B07D62" }}
                  />
                </div>
                <p className="text-sm font-mono text-[#B07D62]">{Math.round(progress)}%</p>
              </div>
            </motion.div>
          )}

          {phase === "done" && result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 rounded-3xl bg-white shadow-xl shadow-neutral-200/60 border border-neutral-100 p-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #C4917B, #7A5240)" }}
                >
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">Analysis Complete</h2>
                  <p className="text-xs text-neutral-500">Diagnosis ready</p>
                </div>
              </div>

              <div className="space-y-3">
                <ResultRow label="Prediction" value={result.prediction} />
                <ResultRow label="Confidence" value={`${result.confidence}%`} accent />
                <div className={`flex items-center justify-between rounded-2xl border px-4 py-3 ${riskBg(result.risk_level)}`}>
                  <span className="text-xs uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                    {result.risk_level === "Malignant" && <AlertTriangle className="w-3.5 h-3.5 text-red-500" />}
                    Risk Level
                  </span>
                  <span className={`text-sm font-bold ${riskColor(result.risk_level)}`}>{result.risk_level}</span>
                </div>

                {/* Grad-CAM heatmap */}
                {result.gradcam && (
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-100 p-4">
                    <p className="text-xs uppercase tracking-wider text-neutral-500 mb-2">Grad-CAM Heatmap</p>
                    <img
                      src={`data:image/png;base64,${result.gradcam}`}
                      alt="Grad-CAM visualization"
                      className="w-full rounded-xl shadow-sm"
                    />
                    <p className="text-xs text-neutral-400 mt-2">Highlighted regions show areas the AI focused on for its prediction.</p>
                  </div>
                )}

                {/* All classes breakdown */}
                <div className="rounded-2xl bg-neutral-50 border border-neutral-100 p-4">
                  <p className="text-xs uppercase tracking-wider text-neutral-500 mb-3">All Predictions</p>
                  <div className="space-y-2">
                    {result.all_classes.map((cls, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${
                            cls.risk === "Malignant" ? "bg-red-500" :
                            cls.risk === "Pre-cancerous" ? "bg-orange-500" : "bg-green-500"
                          }`} />
                          <span className="text-sm text-neutral-800">{cls.class}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-1.5 rounded-full bg-neutral-200 overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${cls.confidence}%`,
                                background: cls.risk === "Malignant" ? "#EF4444" :
                                  cls.risk === "Pre-cancerous" ? "#F97316" : "#B07D62"
                              }}
                            />
                          </div>
                          <span className="text-xs font-mono text-neutral-600 w-14 text-right">{cls.confidence}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <PrimaryButton
                onClick={() => {
                  setPhase("form");
                  setFile(null);
                  setPreview(null);
                  setResult(null);
                }}
                className="w-full"
              >
                Scan Another Lesion <ArrowUpRight className="h-4 w-4" />
              </PrimaryButton>
            </motion.div>
          )}
        </div>

        {/* Right: matching info cards */}
        <div className="relative grid grid-cols-2 grid-rows-3 gap-4 min-h-[480px] sm:min-h-[560px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-2 rounded-3xl bg-white shadow-xl shadow-neutral-200/60 border border-neutral-100 p-6 flex flex-col justify-between"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5F0] px-3 py-1 text-xs font-medium text-[#7A5240] w-fit">
              <ShieldCheck className="h-3.5 w-3.5" /> Cancer Shield
            </div>
            <div>
              <h3 className="text-2xl font-semibold leading-snug">
                Early detection
                <span className="block text-neutral-500">saves lives</span>
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                Trained on the HAM10000 dataset with EfficientNetV2 architecture.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-3xl bg-white shadow-xl shadow-neutral-200/60 border border-neutral-100 p-5 flex flex-col justify-between"
          >
            <div className="flex items-center gap-2 text-neutral-500 text-xs">
              <Microscope className="h-4 w-4 text-[#B07D62]" /> Coverage
            </div>
            <div>
              <p className="text-2xl font-bold">7</p>
              <p className="text-xs text-neutral-500">lesion types detected</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-3xl bg-white shadow-xl shadow-neutral-200/60 border border-neutral-100 p-5 flex flex-col justify-between"
          >
            <div className="flex items-center gap-2 text-neutral-500 text-xs">
              <Activity className="h-4 w-4 text-[#B07D62]" /> Accuracy
            </div>
            <div>
              <p className="text-2xl font-bold">95%</p>
              <p className="text-xs font-medium text-[#B07D62]">↑ EfficientNetV2</p>
            </div>
          </motion.div>
        </div>
      </section>
    </DermaScanShell>
  );
};

const ResultRow: React.FC<{ label: string; value: string; accent?: boolean }> = ({ label, value, accent }) => (
  <div className="flex items-center justify-between rounded-2xl bg-neutral-50 border border-neutral-100 px-4 py-3">
    <span className="text-xs uppercase tracking-wider text-neutral-500">{label}</span>
    <span className={`text-sm font-semibold ${accent ? "text-[#B07D62]" : "text-neutral-900"}`}>{value}</span>
  </div>
);

export default ScanPage;
