import React from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  Activity,
  Microscope,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import DermaScanShell from "@/components/ui/dermascan-shell";

const SKIN_CLASSES = [
  { name: "Actinic Keratosis (akiec)", risk: "Pre-cancerous", color: "text-orange-500", bg: "bg-orange-50", border: "border-orange-100" },
  { name: "Basal Cell Carcinoma (bcc)", risk: "Malignant", color: "text-red-600", bg: "bg-red-50", border: "border-red-100" },
  { name: "Benign Keratosis (bkl)", risk: "Benign", color: "text-green-600", bg: "bg-green-50", border: "border-green-100" },
  { name: "Dermatofibroma (df)", risk: "Benign", color: "text-green-600", bg: "bg-green-50", border: "border-green-100" },
  { name: "Melanoma (mel)", risk: "Malignant", color: "text-red-600", bg: "bg-red-50", border: "border-red-100" },
  { name: "Melanocytic Nevi (nv)", risk: "Benign", color: "text-green-600", bg: "bg-green-50", border: "border-green-100" },
  { name: "Vascular Lesion (vasc)", risk: "Benign", color: "text-green-600", bg: "bg-green-50", border: "border-green-100" },
];

const StatCard = ({
  icon: Icon,
  label,
  value,
  colorClass = "text-[#B07D62]",
  bgClass = "bg-[#FFF5F0]",
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  colorClass?: string;
  bgClass?: string;
}) => (
  <div className="rounded-2xl bg-white shadow-md shadow-neutral-200/50 border border-neutral-100 p-5 flex flex-col justify-center items-start gap-4">
    <div className={`w-11 h-11 rounded-xl ${bgClass} flex items-center justify-center shrink-0`}>
      <Icon className={`w-5 h-5 ${colorClass}`} />
    </div>
    <div>
      <p className="text-2xl font-bold text-neutral-900">{value}</p>
      <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider mt-1">{label}</p>
    </div>
  </div>
);

const DashboardPage = () => {
  return (
    <DermaScanShell>
      <div className="max-w-5xl mx-auto pt-6 lg:pt-10 space-y-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5F0] px-3 py-1 text-xs font-medium text-[#7A5240] mb-4">
            <BarChart3 className="h-3.5 w-3.5" /> Dashboard
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            Model Capabilities
          </h1>
          <p className="mt-2 text-neutral-600">
            Overview of the DermaScan AI model performance and detectable lesion types.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <StatCard icon={BarChart3} label="Model Architecture" value="EfficientNet" />
          <StatCard icon={CheckCircle2} label="Lesion Types" value="7" />
          <StatCard icon={AlertTriangle} label="Risk Classes" value="3" colorClass="text-red-500" bgClass="bg-red-50" />
          <StatCard icon={ShieldCheck} label="Overall Accuracy" value="95%" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Detectable classes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl bg-white shadow-xl shadow-neutral-200/60 border border-neutral-100 p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#B07D62]" /> Detectable Skin Lesions
            </h2>
            <div className="space-y-3">
              {SKIN_CLASSES.map((cls, i) => (
                <div key={i} className={`flex items-center justify-between rounded-2xl border px-4 py-3 bg-neutral-50 border-neutral-100`}>
                  <p className="font-semibold text-sm text-neutral-800">{cls.name}</p>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full border ${cls.bg} ${cls.border} ${cls.color}`}>
                    {cls.risk}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* About the model */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-3xl bg-white shadow-xl shadow-neutral-200/60 border border-neutral-100 p-6 sm:p-8 flex flex-col"
          >
            <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
              <Microscope className="w-5 h-5 text-[#B07D62]" /> About the Model
            </h2>
            <div className="space-y-6 text-sm text-neutral-600 flex-1">
              <p className="leading-relaxed">
                DermaScan AI is powered by an <strong className="text-neutral-900">EfficientNetV2-S</strong> model
                trained on the HAM10000 dataset — a large collection of dermatoscopic images of common pigmented skin lesions.
              </p>
              
              <div className="rounded-2xl bg-[#FFF5F0] border border-[#E8C5B5] p-5">
                <p className="leading-relaxed text-[#7A5240]">
                  <strong className="text-[#5A3A2A]">Grad-CAM Integration:</strong> The model uses Gradient-weighted Class Activation Mapping
                  to generate heatmap visualizations. This highlights the specific regions of the image that were most influential in the AI's prediction, providing clinical interpretability.
                </p>
              </div>

              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-5 mt-auto">
                <p className="text-xs leading-relaxed text-neutral-500">
                  <strong className="text-neutral-700 uppercase tracking-wider">Disclaimer:</strong> This tool is for educational and demonstrational purposes only. It should not be used for self-diagnosis and cannot replace professional medical advice. Always consult a certified dermatologist for proper diagnosis and treatment.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DermaScanShell>
  );
};

export default DashboardPage;
