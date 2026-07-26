import React, { useState } from "react";
import {
  Code2,
  Cpu,
  Database,
  Terminal,
  Search,
  CheckCircle2,
  Layers,
  HelpCircle,
  X,
} from "lucide-react";
import { SkillCategory, Language } from "../types";

interface SkillsSectionProps {
  categories: SkillCategory[];
  lang: Language;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  categories,
  lang,
}) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);
  const [skillSearch, setSkillSearch] = useState<string>("");
  const [activeQuizSkill, setActiveQuizSkill] = useState<any | null>(null);

  const currentCategory = categories[activeCategoryIndex] || categories[0];

  const filteredSkills = currentCategory.skills.filter((sk) =>
    sk.name.toLowerCase().includes(skillSearch.toLowerCase()) ||
    sk.description.toLowerCase().includes(skillSearch.toLowerCase())
  );

  return (
    <section id="keahlian" className="py-20 relative bg-slate-900/60 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>{lang === "id" ? "Keahlian & Spesialisasi" : "Skills & Proficiency"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight px-2 leading-snug">
            {lang === "id" ? "Teknologi & Arsitektur Utama" : "Core Technologies & Stack"}
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 px-4 max-w-xl mx-auto leading-relaxed">
            {lang === "id"
              ? "Tingkat penguasaan instrumen pengembangan perangkat lunak modern berdasarkan pengalaman proyek nyata."
              : "Technical proficiency metrics derived from hands-on industrial production software building."}
          </p>
        </div>

        {/* Category Switcher Tabs (Unified Segmented Pill Container for Neatness) */}
        <div className="flex justify-center mb-10 px-2">
          <div className="inline-flex flex-col sm:flex-row p-1.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-xl max-w-full overflow-hidden w-full sm:w-auto gap-1.5">
            {categories.map((cat, idx) => (
              <button
                key={cat.title}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 text-center w-full sm:w-auto ${
                  activeCategoryIndex === idx
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 font-extrabold scale-[1.02]"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Cpu className={`w-4 h-4 shrink-0 ${activeCategoryIndex === idx ? "text-white" : "text-blue-400"}`} />
                <span className="truncate">{cat.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Skill Search Filter */}
        <div className="max-w-md mx-auto mb-8 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={skillSearch}
            onChange={(e) => setSkillSearch(e.target.value)}
            placeholder={lang === "id" ? "Filter keahlian (misal: React, Tailwind, MySQL)..." : "Filter skills..."}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {filteredSkills.map((sk) => (
            <div
              key={sk.name}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-xl space-y-3 transition-all hover:scale-[1.01]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <span>{sk.name}</span>
                  </h3>
                  <span className="text-[11px] font-medium text-slate-400">{sk.years} pengalaman</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-black text-cyan-400">{sk.level}%</span>
                  <button
                    onClick={() => setActiveQuizSkill(sk)}
                    className="block text-[10px] text-blue-400 hover:underline mt-0.5"
                  >
                    Rincian Kunci
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-700/50">
                <div
                  className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 h-full rounded-full transition-all duration-1000 shadow-sm"
                  style={{ width: `${sk.level}%` }}
                />
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                {sk.description}
              </p>
            </div>
          ))}
        </div>

        {/* Skill Detail Modal */}
        {activeQuizSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-base font-bold text-white">{activeQuizSkill.name}</h3>
                </div>
                <button
                  onClick={() => setActiveQuizSkill(null)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700 flex justify-between">
                  <span className="text-slate-400">Tingkat Penguasaan:</span>
                  <span className="text-cyan-400 font-bold">{activeQuizSkill.level}%</span>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700 flex justify-between">
                  <span className="text-slate-400">Durasi Pengalaman:</span>
                  <span className="text-white font-bold">{activeQuizSkill.years}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-semibold">Cakupan Kemampuan:</span>
                  <p className="text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800">
                    {activeQuizSkill.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setActiveQuizSkill(null)}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
                >
                  Selesai
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
