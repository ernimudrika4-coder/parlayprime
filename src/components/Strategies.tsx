export default function Strategies() {
  const strategies = [
    {
      icon: "📈",
      title: "Value Betting",
      desc: "Identifikasi odds yang lebih tinggi dari probabilitas sebenarnya. Gunakan kalkulator implied probability untuk menemukan edge Anda.",
      color: "emerald",
      stats: "+15% ROI",
    },
    {
      icon: "🎯",
      title: "Correlated Parlay",
      desc: "Gabungkan pasar yang saling berkorelasi (misal: Man City menang + Over 2.5). Saling menguatkan probabilitas menang.",
      color: "cyan",
      stats: "+22% Edge",
    },
    {
      icon: "🛡️",
      title: "Bankroll Management",
      desc: "Maksimal 2-5% dari bankroll per taruhan. Lindungi modal dari bad run dengan strategi flat-betting atau Kelly Criterion.",
      color: "yellow",
      stats: "0% Risk Ruin",
    },
    {
      icon: "🧠",
      title: "Data-Driven Picks",
      desc: "Jangan ikut tim favorit. Analisis xG, possession, shots on target, dan head-to-head 10 pertandingan terakhir.",
      color: "purple",
      stats: "87% Akurasi",
    },
    {
      icon: "⚡",
      title: "Line Shopping",
      desc: "Bandingkan odds dari minimal 3 bookmaker berbeda. Perbedaan kecil odds berarti besar di jangka panjang.",
      color: "orange",
      stats: "+8% Profit",
    },
    {
      icon: "🎰",
      title: "Hedging Strategy",
      desc: "Lindungi parlay besar dengan taruhan kontra di leg terakhir. Kunci profit tanpa bergantung pada satu hasil akhir.",
      color: "red",
      stats: "Lock Profit",
    },
  ];

  const colorMap: Record<string, string> = {
    emerald: "from-emerald-500/20 to-emerald-900/10 border-emerald-500/30 text-emerald-400",
    cyan: "from-cyan-500/20 to-cyan-900/10 border-cyan-500/30 text-cyan-400",
    yellow: "from-yellow-500/20 to-yellow-900/10 border-yellow-500/30 text-yellow-400",
    purple: "from-purple-500/20 to-purple-900/10 border-purple-500/30 text-purple-400",
    orange: "from-orange-500/20 to-orange-900/10 border-orange-500/30 text-orange-400",
    red: "from-red-500/20 to-red-900/10 border-red-500/30 text-red-400",
  };

  return (
    <section id="strategies" className="py-20 bg-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.1),transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-semibold tracking-widest mb-4">
            PRO STRATEGIES
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Strategi <span className="text-yellow-400">Rahasia</span> Professional Bettor
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Metode teruji yang digunakan oleh bettor profesional untuk menjaga profit konsisten dalam jangka panjang.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {strategies.map((s) => (
            <div
              key={s.title}
              className={`relative bg-gradient-to-br ${colorMap[s.color]} border rounded-2xl p-6 hover:scale-105 transition`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl">{s.icon}</div>
                <span className={`text-xs font-bold bg-slate-950/60 px-2.5 py-1 rounded-full ${colorMap[s.color].split(" ").pop()}`}>
                  {s.stats}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
