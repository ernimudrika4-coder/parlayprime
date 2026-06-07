import { useMemo, useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

export default function Hero() {
  const { selections, user, setCurrentPage, setAuthModalOpen, setAuthMode, openVipModal } = useApp();
  const odds = useMemo(() => selections.reduce((a, s) => a * s.odds, 1), [selections]);
  const [liveOdds, setLiveOdds] = useState(2.25);

  // Simulate live odds changes
  useEffect(() => {
    const i = setInterval(() => {
      setLiveOdds((prev) => Math.max(1.5, Math.min(3.5, prev + (Math.random() - 0.5) * 0.1)));
    }, 2500);
    return () => clearInterval(i);
  }, []);

  return (
    <section className="relative overflow-hidden pt-24 pb-20 bg-slate-950">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              LIVE ODDS • AI-POWERED ANALYSIS
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 text-white">
              Analisis Parlay<br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Seperti Profesional
              </span>
            </h1>

            <p className="text-base md:text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
              Platform analisis parlay bola paling akurat di Indonesia. Data real-time, prediksi AI, dan
              strategi bankroll untuk memaksimalkan profit Anda.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => setCurrentPage("ai")}
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 hover:scale-105 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-purple-500/30 transition flex items-center gap-2"
              >
                🤖 Generate Parlay AI
              </button>
              <button
                onClick={() => setCurrentPage("live")}
                className="bg-gradient-to-r from-red-500 to-orange-500 hover:scale-105 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-red-500/30 transition flex items-center gap-2"
              >
                🔴 Live Center
              </button>
              <button
                onClick={() => setCurrentPage("parlay")}
                className="bg-slate-800/80 hover:bg-slate-700 text-white font-bold px-5 py-3.5 rounded-xl border border-slate-700 transition flex items-center gap-2"
              >
                🎯 Parlay Builder
              </button>
              <button
                onClick={() => openVipModal("hero")}
                className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 hover:from-yellow-500/30 hover:to-orange-500/30 text-yellow-400 font-bold px-5 py-3.5 rounded-xl border border-yellow-500/40 transition flex items-center gap-2"
              >
                👑 Join VIP Telegram
              </button>
              {!user && (
                <button
                  onClick={() => { setAuthMode("register"); setAuthModalOpen(true); }}
                  className="bg-slate-800/80 hover:bg-slate-700 text-emerald-400 font-bold px-5 py-3.5 rounded-xl border border-slate-700 transition flex items-center gap-2"
                >
                  🎁 Bonus 100k
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="text-3xl font-black text-emerald-400">87%</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Win Rate</p>
              </div>
              <div>
                <p className="text-3xl font-black text-cyan-400">10K+</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Laga Dianalisis</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">+32%</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">ROI Bulanan</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl shadow-emerald-500/10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                </div>
                <p className="text-xs text-slate-500 font-mono">parlaypro.live/dashboard</p>
              </div>

              <div className="space-y-3">
                <div className="bg-slate-950/80 border border-emerald-500/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-emerald-400 font-bold">⚡ LIVE PARLAY ODDS</span>
                    <span className="text-xs text-slate-500">3 leg</span>
                  </div>
                  <p className="text-white font-bold text-sm mb-3">
                    Bayern + BTTS + Over 2.5
                  </p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-slate-500">ODDS</p>
                      <p className="text-2xl font-black text-emerald-400 tabular-nums">{liveOdds.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-500">STAKE</p>
                      <p className="text-sm text-white">IDR 150,000</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-500">POTENSI</p>
                      <p className="text-lg font-bold text-cyan-400">+{Math.round(150 * liveOdds)}k</p>
                    </div>
                  </div>
                </div>

                {selections.length > 0 && (
                  <button
                    onClick={() => setCurrentPage("parlay")}
                    className="w-full bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/40 rounded-xl p-4 text-left transition"
                  >
                    <p className="text-xs text-cyan-400 font-bold mb-1">
                      🎟️ PARLAY AKTIF ANDA ({selections.length} pilihan)
                    </p>
                    <p className="text-2xl font-black text-cyan-400">{odds.toFixed(2)}x</p>
                    <p className="text-xs text-slate-400">Lanjutkan ke builder →</p>
                  </button>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3">
                    <p className="text-[10px] text-slate-500 uppercase">ROI Mingguan</p>
                    <p className="text-xl font-bold text-emerald-400">+18.7%</p>
                    <div className="h-1 bg-slate-800 rounded mt-2 overflow-hidden">
                      <div className="h-full w-3/4 bg-emerald-500"></div>
                    </div>
                  </div>
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3">
                    <p className="text-[10px] text-slate-500 uppercase">Streak</p>
                    <p className="text-xl font-bold text-yellow-400">7 🔥</p>
                    <div className="flex gap-0.5 mt-2">
                      {[1,2,3,4,5,6,7].map(i => (
                        <div key={i} className="flex-1 h-1 bg-yellow-500 rounded"></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-4 shadow-xl rotate-6 hidden md:block">
              <p className="text-[10px] text-white/80 font-bold">TIP OF THE DAY</p>
              <p className="text-white font-black">Combo 3-Leg ⚽</p>
              <p className="text-white text-xs">+312% profit</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
