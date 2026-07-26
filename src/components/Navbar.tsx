import React, { useState, useEffect } from "react";
import {
  Code2,
  Sliders,
  Menu,
  X,
  Briefcase,
  User,
  Layers,
  Mail,
  Globe,
  Send,
  Lock,
  Unlock,
} from "lucide-react";
import { ProfileData, Language } from "../types";

interface NavbarProps {
  profile: ProfileData;
  lang: Language;
  onLanguageToggle: () => void;
  onOpenEditor: () => void;
  isAdminUnlocked?: boolean;
  onOpenAdminLogin?: () => void;
  onLockAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  lang,
  onLanguageToggle,
  onOpenEditor,
  isAdminUnlocked = false,
  onOpenAdminLogin,
  onLockAdmin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#tentang", label: lang === "id" ? "Tentang" : "About", icon: User },
    { href: "#proyek", label: lang === "id" ? "Proyek" : "Projects", icon: Layers },
    { href: "#keahlian", label: lang === "id" ? "Keahlian" : "Skills", icon: Code2 },
    { href: "#pengalaman", label: lang === "id" ? "Pengalaman" : "Experience", icon: Briefcase },
    { href: "#kontak", label: lang === "id" ? "Kontak" : "Contact", icon: Mail },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo / Profile Photo */}
          <a
            href="#tentang"
            onClick={(e) => scrollToSection(e, "#tentang")}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-all duration-300 border-2 border-cyan-400/60 shrink-0">
              <img
                src={profile.avatarUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                {profile.name}
              </span>
              <span className="block text-xs text-slate-400 font-medium">
                {profile.role.split("&")[0]}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-800/60 p-1.5 rounded-full border border-slate-700/60 backdrop-blur-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/60 rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Action Controls */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Language Switcher */}
            <button
              onClick={onLanguageToggle}
              title={lang === "id" ? "Ganti ke Bahasa Inggris" : "Switch to Indonesian"}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{lang === "id" ? "ID" : "EN"}</span>
            </button>

            {/* Admin Lock/Unlock Trigger */}
            <button
              onClick={isAdminUnlocked ? onLockAdmin : onOpenAdminLogin}
              title={
                isAdminUnlocked
                  ? lang === "id" ? "Kunci Akses Admin (Aktif)" : "Lock Admin Mode (Active)"
                  : lang === "id" ? "Akses Mode Admin Pemilik" : "Owner Admin Access"
              }
              className={`px-2.5 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                isAdminUnlocked
                  ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/20"
                  : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-400 hover:text-slate-200"
              }`}
            >
              {isAdminUnlocked ? (
                <>
                  <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden md:inline">Admin</span>
                </>
              ) : (
                <Lock className="w-3.5 h-3.5 text-slate-400" />
              )}
            </button>

            {/* Customizer / Editor Trigger (Only visible when Admin Unlocked) */}
            {isAdminUnlocked && (
              <button
                onClick={onOpenEditor}
                title={lang === "id" ? "Sesuaikan Profil" : "Customize Portfolio"}
                className="p-2 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 hover:text-white transition-colors"
              >
                <Sliders className="w-4 h-4 text-indigo-400 animate-spin-slow" />
              </button>
            )}

            {/* Contact CTA Button */}
            <a
              href="#kontak"
              onClick={(e) => scrollToSection(e, "#kontak")}
              className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{lang === "id" ? "Rekrut Saya" : "Hire Me"}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 mt-3 shadow-2xl">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="px-4 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-3 text-sm font-medium"
                >
                  <Icon className="w-4 h-4 text-cyan-400" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
          
          {/* Prominent Mobile CTA Button for iPhone/Android */}
          <div className="pt-2 pb-1">
            <a
              href="#kontak"
              onClick={(e) => scrollToSection(e, "#kontak")}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-95 transition-transform"
            >
              <Send className="w-4 h-4" />
              <span>{lang === "id" ? "🚀 Rekrut & Hubungi Saya" : "🚀 Hire & Contact Me"}</span>
            </a>
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={onLanguageToggle}
              className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs flex items-center gap-2"
            >
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>Bahasa: {lang.toUpperCase()}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (isAdminUnlocked && onLockAdmin) onLockAdmin();
                  else if (!isAdminUnlocked && onOpenAdminLogin) onOpenAdminLogin();
                }}
                className={`px-3 py-2 rounded-lg text-xs flex items-center gap-1.5 border ${
                  isAdminUnlocked
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                    : "bg-slate-800 border-slate-700 text-slate-400"
                }`}
              >
                {isAdminUnlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                <span>{isAdminUnlocked ? "Admin Aktif" : "Admin Login"}</span>
              </button>

              {isAdminUnlocked && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEditor();
                  }}
                  className="px-3 py-2 rounded-lg bg-slate-800 text-indigo-400 text-xs flex items-center gap-2 border border-slate-700"
                >
                  <Sliders className="w-4 h-4" />
                  <span>Edit Profil</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
