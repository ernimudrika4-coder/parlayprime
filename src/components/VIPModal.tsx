import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { TELEGRAM_CHANNEL, TELEGRAM_HANDLE, VIP_BENEFITS, VIP_STATS } from "../config/vip";

export default function VIPModal() {
  const { vipModalOpen, setVipModalOpen, vipModalSource, addNotification } = useApp();
  const [joining, setJoining] = useState(false);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (!vipModalOpen) {
      setJoining(false);
      setCountdown(3);
    }
  }, [vipModalOpen]);

  useEffect(() => {
    if (joining && countdown > 0) {
      const t = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(t);
    }
    if (joining && countdown === 0) {
      // Open Telegram
      window.open(TELEGRAM_CHANNEL, "_blank", "noopener,noreferrer");
      addNotification({
        title: "🚀 Membuka Telegram",
        message: "Channel VIP terbuka di tab baru. Klik JOIN di sana untuk aktivasi.",
        type: "success",
      });
      setTimeout(() => {
        setVipModalOpen(false);
        setJoining(false);
        setCountdown(3);
      }, 1500);
    }
  }, [joining, countdown]);

  if (!vipModalOpen) return null;

  const joinNow = () => {
    setJoining(true);
  };

  const directJoin = () => {
    window.open(TELEGRAM_CHANNEL, "_blank", "noopener,noreferrer");
    addNotification({
      title: "✅ Mengarahkan ke Telegram",
      message: "Tap tombol JOIN/SUBSCRIBE di channel untuk aktivasi VIP",
      type: "success",
    });
    setVipModalOpen(false);
  };

  // Custom message based on source
  const sourceMessages: Record<string, string> = {
    "ai-pro": "🤖 Mau akses AI Deep Analysis Pro?",
    "live-vip": "🔴 Mau lihat Insider Live Tips?",
    "sure-win": "🔥 Mau dapat Sure Win Combo harian?",
    "premium-pick": "🎯 Mau pick premium dari tipster profesional?",
    "default": "👑 Upgrade ke VIP Member Sekarang!",
  };
  const headerMsg = sourceMessages[vipModalSource || "default"];

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 animate-fade-in overflow-y-auto"
      onClick={() => !joining && setVipModalOpen(false)}
    >
      <div
        className="relative w-full max-w-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-3xl blur-2xl opacity-50 animate-pulse"></div>

        <div className="relative bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border-2 border-yellow-500/40 rounded-3xl overflow-hidden shadow-2xl">
          {/* Close */}
          {!joining && (
            <button
              onClick={() => setVipModalOpen(false)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-800/80 backdrop-blur text-slate-300 hover:bg-slate-700 hover:text-white flex items-center justify-center transition"
            >
              ✕
            </button>
          )}

          {/* Joining State */}
          {joining ? (
            <div className="p-12 text-center">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-cyan-400 rounded-full blur-2xl opacity-50 animate-pulse"></div>
                <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-5xl shadow-2xl">
                  ✈️
                </div>
              </div>
              <h3 className="text-3xl font-black text-white mb-2">Mengarahkan ke Telegram...</h3>
              <p className="text-slate-400 mb-6">Channel VIP akan terbuka dalam {countdown} detik</p>
              <div className="text-7xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                {countdown}
              </div>
              <p className="text-xs text-slate-500 mt-6">
                Jika tidak terbuka otomatis,{" "}
                <button onClick={directJoin} className="text-cyan-400 underline">klik di sini</button>
              </p>
            </div>
          ) : (
            <>
              {/* Header with banner */}
              <div className="relative bg-gradient-to-br from-yellow-500/20 via-orange-500/20 to-pink-500/20 px-6 pt-8 pb-6 border-b border-yellow-500/20">
                {/* Crown animation */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 text-3xl animate-bounce">👑</div>

                <div className="text-center">
                  <span className="inline-block text-[10px] font-black tracking-[0.2em] text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 px-3 py-1 rounded-full mb-3 mt-6">
                    🎁 GRATIS • TANPA REGISTRASI
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
                    {headerMsg}
                  </h2>
                  <p className="text-slate-300 text-sm">
                    Join channel Telegram resmi kami,{" "}
                    <span className="text-yellow-400 font-bold">akses VIP langsung aktif!</span>
                  </p>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-4 gap-2 mt-5">
                  <div className="bg-slate-900/60 backdrop-blur rounded-xl p-2 text-center border border-slate-800">
                    <p className="text-lg font-black text-yellow-400">{VIP_STATS.members}</p>
                    <p className="text-[9px] text-slate-400 uppercase">Member</p>
                  </div>
                  <div className="bg-slate-900/60 backdrop-blur rounded-xl p-2 text-center border border-slate-800">
                    <p className="text-lg font-black text-emerald-400">{VIP_STATS.winRate}</p>
                    <p className="text-[9px] text-slate-400 uppercase">Win Rate</p>
                  </div>
                  <div className="bg-slate-900/60 backdrop-blur rounded-xl p-2 text-center border border-slate-800">
                    <p className="text-lg font-black text-cyan-400">{VIP_STATS.avgRoi}</p>
                    <p className="text-[9px] text-slate-400 uppercase">ROI</p>
                  </div>
                  <div className="bg-slate-900/60 backdrop-blur rounded-xl p-2 text-center border border-slate-800">
                    <p className="text-lg font-black text-pink-400">{VIP_STATS.todayPicks}</p>
                    <p className="text-[9px] text-slate-400 uppercase">Pick Hari Ini</p>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="p-6">
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-3 text-center">✨ Yang Akan Anda Dapatkan</p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {VIP_BENEFITS.map((b) => (
                    <div key={b.title} className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 hover:border-yellow-500/30 transition">
                      <div className="flex items-start gap-2">
                        <span className="text-xl shrink-0">{b.icon}</span>
                        <div className="min-w-0">
                          <p className="text-white text-xs font-bold leading-tight">{b.title}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">{b.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  onClick={joinNow}
                  className="w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 hover:from-cyan-400 hover:to-blue-400 text-white font-black py-4 rounded-2xl shadow-2xl shadow-cyan-500/30 transition group relative overflow-hidden"
                >
                  <span className="absolute inset-0 bg-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
                  <span className="relative flex items-center justify-center gap-3 text-lg">
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.13-.05-.18s-.14-.04-.21-.02c-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                    </svg>
                    Join Channel VIP Sekarang
                  </span>
                </button>

                <p className="text-center text-[11px] text-slate-500 mt-3">
                  📲 Akan terbuka di Telegram • {TELEGRAM_HANDLE}
                </p>

                {/* Trust badges */}
                <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-slate-800">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <span className="text-emerald-400">✓</span> 100% Gratis
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <span className="text-emerald-400">✓</span> Tanpa Daftar
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <span className="text-emerald-400">✓</span> Aktivasi Instan
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
