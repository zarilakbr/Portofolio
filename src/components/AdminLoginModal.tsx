import React, { useState } from "react";
import { Lock, KeyRound, CheckCircle2, AlertCircle, X, ShieldCheck } from "lucide-react";
import { Language } from "../types";

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlock: () => void;
  lang: Language;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onUnlock,
  lang,
}) => {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default PIN: 2404 (dapat diubah sesuai keinginan pemilik)
    if (pin.trim() === "2404") {
      setError(false);
      setSuccess(true);
      setTimeout(() => {
        onUnlock();
        setSuccess(false);
        setPin("");
        onClose();
      }, 1000);
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-inner">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              {lang === "id" ? "Verifikasi Mode Admin" : "Admin Mode Verification"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "id"
                ? "Khusus Pemilik Portofolio (Muhamad Zaril Akbar)"
                : "Portfolio Owner Exclusive Access"}
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-300 mb-6 bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/60 leading-relaxed">
          {lang === "id"
            ? "Masukkan PIN keamanan untuk mengaktifkan fitur penambahan proyek dan pengeditan profil. Pengunjung umum tidak dapat mengedit portofolio ini."
            : "Enter security PIN to enable project management and profile editing features. Public visitors cannot edit this portfolio."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
              {lang === "id" ? "PIN Keamanan (4 Angka)" : "Security PIN (4 Digits)"}
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                maxLength={10}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError(false);
                }}
                placeholder="••••"
                autoFocus
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-600 text-center tracking-widest text-lg font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-rose-400 text-xs bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>
                {lang === "id"
                  ? "PIN salah! Hanya pemilik asli yang memiliki izin akses."
                  : "Invalid PIN! Only the owner has permission to edit."}
              </span>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 text-emerald-400 text-xs bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {lang === "id"
                  ? "PIN Benar! Mode Admin aktif. Membuka akses edit..."
                  : "PIN Verified! Admin mode enabled. Unlocking..."}
              </span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
            >
              {lang === "id" ? "Batal" : "Cancel"}
            </button>
            <button
              type="submit"
              disabled={success}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-50"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{lang === "id" ? "Buka Akses Admin" : "Unlock Admin"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
