import React, { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  DollarSign,
  AlertCircle,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { ProfileData, Language } from "../types";

interface ContactSectionProps {
  profile: ProfileData;
  lang: Language;
  prefilledMessage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  lang,
  prefilledMessage = "",
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Lowongan Kerja Full-Time");
  const [budget, setBudget] = useState("Diskusi Awal");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [prefilledMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setErrorMessage("Nama, Email, dan Pesan wajib diisi.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setSubmittedMessage(null);

    try {
      // Send directly to owner email via FormSubmit AJAX service
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          _subject: `[Portofolio Rekrutmen] ${subject} - dari ${name}`,
          _replyto: email,
          Subjek: subject,
          Anggaran: budget,
          Pesan: message,
        }),
      });

      if (!response.ok) {
        throw new Error("FormSubmit response not ok");
      }

      setSubmittedMessage(
        "Pesan berhasil terkirim langsung ke email utama saya (zaril2404@gmail.com)! Saya akan merespon segera."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch (err: any) {
      // Fallback for offline or CORS blockers: Save locally and suggest mailto
      const existing = JSON.parse(localStorage.getItem("contact_messages") || "[]");
      existing.push({ id: Date.now(), name, email, subject, budget, message, date: new Date().toISOString() });
      localStorage.setItem("contact_messages", JSON.stringify(existing));

      setSubmittedMessage(
        "Pesan direkam di sistem! Agar langsung masuk ke kotak masuk email saya, silakan klik tombol 'Kirim via Email App' di bawah."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDirectEmail = () => {
    const mailSubject = encodeURIComponent(`[Rekrutmen / Kerja Sama] ${subject} - ${name || "Pengunjung"}`);
    const mailBody = encodeURIComponent(
      `Halo Muhamad Zaril Akbar,\n\n` +
      `Saya tertarik untuk merekrut atau berdiskusi proyek dengan Anda.\n\n` +
      `Detail:\n` +
      `- Nama: ${name || "-"}\n` +
      `- Email: ${email || "-"}\n` +
      `- Kategori: ${subject}\n` +
      `- Estimasi Anggaran: ${budget}\n\n` +
      `Pesan:\n${message || "Mohon info lebih lanjut untuk peluang kerjasama atau lowongan."}\n`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleDirectWA = () => {
    const waPhone = profile.phone.replace(/[^0-9]/g, "").replace(/^0/, "62");
    const waText = encodeURIComponent(
      `Halo Muhamad Zaril Akbar, saya ${name || "tertarik merekrut / bekerjasama"}.\n\n` +
      `Subjek: ${subject}\n` +
      `Pesan: ${message || "Ingin berdiskusi lebih lanjut mengenai peluang karir/proyek portofolio."}`
    );
    window.open(`https://wa.me/${waPhone}?text=${waText}`, "_blank");
  };

  return (
    <section id="kontak" className="py-20 relative bg-slate-950 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>{lang === "id" ? "Mari Bekerjasama" : "Let's Connect"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Hubungi atau Rekrut Saya
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Punya penawaran lowongan kerja, ide proyek menarik, atau konsultasi arsitektur perangkat lunak? Pesan Anda akan langsung masuk ke email saya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          {/* Direct Info Card (Col 5) */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
              Informasi Kontak Langsung
            </h3>

            <div className="space-y-4 text-xs">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 bg-slate-800/60 hover:bg-slate-800 p-3.5 rounded-2xl border border-slate-700/70 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Email Utama (Langsung Masuk):</span>
                  <span className="text-white font-bold text-sm">{profile.email}</span>
                </div>
              </a>

              <a
                href={`tel:${profile.phone}`}
                className="flex items-center gap-3 bg-slate-800/60 hover:bg-slate-800 p-3.5 rounded-2xl border border-slate-700/70 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-slate-950 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Telepon / WhatsApp:</span>
                  <span className="text-white font-bold text-sm">{profile.phone}</span>
                </div>
              </a>

              <div className="flex items-center gap-3 bg-slate-800/60 p-3.5 rounded-2xl border border-slate-700/70">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Domisili & Lokasi:</span>
                  <span className="text-white font-bold">{profile.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-slate-800/60 p-3.5 rounded-2xl border border-slate-700/70">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Waktu Respon:</span>
                  <span className="text-emerald-400 font-bold">1 - 24 Jam (Hari Kerja)</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-slate-400 font-medium text-xs block">
                🔴 Status Ketersediaan Saat Ini:
              </span>
              <p className="text-white font-bold text-xs flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>{profile.availability}</span>
              </p>
            </div>
          </div>

          {/* Interactive Form Card (Col 7) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">
                Kirim Pesan Langsung
              </h3>
              <span className="text-[11px] text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20 font-medium">
                ✨ Terhubung ke Email Anda
              </span>
            </div>

            {submittedMessage && (
              <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{submittedMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Nama Lengkap *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="misal: HR Manager / Rekrutmen"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Alamat Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Kategori Subjek</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Lowongan Kerja Full-Time">Penawaran Karir / Lowongan Full-Time</option>
                    <option value="Proyek Freelance">Kerjasama Proyek / Freelance</option>
                    <option value="Konsultasi IT">Konsultasi IT / Arsitektur Perangkat Lunak</option>
                    <option value="Diskusi Lainnya">Diskusi Umum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Estimasi Anggaran / Gaji</label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Diskusi Awal">Belum Ditentukan / Sesuai Standar</option>
                    <option value="<$1,000">&lt; Rp 5.000.000 (Proyek Kecil)</option>
                    <option value="$1,000 - $3,000">Rp 5.000.000 - Rp 15.000.000 (Menengah / Standar)</option>
                    <option value=">$3,000">&gt; Rp 15.000.000 (Skala Enterprise / Perusahaan)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Detail Pesan / Ringkasan Tawaran *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan tawaran lowongan kerja, gambaran proyek, atau pertanyaan Anda untuk Zaril..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                    <span>Mengirim ke Email Zaril...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan ke Email Sekarang</span>
                  </>
                )}
              </button>
            </form>

            {/* Instant Direct Action Buttons */}
            <div className="pt-4 border-t border-slate-800/80">
              <p className="text-[11px] text-slate-400 mb-2.5 text-center">
                Atau kirim langsung menggunakan aplikasi favorit Anda (pre-filled):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDirectEmail}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors group"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span>Kirim via Email App (Gmail/Outlook)</span>
                </button>

                <button
                  type="button"
                  onClick={handleDirectWA}
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors group"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span>Kirim via WhatsApp Langsung</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
