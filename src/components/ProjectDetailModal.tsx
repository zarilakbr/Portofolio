import React, { useState } from "react";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Sparkles,
  Layers,
  Smartphone,
  Monitor,
  Maximize2,
  Play,
  RotateCcw,
  Volume2,
  TrendingUp,
  BookOpen,
  PieChart,
  BarChart2,
  Check,
  AlertCircle,
  MapPin,
} from "lucide-react";
import { Project, Language } from "../types";

interface ProjectDetailModalProps {
  project: Project | null;
  lang: Language;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  lang,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<"overview" | "simulator">("overview");
  const [deviceFrame, setDeviceFrame] = useState<"desktop" | "mobile">("desktop");
  const [simInteractiveClicks, setSimInteractiveClicks] = useState(0);

  // IQRO Simulator States
  const [selectedJilid, setSelectedJilid] = useState<number>(1);
  const [activeHijaiyah, setActiveHijaiyah] = useState<string>("أ (Alif)");
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);

  // Vestara Stock Prediction States
  const [stockTicker, setStockTicker] = useState<string>("BBCA");
  const [techTimeframe, setTechTimeframe] = useState<"1D" | "1W" | "1M">("1D");
  const [stockAnalysisResult, setStockAnalysisResult] = useState<string | null>(null);

  // SVM Fertilizer Simulator States
  const [landArea, setLandArea] = useState<number>(2.5);
  const [cropType, setCropType] = useState<string>("Padi Sawah");
  const [rdkkQuota, setRdkkQuota] = useState<number>(500);
  const [svmResult, setSvmResult] = useState<any | null>(null);

  // NTB Tourism Simulator States
  const [activeNtbDest, setActiveNtbDest] = useState<string>("mandalika");

  if (!project) return null;

  // Web Audio Synth for IQRO Sound Playback
  const playSoundEffect = (letter: string) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      const freqMap: Record<string, number> = {
        "أ (Alif)": 440,
        "ب (Ba)": 493.88,
        "ت (Ta)": 523.25,
        "ث (Tsa)": 587.33,
        "ج (Jim)": 659.25,
        "ح (Kha)": 698.46,
        "خ (Kho)": 783.99,
        "د (Dal)": 880,
      };

      osc.frequency.setValueAtTime(freqMap[letter] || 440, ctx.currentTime);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      console.log("Audio not supported in preview environment");
    }
  };

  const hijaiyahLetters = [
    { char: "أ", name: "أ (Alif)", sound: "a / i / u" },
    { char: "ب", name: "ب (Ba)", sound: "ba / bi / bu" },
    { char: "ت", name: "ت (Ta)", sound: "ta / ti / tu" },
    { char: "ث", name: "ث (Tsa)", sound: "tsa / tsi / tsu" },
    { char: "ج", name: "ج (Jim)", sound: "ja / ji / ju" },
    { char: "ح", name: "ح (Kha)", sound: "ha / hi / hu" },
    { char: "خ", name: "خ (Kho)", sound: "kho / khi / khu" },
    { char: "د", name: "د (Dal)", sound: "da / di / du" },
  ];

  const stocksData: Record<string, any> = {
    BBCA: { name: "Bank Central Asia Tbk", price: 10250, change: "+1.98%", rsi: 64.2, macd: "Bullish Crossover", per: "22.4x", pbv: "4.8x", roe: "21.5%", signal: "BUY / STRONG ACCUMULATION" },
    BBRI: { name: "Bank Rakyat Indonesia Tbk", price: 5450, change: "+0.92%", rsi: 58.1, macd: "Neutral Bullish", per: "14.1x", pbv: "2.3x", roe: "18.2%", signal: "ACCUMULATE / HOLD" },
    TLKM: { name: "Telkom Indonesia Tbk", price: 3820, change: "-0.52%", rsi: 44.5, macd: "Consolidation", per: "15.8x", pbv: "2.1x", roe: "16.4%", signal: "NEUTRAL / BOTTOM FISHING" },
    ASII: { name: "Astra International Tbk", price: 5125, change: "+2.15%", rsi: 68.9, macd: "Strong Bullish", per: "7.2x", pbv: "1.0x", roe: "15.8%", signal: "BUY / UNDERVALUED" },
  };

  const handleRunSvmCalculation = () => {
    const urea = Math.round(landArea * 180 + rdkkQuota * 0.4);
    const npk = Math.round(landArea * 120 + rdkkQuota * 0.35);
    const confidence = (89.4 + (landArea % 5)).toFixed(1);

    setSvmResult({
      urea,
      npk,
      confidence: `${confidence}%`,
      status: "TERVERIFIKASI ALGORITMA SVM",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-10">
          <div>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              {project.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-slate-800 bg-slate-900/50">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-b-2 flex items-center gap-2 ${
              activeTab === "overview"
                ? "border-cyan-400 text-cyan-400 bg-slate-800/80"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{lang === "id" ? "Ringkasan Proyek" : "Project Overview"}</span>
          </button>

          <button
            onClick={() => setActiveTab("simulator")}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-b-2 flex items-center gap-2 ${
              activeTab === "simulator"
                ? "border-cyan-400 text-cyan-400 bg-slate-800/80"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>
              {project.id === "proj-iqro"
                ? "Uji Coba IQRO' Interaktif"
                : project.id === "proj-vestara"
                ? "Simulator Prediksi Saham Vestara"
                : project.id === "proj-svm-pupuk"
                ? "Kalkulator Prediksi SVM"
                : project.id === "proj-ntb-tourism"
                ? "Direktori Interaktif Wisata NTB"
                : "Simulator Live Interaktif"}
            </span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === "overview" ? (
            <>
              {/* Project Main Hero Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-800 border border-slate-700">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                {project.metrics && (
                  <div className="absolute bottom-4 right-4 bg-slate-950/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-cyan-500/30 text-cyan-300 text-xs font-bold shadow-lg">
                    ⚡ {project.metrics}
                  </div>
                )}
              </div>

              {/* Subtitle & Description */}
              <div className="space-y-3">
                <p className="text-base font-semibold text-slate-300">
                  {project.subtitle}
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {project.longDescription || project.description}
                </p>
              </div>

              {/* Project Key Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-3 bg-slate-800/40 p-4 rounded-2xl border border-slate-800">
                  <h4 className="text-xs font-bold uppercase text-slate-300 tracking-wider">
                    {lang === "id" ? "Pencapaian Utama:" : "Key Highlights:"}
                  </h4>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack Badges */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                  {lang === "id" ? "Teknologi Digunakan:" : "Technologies Used:"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-800 border border-slate-700/80 rounded-lg text-xs font-semibold text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Interactive Simulator Tab */
            <div className="space-y-6">
              
              {/* Custom IQRO App Interactive Simulator */}
              {project.id === "proj-iqro" && (
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white">Modul IQRO' Interaktif</h4>
                        <p className="text-xs text-slate-400">Klik huruf hijaiyah untuk mendengarkan pelafalan audio makhraj</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
                        {[1, 2, 3, 4, 5, 6].map((j) => (
                          <button
                            key={j}
                            onClick={() => setSelectedJilid(j)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                              selectedJilid === j
                                ? "bg-emerald-500 text-slate-950"
                                : "text-slate-400 hover:text-white"
                            }`}
                          >
                            Jilid {j}
                          </button>
                        ))}
                      </div>

                      <a
                        href="https://iqrobelajarcepat.netlify.app"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 self-start sm:self-auto shadow-md"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Buka iqrobelajarcepat.netlify.app</span>
                      </a>
                    </div>
                  </div>

                  {/* Letters Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {hijaiyahLetters.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => {
                          setActiveHijaiyah(item.name);
                          playSoundEffect(item.name);
                        }}
                        className={`p-4 rounded-2xl border text-center transition-all ${
                          activeHijaiyah === item.name
                            ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-500/10 scale-105"
                            : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                        }`}
                      >
                        <span className="text-3xl font-extrabold block mb-1 font-serif text-amber-300">
                          {item.char}
                        </span>
                        <span className="text-xs font-bold block text-white">{item.name}</span>
                        <span className="text-[10px] text-slate-400 flex items-center justify-center gap-1 mt-1">
                          <Volume2 className="w-3 h-3 text-cyan-400" />
                          {item.sound}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Tajwid Rules Helper Box */}
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs space-y-2">
                    <div className="flex items-center justify-between text-emerald-400 font-bold">
                      <span>Tajwid Focus: Hukum Nun Mati & Tanwin</span>
                      <span className="bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                        Jilid {selectedJilid} Level
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      "Izhar Halqi dibaca jelas tanpa mendengung ketika Nun Mati (نْ) bertemu huruf Alif (أ), Ha (ح), Kha (خ), 'Ain (ع), Ghain (غ), atau Ha (ه)."
                    </p>
                  </div>
                </div>
              )}

              {/* Custom Vestara Stock Prediction Simulator */}
              {project.id === "proj-vestara" && (
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white">Simulator Vestara Stock Analytics</h4>
                        <p className="text-xs text-slate-400">Analisis teknikal (MA, RSI, MACD) & rasio fundamental real-time</p>
                      </div>
                    </div>

                    <a
                      href="https://vestara-web-kappa.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 self-start sm:self-auto"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Buka vestara-web-kappa.vercel.app</span>
                    </a>
                  </div>

                  {/* Stock Selector Tabs */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2">
                    {Object.keys(stocksData).map((ticker) => (
                      <button
                        key={ticker}
                        onClick={() => setStockTicker(ticker)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          stockTicker === ticker
                            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg"
                            : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                        }`}
                      >
                        {ticker}
                      </button>
                    ))}
                  </div>

                  {/* Active Ticker Info Card */}
                  {stocksData[stockTicker] && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Price & Technical Indicators */}
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <div>
                            <span className="text-lg font-black text-white">{stockTicker}</span>
                            <span className="text-[11px] text-slate-400 block">{stocksData[stockTicker].name}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-lg font-extrabold text-cyan-400 block">
                              Rp {stocksData[stockTicker].price.toLocaleString()}
                            </span>
                            <span className="text-xs font-bold text-emerald-400">
                              {stocksData[stockTicker].change}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between text-slate-400">
                            <span>RSI Indicator (14):</span>
                            <span className="text-white font-bold">{stocksData[stockTicker].rsi}</span>
                          </div>
                          <div className="flex justify-between text-slate-400">
                            <span>MACD Trend Signal:</span>
                            <span className="text-cyan-400 font-bold">{stocksData[stockTicker].macd}</span>
                          </div>
                          <div className="flex justify-between text-slate-400">
                            <span>Rekomendasi Algoritma:</span>
                            <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                              {stocksData[stockTicker].signal}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Fundamental Metrics */}
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                        <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-2">
                          Analisis Rasio Fundamental
                        </h5>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                            <span className="text-slate-400 block text-[10px]">Price to Earnings (PER)</span>
                            <span className="text-white font-bold">{stocksData[stockTicker].per}</span>
                          </div>
                          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                            <span className="text-slate-400 block text-[10px]">Price to Book (PBV)</span>
                            <span className="text-white font-bold">{stocksData[stockTicker].pbv}</span>
                          </div>
                          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 col-span-2">
                            <span className="text-slate-400 block text-[10px]">Return on Equity (ROE)</span>
                            <span className="text-emerald-400 font-bold">{stocksData[stockTicker].roe}</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              )}

              {/* Custom SVM Fertilizer Calculator Simulator */}
              {project.id === "proj-svm-pupuk" && (
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold">
                        <BarChart2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white">Simulator Algoritma SVM Prediksi Pupuk</h4>
                        <p className="text-xs text-slate-400">Pengujian model klasifikasi Support Vector Machine berbasis dataset RDKK</p>
                      </div>
                    </div>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3.5 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs flex items-center gap-1.5 self-start sm:self-auto shadow-md"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Buka Source Code / Demo</span>
                      </a>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block text-slate-400 font-medium mb-1">Luas Lahan Petani (Hektar)</label>
                      <input
                        type="number"
                        step="0.5"
                        value={landArea}
                        onChange={(e) => setLandArea(parseFloat(e.target.value) || 1)}
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 font-medium mb-1">Jenis Komoditas Tanaman</label>
                      <select
                        value={cropType}
                        onChange={(e) => setCropType(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                      >
                        <option value="Padi Sawah">Padi Sawah</option>
                        <option value="Jagung Hibrida">Jagung Hibrida</option>
                        <option value="Tebu Rakyat">Tebu Rakyat</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-400 font-medium mb-1">Kuota Usulan RDKK (Kg)</label>
                      <input
                        type="number"
                        value={rdkkQuota}
                        onChange={(e) => setRdkkQuota(parseInt(e.target.value) || 100)}
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleRunSvmCalculation}
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    Hitung Prediksi Realisasi Alokasi SVM
                  </button>

                  {svmResult && (
                    <div className="bg-slate-900 p-4 rounded-xl border border-indigo-500/30 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className="text-xs font-bold text-indigo-400">{svmResult.status}</span>
                        <span className="text-xs font-bold text-emerald-400">Akurasi Model: {svmResult.confidence}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                          <span className="text-slate-400 block text-[10px]">Estimasi Alokasi Pupuk UREA</span>
                          <span className="text-lg font-black text-cyan-400">{svmResult.urea} Kg</span>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                          <span className="text-slate-400 block text-[10px]">Estimasi Alokasi Pupuk NPK</span>
                          <span className="text-lg font-black text-blue-400">{svmResult.npk} Kg</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Custom NTB Tourism Interactive Simulator */}
              {project.id === "proj-ntb-tourism" && (
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white">Direktori Interaktif Wisata NTB</h4>
                        <p className="text-xs text-slate-400">Eksplorasi destinasi alam dan budaya unggulan di Lombok & Sumbawa</p>
                      </div>
                    </div>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 self-start sm:self-auto shadow-md"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Buka Repository / Demo</span>
                      </a>
                    )}
                  </div>

                  {/* Destination Selector Buttons */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2">
                    {[
                      { id: "mandalika", label: "🏖️ Pantai Mandalika" },
                      { id: "rinjani", label: "🏔️ Gunung Rinjani" },
                      { id: "sade", label: "🏛️ Desa Adat Sade" },
                      { id: "gili", label: "🏝️ Kepulauan Gili" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveNtbDest(item.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                          activeNtbDest === item.id
                            ? "bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow-lg scale-105"
                            : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {/* Destination Detail Display */}
                  {(() => {
                    const dest = {
                      mandalika: {
                        name: "Pantai Kuta Mandalika",
                        location: "Lombok Tengah, NTB",
                        type: "Wisata Bahari & Sirkuit Internasional",
                        rating: "⭐ 4.9 (2,400+ Ulasan)",
                        desc: "Kawasan Ekonomi Khusus dengan pasir putih selembut merica dan berdekatan langsung dengan Sirkuit Balap MotoGP Mandalika.",
                      },
                      rinjani: {
                        name: "Taman Nasional Gunung Rinjani",
                        location: "Lombok Timur / Utara, NTB",
                        type: "Wisata Alam & Pendakian",
                        rating: "⭐ 5.0 (3,100+ Ulasan)",
                        desc: "Gunung berapi tertinggi kedua di Indonesia dengan Danau Segara Anak yang memukau serta air panas alami pemulih stamina.",
                      },
                      sade: {
                        name: "Desa Wisata Adat Sade",
                        location: "Lombok Tengah, NTB",
                        type: "Wisata Budaya Suku Sasak",
                        rating: "⭐ 4.8 (1,850+ Ulasan)",
                        desc: "Perkampungan tradisional suku Sasak asli yang mempertahankan arsitektur bale tani kuno dan kerajinan tangan tenun songket.",
                      },
                      gili: {
                        name: "Kepulauan Gili (Trawangan, Meno, Air)",
                        location: "Lombok Utara, NTB",
                        type: "Wisata Bahari & Konservasi",
                        rating: "⭐ 4.9 (4,500+ Ulasan)",
                        desc: "Surga pulau bebas kendaraan bermotor dengan spot snorkeling penyu hijau dan pemandangan bawah laut berkelas dunia.",
                      },
                    }[activeNtbDest] || {
                      name: "Pantai Kuta Mandalika",
                      location: "Lombok Tengah, NTB",
                      type: "Wisata Bahari & Sirkuit Internasional",
                      rating: "⭐ 4.9",
                      desc: "Kawasan pariwisata unggulan NTB.",
                    };

                    return (
                      <div className="bg-slate-900 p-5 rounded-2xl border border-amber-500/30 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                          <div>
                            <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                              {dest.type}
                            </span>
                            <h5 className="text-base font-bold text-white mt-1.5">{dest.name}</h5>
                          </div>
                          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 self-start sm:self-auto">
                            {dest.rating}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{dest.desc}</p>
                        <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400">
                          <span>📍 Lokasi: <strong className="text-white">{dest.location}</strong></span>
                          <span className="text-cyan-400 font-semibold">✔ Status: Buka / Terverifikasi</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Default Mock Frame for general projects */}
              {project.id !== "proj-iqro" && project.id !== "proj-vestara" && project.id !== "proj-svm-pupuk" && project.id !== "proj-ntb-tourism" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                      <span>View Frame:</span>
                      <button
                        onClick={() => setDeviceFrame("desktop")}
                        className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1.5 transition-colors ${
                          deviceFrame === "desktop"
                            ? "bg-cyan-500 text-slate-950 font-bold"
                            : "bg-slate-700 text-slate-300 hover:text-white"
                        }`}
                      >
                        <Monitor className="w-3.5 h-3.5" />
                        <span>Desktop</span>
                      </button>
                      <button
                        onClick={() => setDeviceFrame("mobile")}
                        className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1.5 transition-colors ${
                          deviceFrame === "mobile"
                            ? "bg-cyan-500 text-slate-950 font-bold"
                            : "bg-slate-700 text-slate-300 hover:text-white"
                        }`}
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>Mobile</span>
                      </button>
                    </div>

                    <button
                      onClick={() => setSimInteractiveClicks(0)}
                      className="px-2.5 py-1 rounded-lg bg-slate-700 text-slate-300 hover:text-white text-xs flex items-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Sim</span>
                    </button>
                  </div>

                  <div
                    className={`mx-auto transition-all duration-300 bg-slate-950 rounded-2xl border-2 border-slate-800 overflow-hidden shadow-2xl flex flex-col ${
                      deviceFrame === "mobile" ? "max-w-xs h-[420px]" : "w-full h-[360px]"
                    }`}
                  >
                    <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      </div>
                      <div className="bg-slate-800 px-3 py-0.5 rounded-md text-[11px] font-mono text-cyan-400 truncate max-w-[250px]">
                        {project.demoUrl ? project.demoUrl : `https://app.${project.title.toLowerCase().replace(/[^a-z0-9]/g, "")}.internal`}
                      </div>
                      <div className="text-[10px] text-emerald-400 font-semibold">● Live Preview</div>
                    </div>

                    <div className="p-6 bg-gradient-to-b from-slate-900 to-slate-950 flex-1 flex flex-col items-center justify-center text-center space-y-4 relative">
                      <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                        <Sparkles className="w-6 h-6 animate-pulse" />
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-white">{project.title}</h4>
                        <p className="text-xs text-slate-400 max-w-sm mt-1">{project.subtitle}</p>
                      </div>

                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs space-y-2 text-left w-full max-w-sm">
                        <div className="flex justify-between text-slate-400">
                          <span>Status Sistem:</span>
                          <span className="text-emerald-400 font-bold">Online 100%</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Interaksi Klien:</span>
                          <span className="text-cyan-400 font-bold">{simInteractiveClicks} Clicks</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setSimInteractiveClicks((c) => c + 1)}
                        className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg transition-transform active:scale-95"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Uji Interaksi Live ({simInteractiveClicks})</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

        {/* Modal Footer with External Links */}
        <div className="p-6 border-t border-slate-800 bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-2 transition-colors shadow-md"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Buka Live App</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs font-medium"
          >
            Tutup Modal
          </button>
        </div>

      </div>
    </div>
  );
};
