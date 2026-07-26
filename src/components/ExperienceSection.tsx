import React, { useState } from "react";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  FileText,
  Download,
  X,
  Building2,
} from "lucide-react";
import { Experience, ProfileData, Language } from "../types";

interface ExperienceSectionProps {
  experiences: Experience[];
  profile: ProfileData;
  lang: Language;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  experiences,
  profile,
  lang,
}) => {
  const [showCVPreview, setShowCVPreview] = useState(false);

  return (
    <section id="pengalaman" className="py-20 relative bg-slate-950/60 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{lang === "id" ? "Rekam Jejak Karir" : "Career History"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {lang === "id" ? "Pengalaman Kerja Profesional" : "Work Experience"}
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              {lang === "id"
                ? "Pengalaman memimpin rekayasa lunak, berkolaborasi dalam tim lintas fungsi, dan mengeksekusi proyek bernilai tinggi."
                : "Professional engineering journey building high-impact software products."}
            </p>
          </div>

          <button
            onClick={() => setShowCVPreview(true)}
            className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-emerald-400 hover:text-white text-xs font-semibold flex items-center gap-2 transition-all hover:scale-105"
          >
            <FileText className="w-4 h-4 text-emerald-400" />
            <span>{lang === "id" ? "Pratinjau CV / Resume" : "Preview CV"}</span>
          </button>
        </div>

        {/* Timeline Stack */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-10">
          {experiences.map((exp, idx) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Node Point */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-slate-900 border-2 border-cyan-400 group-hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20" />

              <div className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-3xl p-6 shadow-xl space-y-4 transition-all">
                {/* Header Info */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <span>{exp.role}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-cyan-400 text-[10px] font-semibold border border-slate-700">
                        {exp.type}
                      </span>
                    </h3>
                    <p className="text-sm font-semibold text-cyan-400 flex items-center gap-1.5 mt-0.5">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="text-xs text-slate-400 space-y-1 text-right">
                    <span className="flex items-center gap-1 bg-slate-800 px-3 py-1 rounded-lg border border-slate-700">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {exp.description}
                </p>

                {/* Achievements Bullet List */}
                <div className="space-y-2 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
                  <h4 className="text-[11px] font-bold uppercase text-slate-400 tracking-wider">
                    {lang === "id" ? "Kontribusi Utama:" : "Key Contributions:"}
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Used */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.skillsUsed.map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 text-[11px] font-medium text-slate-300 border border-slate-700/60"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CV Preview Modal */}
        {showCVPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 max-h-[85vh] overflow-y-auto">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Curriculum Vitae — {profile.name}</h3>
                  <p className="text-xs text-slate-400">{profile.role}</p>
                </div>
                <button
                  onClick={() => setShowCVPreview(false)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* CV Document Layout Mockup */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-slate-300 text-xs space-y-4 font-sans">
                <div className="border-b border-slate-800 pb-3">
                  <h4 className="text-base font-bold text-white">{profile.name}</h4>
                  <p className="text-cyan-400 font-semibold">{profile.role}</p>
                  <p className="text-slate-400 mt-1">{profile.email} | {profile.phone} | {profile.location}</p>
                </div>

                <div>
                  <h5 className="font-bold text-white uppercase text-[11px] mb-1">Ringkasan Eksekutif</h5>
                  <p className="text-slate-400 leading-relaxed">{profile.bio}</p>
                </div>

                <div>
                  <h5 className="font-bold text-white uppercase text-[11px] mb-2">Riwayat Pekerjaan</h5>
                  <div className="space-y-3">
                    {experiences.map((e) => (
                      <div key={e.id} className="border-l-2 border-cyan-500/40 pl-3">
                        <p className="font-bold text-white">{e.role} — <span className="text-cyan-400">{e.company}</span></p>
                        <p className="text-[10px] text-slate-500 mb-1">{e.period} ({e.location})</p>
                        <p className="text-slate-400">{e.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setShowCVPreview(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs"
                >
                  Tutup
                </button>
                <a
                  href={`mailto:${profile.email}?subject=Permintaan CV Lengkap`}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh Dokumen PDF</span>
                </a>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
