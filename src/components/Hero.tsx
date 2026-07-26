import React from "react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  CheckCircle2,
  Instagram,
  Terminal,
  GraduationCap,
  Phone,
  Camera,
  Sliders,
} from "lucide-react";
import { ProfileData, Language } from "../types";

interface HeroProps {
  profile: ProfileData;
  lang: Language;
  onDownloadResume: () => void;
  onUpdateAvatar?: (url: string) => void;
  onOpenEditor?: () => void;
  isAdminUnlocked?: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  lang,
  onDownloadResume,
  onUpdateAvatar,
  onOpenEditor,
  isAdminUnlocked = false,
}) => {
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result && onUpdateAvatar) {
          onUpdateAvatar(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };
  const techPills = [
    "HTML5 & CSS3",
    "PHP",
    "Python",
    "JavaScript",
    "React & TypeScript",
    "Tailwind CSS",
    "MySQL",
    "Linux / Red Hat",
    "Machine Learning (SVM)",
    "Git & GitHub",
  ];

  return (
    <section id="tentang" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-600/20 via-blue-600/15 to-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Main Hero Copy & Actions (Col 7) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Executive Status Badge (Clean, Non-AI, Non-Pulsing) */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 text-xs font-bold shadow-md">
              <Terminal className="w-3.5 h-3.5 text-blue-400" />
              <span>{lang === "id" ? "S1 Teknologi Informasi" : "B.Sc. Information Technology"}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                {lang === "id" ? "Halo, Saya " : "Hello, I'm "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  {profile.name}
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-300 flex items-center justify-center lg:justify-start gap-2">
                <Terminal className="w-6 h-6 text-cyan-400 hidden sm:inline-block" />
                <span>{profile.role}</span>
              </p>
            </div>

            {/* Tagline & Bio */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              {profile.tagline}
            </p>

            {/* Location & Quick Credentials */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-semibold text-slate-300 pt-1">
              <span className="flex items-center gap-1.5 bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-700/80 shadow-sm">
                <GraduationCap className="w-4 h-4 text-blue-400" />
                <span>Universitas Bumigora — S1 TI (ITGDMS)</span>
              </span>
              <span className="flex items-center gap-1.5 bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-700/80 shadow-sm">
                <MapPin className="w-4 h-4 text-rose-400" />
                <span>{profile.location}</span>
              </span>
            </div>

            {/* Interactive Hero Action Buttons (Clean 2-button layout) */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-3">
              <a
                href="#proyek"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all active:scale-95 sm:hover:scale-[1.02]"
              >
                <span>{lang === "id" ? "Lihat Proyek Portofolio" : "Explore Projects"}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#kontak"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 sm:hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>{lang === "id" ? "Hubungi & Rekrut Saya" : "Hire & Contact Me"}</span>
              </a>
            </div>

            {/* Tech Stack Pills Marquee / Grid */}
            <div className="pt-5 border-t border-slate-800/80">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                {lang === "id" ? "Keahlian & Teknologi Utama:" : "Core Tech Stack:"}
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
                {techPills.slice(0, 8).map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-600 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Card & Visual Frame (Col 5) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative group w-full max-w-md">
              {/* Professional Executive Dark Aura (Non-AI, Clean Slate Shadow) */}
              <div className="absolute -inset-0.5 bg-slate-800 rounded-3xl blur-sm opacity-60 group-hover:opacity-100 transition duration-300" />

              {/* Card Container with Professional Tilt & Hover Lift */}
              <div className="relative bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-3xl p-6 shadow-2xl space-y-5 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-blue-500/10 group-hover:border-slate-600">

                {/* Admin Management Toolbar (Only shown when Admin Mode is Unlocked) */}
                {isAdminUnlocked && (
                  <div className="bg-blue-950/60 border border-blue-500/50 rounded-2xl p-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs shadow-inner">
                    <span className="text-blue-300 font-bold flex items-center gap-1.5">
                      <Sliders className="w-4 h-4 text-blue-400" />
                      <span>Mode Admin Aktif</span>
                    </span>
                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      {onOpenEditor && (
                        <button
                          type="button"
                          onClick={onOpenEditor}
                          className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded-xl shadow transition-all flex items-center gap-1 text-[11px]"
                          title="Edit Biodata & Profil"
                        >
                          <Sliders className="w-3 h-3" />
                          <span>Edit Biodata</span>
                        </button>
                      )}
                      <label className="bg-slate-800 hover:bg-slate-700 text-blue-300 hover:text-white font-bold px-3 py-1.5 rounded-xl border border-slate-600 cursor-pointer transition-all flex items-center gap-1 text-[11px]">
                        <Camera className="w-3 h-3" />
                        <span>Ganti Foto</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                )}

                {/* Avatar Visual Box - aspect-[4/5] portrait ratio so full face & suit are clearly visible without cropping */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-950 border-2 border-slate-700/80 group-hover:border-slate-600 transition-all duration-500 flex items-center justify-center group/photo shadow-inner">
                  <img
                    src={profile.avatarUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"}
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover/photo:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent opacity-60" />
                </div>

                {/* Bottom Avatar Info Box - Positioned cleanly BELOW the photo so 100% of your face is visible! */}
                <div className="bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-700/80 group-hover:border-slate-600 text-left shadow-xl transition-all duration-300">
                  <div className="flex items-center gap-2">
                    <p className="text-white font-extrabold text-lg tracking-tight">{profile.name}</p>
                    <span className="text-blue-400" title="Verified IT Professional">
                      <CheckCircle2 className="w-4 h-4 font-bold fill-blue-500/20" />
                    </span>
                  </div>
                  <p className="text-slate-300 text-xs font-bold flex items-center gap-1.5 mt-1">
                    <GraduationCap className="w-4 h-4 text-blue-400" />
                    <span>S1 TI (ITGDMS) — IPK 3,66/4,00</span>
                  </p>
                </div>

                {/* Quick Social & Direct Contact Links */}
                <div className="flex items-center justify-between gap-2.5 pt-1">
                  <a
                    href={profile.instagram || "https://www.instagram.com/mzarilakbar/"}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-rose-400 hover:text-white transition-colors flex items-center justify-center flex-1"
                    title="Instagram Profile"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-blue-400 hover:text-white transition-colors flex items-center justify-center flex-1"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors flex items-center justify-center flex-1"
                    title="GitHub Profile"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-400 hover:text-white transition-colors flex items-center justify-center flex-1"
                    title="Email Direct"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
