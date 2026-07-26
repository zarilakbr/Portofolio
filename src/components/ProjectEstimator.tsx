import React, { useState } from "react";
import {
  Calculator,
  Sparkles,
  Clock,
  Code2,
  CheckCircle2,
  Loader2,
  ArrowRight,
  ShieldCheck,
  Send,
} from "lucide-react";
import { EstimateResult, Language } from "../types";

interface ProjectEstimatorProps {
  lang: Language;
  onSendEstimateToContact: (estimateText: string) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({
  lang,
  onSendEstimateToContact,
}) => {
  const [projectType, setProjectType] = useState<string>("Web Application");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "User Authentication",
    "Responsive Dashboard",
  ]);
  const [timeline, setTimeline] = useState<string>("Standard (3-4 Minggu)");
  const [description, setDescription] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [estimateResult, setEstimateResult] = useState<EstimateResult | null>(null);

  const projectTypeOptions = [
    "Web Application / Full-Stack",
    "E-Commerce Platform",
    "Custom Dashboard & UI/UX",
    "Company Profile / Landing Page",
    "Data Analytics & ML Integration",
  ];

  const featureOptions = [
    "User Authentication & Roles",
    "Responsive Dashboard & UI",
    "Payment Gateway Integration",
    "Live Chat / WhatsApp Integration",
    "Real-time WebSockets / Notifications",
    "Database & API Backend Restful",
    "Multi-Language Support",
    "Analytics & Export Reports (PDF/Excel)",
  ];

  const timelineOptions = [
    "Urgent (1-2 Minggu)",
    "Standard (3-4 Minggu)",
    "Fleksibel (1-2 Bulan)",
  ];

  const toggleFeature = (feat: string) => {
    if (selectedFeatures.includes(feat)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  const handleCalculateEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      let duration = "3-4 Minggu";
      if (timeline.includes("Urgent")) duration = "1-2 Minggu";
      else if (timeline.includes("Fleksibel")) duration = "1-2 Bulan";

      let score = 5;
      if (selectedFeatures.length > 5) score = 8;
      else if (selectedFeatures.length > 3) score = 7;
      else if (selectedFeatures.length <= 2) score = 4;

      const techMap: Record<string, string[]> = {
        "Web Application / Full-Stack": ["React 19", "TypeScript", "Tailwind CSS", "Node.js/Express", "PostgreSQL"],
        "E-Commerce Platform": ["React", "Next.js", "Tailwind CSS", "Payment Gateway", "MySQL"],
        "Custom Dashboard & UI/UX": ["React", "TypeScript", "Tailwind CSS", "Recharts", "REST API"],
        "Company Profile / Landing Page": ["React", "Tailwind CSS", "Vite", "Framer Motion", "SEO Optimization"],
        "Data Analytics & ML Integration": ["Python", "Flask/FastAPI", "React", "Scikit-Learn (SVM)", "MySQL"],
      };

      const stack = techMap[projectType] || ["React 19", "TypeScript", "Tailwind CSS", "Node.js", "MySQL"];

      setEstimateResult({
        estimatedDuration: duration,
        recommendedTechStack: stack,
        complexityScore: score,
        deliverables: [
          "Arsitektur Frontend & Backend Clean Code & Modular",
          "Desain UI/UX Responsive (Desktop, Tablet, Mobile)",
          "Integrasi Database & API Endpoint Pengujian",
          "Optimalisasi Keamanan & Kecepatan Loading (SEO Friendly)",
          "Dokumentasi Teknis & Bantuan Deployment Proyek",
        ],
        summary: `Proyek ${projectType} dengan ${selectedFeatures.length} fitur utama pilihan Anda sangat realistis dikerjakan dalam estimasi ${duration} dengan kualitas tinggi sesuai standar industri web modern.`,
      });
      setLoading(false);
    }, 350);
  };

  const handleApplyEstimate = () => {
    if (!estimateResult) return;
    const text = `Rencana Proyek (${projectType}):\n- Durasi Estimasi: ${estimateResult.estimatedDuration}\n- Fitur: ${selectedFeatures.join(", ")}\n- Ringkasan: ${estimateResult.summary}`;
    onSendEstimateToContact(text);
  };

  return (
    <section id="estimator" className="py-20 relative bg-slate-900/80 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-3">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>Kalkulator Proyek Interaktif</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Hitung Estimasi Proyek Anda
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Pilih spesifikasi kebutuhan aplikasi Anda dan dapatkan analisis durasi, rekomendasi tech stack, serta estimasi pengerjaan instan dan terukur.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Form Input Box (Col 7) */}
          <form
            onSubmit={handleCalculateEstimate}
            className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6"
          >
            {/* Step 1: Project Type */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-300 tracking-wider">
                1. Tipe Proyek Utama
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {projectTypeOptions.map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => setProjectType(type)}
                    className={`p-3 rounded-xl text-xs font-semibold text-left transition-all border ${
                      projectType === type
                        ? "bg-cyan-500/15 border-cyan-500 text-cyan-300"
                        : "bg-slate-800/60 border-slate-700/70 text-slate-400 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Key Features Selection */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-300 tracking-wider">
                2. Fitur-Fitur yang Diinginkan
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {featureOptions.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat);
                  return (
                    <button
                      type="button"
                      key={feat}
                      onClick={() => toggleFeature(feat)}
                      className={`p-2.5 rounded-xl text-xs font-medium text-left transition-all flex items-center justify-between border ${
                        isChecked
                          ? "bg-blue-600/20 border-blue-500 text-blue-300"
                          : "bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span className="truncate pr-2">{feat}</span>
                      <span
                        className={`w-4 h-4 rounded-md flex items-center justify-center border text-[10px] font-bold ${
                          isChecked
                            ? "bg-blue-500 border-blue-400 text-white"
                            : "border-slate-600"
                        }`}
                      >
                        {isChecked && "✓"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Timeline */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-300 tracking-wider">
                3. Target Tenggat Waktu
              </label>
              <div className="flex flex-wrap gap-2">
                {timelineOptions.map((time) => (
                  <button
                    type="button"
                    key={time}
                    onClick={() => setTimeline(time)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border ${
                      timeline === time
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                        : "bg-slate-800/60 border-slate-700/60 text-slate-400 hover:text-white"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Description */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-300 tracking-wider">
                4. Rincian Tambahan (Opsional)
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Catatan khusus, referensi desain, atau integrasi pihak ketiga..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.99] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Menghitung Estimasi...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Kalkulasi Estimasi Sekarang</span>
                </>
              )}
            </button>
          </form>

          {/* Result Output Display Card (Col 5) */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-cyan-400" />
                <span>Hasil Analisis Estimasi</span>
              </h3>
              {estimateResult && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                  ● Siap Ditinjau
                </span>
              )}
            </div>

            {estimateResult ? (
              <div className="space-y-4 text-xs">
                {/* Estimated Duration Box */}
                <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-1">
                  <span className="text-slate-400 font-medium">Perkiraan Durasi Pengerjaan:</span>
                  <p className="text-xl font-black text-cyan-400 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-cyan-400" />
                    <span>{estimateResult.estimatedDuration}</span>
                  </p>
                </div>

                {/* Tech Stack Recommendation */}
                <div className="space-y-1.5">
                  <span className="text-slate-400 font-semibold block">Rekomendasi Tech Stack:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {estimateResult.recommendedTechStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 text-blue-300 font-semibold border border-slate-700/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Complexity Score Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-slate-400 font-medium">
                    <span>Skor Kompleksitas:</span>
                    <span className="text-cyan-400 font-bold">{estimateResult.complexityScore} / 10</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full rounded-full"
                      style={{ width: `${(estimateResult.complexityScore / 10) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Key Deliverables */}
                <div className="space-y-2 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <span className="text-slate-400 font-semibold block">Deliverables Utama:</span>
                  <ul className="space-y-1.5">
                    {estimateResult.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2 text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Summary */}
                <p className="text-slate-300 italic bg-slate-800/40 p-3 rounded-xl border border-slate-800 leading-relaxed">
                  "{estimateResult.summary}"
                </p>

                <button
                  onClick={handleApplyEstimate}
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Rencana ke Formulir Kontak</span>
                </button>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 space-y-3">
                <Calculator className="w-10 h-10 mx-auto text-slate-700" />
                <p className="text-xs">
                  Pilih opsi di samping dan klik <span className="text-cyan-400 font-bold">Kalkulasi Estimasi</span> untuk melihat hasil analisis otomatis.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
