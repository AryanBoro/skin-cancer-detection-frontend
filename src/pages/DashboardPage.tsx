import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  Activity,
  Microscope,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import AnimatedShaderBackground from "@/components/ui/animated-shader-background";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";

const SKIN_CLASSES = [
  { name: "Actinic Keratosis (akiec)", risk: "Pre-cancerous", color: "text-orange-400" },
  { name: "Basal Cell Carcinoma (bcc)", risk: "Malignant", color: "text-red-400" },
  { name: "Benign Keratosis (bkl)", risk: "Benign", color: "text-green-400" },
  { name: "Dermatofibroma (df)", risk: "Benign", color: "text-green-400" },
  { name: "Melanoma (mel)", risk: "Malignant", color: "text-red-400" },
  { name: "Melanocytic Nevi (nv)", risk: "Benign", color: "text-green-400" },
  { name: "Vascular Lesion (vasc)", risk: "Benign", color: "text-green-400" },
];

const StatCard = ({
  icon: Icon,
  label,
  value,
  color = "text-primary",
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color?: string;
}) => (
  <GlassCard glow className="p-5 flex items-center gap-4">
    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
      <Icon className={`w-5 h-5 ${color}`} />
    </div>
    <div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  </GlassCard>
);

const DashboardPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedShaderBackground />

      <div className="relative z-10 max-w-6xl mx-auto p-4 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="glass" size="sm" className="rounded-full" onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4 mr-1" /> Home
          </Button>
          <Button variant="glow" size="sm" className="rounded-full" onClick={() => navigate("/scan")}>
            <Microscope className="w-4 h-4 mr-1" /> New Scan
          </Button>
        </div>

        <h1
          className="text-3xl md:text-4xl font-bold text-foreground opacity-0"
          style={{ animation: "fadeSlideIn 0.6s ease-out forwards" }}
        >
          Dashboard
        </h1>

        {/* Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-0"
          style={{ animation: "fadeSlideIn 0.6s ease-out 0.2s forwards" }}
        >
          <StatCard icon={BarChart3} label="Model" value="EfficientNetV2" />
          <StatCard icon={AlertTriangle} label="Risk Classes" value="3" color="text-destructive" />
          <StatCard icon={CheckCircle2} label="Lesion Types" value="7" />
          <StatCard icon={ShieldCheck} label="Accuracy" value="95%" />
        </div>

        {/* Detectable classes */}
        <GlassCard
          strong
          glow
          className="p-6 opacity-0"
          style={{ animation: "fadeSlideIn 0.6s ease-out 0.3s forwards" }}
        >
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" /> Detectable Skin Lesions
          </h2>
          <div className="space-y-3">
            {SKIN_CLASSES.map((cls, i) => (
              <GlassCard key={i} className="p-4 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-medium text-foreground">{cls.name}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${cls.color}`}>
                    {cls.risk}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </GlassCard>

        {/* About the model */}
        <GlassCard
          strong
          className="p-6 opacity-0"
          style={{ animation: "fadeSlideIn 0.6s ease-out 0.4s forwards" }}
        >
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Microscope className="w-5 h-5 text-primary" /> About the Model
          </h2>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              DermaScan AI is powered by an <span className="text-foreground font-medium">EfficientNetV2-S</span> model
              trained on the HAM10000 dataset — a large collection of dermatoscopic images of common pigmented skin lesions.
            </p>
            <p>
              The model uses <span className="text-foreground font-medium">Grad-CAM</span> (Gradient-weighted Class Activation Mapping)
              to generate heatmap visualizations that highlight the regions of the image most influential in the AI's prediction.
            </p>
            <p>
              <span className="text-primary font-medium">Disclaimer:</span> This tool is for educational purposes only and should not replace professional medical advice. Always consult a dermatologist for proper diagnosis.
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default DashboardPage;
