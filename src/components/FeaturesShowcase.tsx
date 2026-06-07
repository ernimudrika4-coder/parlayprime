import { useApp } from "../context/AppContext";

export default function FeaturesShowcase() {
  const { setCurrentPage } = useApp();

  const features = [
    { id: "live", title: "Live Match Center", desc: "Real-time scores, in-play betting, live odds movement, animated pitch view", icon: "🔴", color: "from-red-500/20 to-orange-500/20 border-red-500/30 hover:border-red-500" },
    { id: "ai", title: "AI Parlay Generator", desc: "AI engine generate parlay optimal sesuai risk level & target odds Anda", icon: "🤖", color: "from-purple-500/20 to-pink-500/20 border-purple-500/30 hover:border-purple-500" },
    { id: "analytics", title: "Advanced Analytics", desc: "Profit timeline, win rate per liga, heatmap, calendar streak — semua chart visual", icon: "📊", color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 hover:border-cyan-500" },
    { id: "achievements", title: "Gamification + XP", desc: "21 achievements, daily challenges, level system, spin wheel, leaderboard reward", icon: "🏆", color: "from-yellow-500/20 to-orange-500/20 border-yellow-500/30 hover:border-yellow-500" },
    { id: "leaderboard", title: "Social Leaderboard", desc: "Follow tipster pro, copy trading, weekly reward pool hingga IDR 5jt!", icon: "🏅", color: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 hover:border-emerald-500" },
    { id: "bankroll", title: "Bankroll Pro Tools", desc: "Kelly Calculator, unit system, profit projection, deposit/loss limits, tax calc", icon: "💎", color: "from-indigo-500/20 to-purple-500/20 border-indigo-500/30 hover:border-indigo-500" },
    { id: "safety", title: "Safety & RG", desc: "Self-exclusion, KYC, reality check, hotline 24/7 — bermain dengan aman", icon: "🛡️", color: "from-pink-500/20 to-rose-500/20 border-pink-500/30 hover:border-pink-500" },
    { id: "chat", title: "AI ParlayBot Chat", desc: "Tanya analisa, minta rekomendasi, hitung Kelly — chat AI 24/7 di pojok kanan", icon: "💬", color: "from-violet-500/20 to-fuchsia-500/20 border-violet-500/30 hover:border-violet-500" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.1),transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold tracking-widest mb-4 animate-pulse">
            ✨ FITUR LENGKAP
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-3">
            Platform Terlengkap di <span className="text-purple-400">Indonesia</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
            8 fitur premium yang membuat ParlayPro tidak tertandingi. Klik untuk menjelajahi.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map(f => (
            <button
              key={f.id}
              onClick={() => f.id === "chat" ? null : setCurrentPage(f.id)}
              className={`text-left bg-gradient-to-br ${f.color} border rounded-2xl p-5 transition hover:scale-105 group cursor-pointer`}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition inline-block">{f.icon}</div>
              <h3 className="text-white font-bold mb-1.5">{f.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              <p className="text-xs text-emerald-400 font-bold mt-3 opacity-0 group-hover:opacity-100 transition">Buka →</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
