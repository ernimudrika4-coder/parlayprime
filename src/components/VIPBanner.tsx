import { useApp } from "../context/AppContext";

export default function VIPBanner() {
  const { openVipModal } = useApp();

  return (
    <section className="py-12 bg-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-pink-500/10 border-2 border-yellow-500/30 rounded-3xl p-6 md:p-10 backdrop-blur">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-3xl animate-bounce">👑</span>
                <span className="inline-block text-[10px] font-black tracking-[0.2em] text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 px-3 py-1 rounded-full">
                  EXCLUSIVE VIP CHANNEL
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white mb-3 leading-tight">
                Join VIP Channel<br />
                <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent">
                  100% Gratis Tanpa Daftar
                </span>
              </h2>
              <p className="text-slate-300 mb-6 text-sm md:text-base">
                Akses langsung ke <strong className="text-yellow-400">12,547 member premium</strong>,
                dapatkan picks harian dari analyst profesional dengan win rate <strong className="text-emerald-400">87%</strong> di channel Telegram resmi kami.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { icon: "🎯", text: "5 Premium Picks Harian" },
                  { icon: "🔥", text: "Sure Win Combo" },
                  { icon: "⚡", text: "Live Insider Tips" },
                  { icon: "💎", text: "VIP Tournament" },
                ].map((b) => (
                  <div key={b.text} className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 rounded-lg p-2.5">
                    <span className="text-xl">{b.icon}</span>
                    <span className="text-xs text-white font-semibold">{b.text}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => openVipModal("banner")}
                className="group bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 hover:from-cyan-400 hover:to-blue-400 text-white font-black px-8 py-4 rounded-2xl shadow-2xl shadow-cyan-500/30 transition flex items-center gap-3 text-base relative overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
                <svg className="relative w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.13-.05-.18s-.14-.04-.21-.02c-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                </svg>
                <span className="relative">Join Telegram VIP — Gratis</span>
                <span className="relative">→</span>
              </button>
              <p className="text-xs text-slate-500 mt-3 flex items-center gap-3">
                <span><span className="text-emerald-400">●</span> Online sekarang</span>
                <span>•</span>
                <span>Aktivasi instan</span>
                <span>•</span>
                <span>Tanpa biaya</span>
              </p>
            </div>

            {/* Right: Mock Telegram Preview */}
            <div className="relative">
              <div className="bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
                {/* Telegram header */}
                <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl backdrop-blur">⚽</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-sm truncate">Perseus Intelligence VIP</p>
                    <p className="text-cyan-100 text-[10px] flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                      12,547 members • online
                    </p>
                  </div>
                  <div className="text-white/80 text-lg">⋮</div>
                </div>

                {/* Chat messages */}
                <div className="p-3 space-y-2 bg-[#0e1621] max-h-72 overflow-hidden">
                  <div className="flex gap-2">
                    <div className="w-7 h-7 rounded-full bg-yellow-500 flex items-center justify-center text-xs">👑</div>
                    <div className="bg-[#182533] rounded-2xl rounded-tl-sm p-2 max-w-[80%]">
                      <p className="text-yellow-400 text-[10px] font-bold">Admin Analyst</p>
                      <p className="text-white text-xs">🔥 <strong>SURE WIN HARI INI</strong></p>
                      <p className="text-slate-300 text-[11px] mt-1">Bayern -1.5 @ 2.25 ✅<br/>Man City Win @ 1.85 ✅<br/>PSG -2 @ 2.30 ✅</p>
                      <p className="text-emerald-400 text-[10px] mt-1 font-bold">Total odds: 9.58x</p>
                      <p className="text-slate-500 text-[9px] mt-1">10:24</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-7 h-7 rounded-full bg-purple-500 flex items-center justify-center text-xs">🤖</div>
                    <div className="bg-[#182533] rounded-2xl rounded-tl-sm p-2 max-w-[80%]">
                      <p className="text-purple-400 text-[10px] font-bold">AI Bot</p>
                      <p className="text-white text-xs">📊 Match Analysis: Real Madrid vs Barca</p>
                      <p className="text-slate-300 text-[11px] mt-1">xG: 2.8 - 2.1 | BTTS 91% | O2.5 88%</p>
                      <p className="text-cyan-400 text-[10px] mt-1 font-bold">→ Pick: BTTS + O2.5</p>
                      <p className="text-slate-500 text-[9px] mt-1">10:30</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-xs">✅</div>
                    <div className="bg-[#182533] rounded-2xl rounded-tl-sm p-2 max-w-[80%]">
                      <p className="text-emerald-400 text-[10px] font-bold">Live Update</p>
                      <p className="text-white text-xs">⚽ GOAL! Bayern 2-0 Dortmund (67')</p>
                      <p className="text-emerald-400 text-[10px] mt-1 font-bold">Pick kemarin: WIN ✓ +IDR 4.5jt</p>
                      <p className="text-slate-500 text-[9px] mt-1">just now</p>
                    </div>
                  </div>
                </div>

                {/* Input area mock */}
                <div className="p-3 bg-[#17212b] border-t border-slate-800 flex items-center gap-2">
                  <button onClick={() => openVipModal("preview")} className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-white font-bold text-sm py-2 rounded-full transition">
                    🚀 JOIN CHANNEL
                  </button>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-3 shadow-xl rotate-6 hidden md:block">
                <p className="text-[10px] text-white/80 font-bold">TODAY'S</p>
                <p className="text-white font-black text-sm">5 PICKS</p>
                <p className="text-white text-xs">avg odds 3.2x</p>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-3 shadow-xl -rotate-6 hidden md:block">
                <p className="text-[10px] text-white/80 font-bold">WIN RATE</p>
                <p className="text-white font-black text-xl">87%</p>
                <p className="text-white text-xs">last 30 days</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
