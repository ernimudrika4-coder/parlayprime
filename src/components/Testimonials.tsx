import { useApp } from "../context/AppContext";

export default function Testimonials() {
  const { user, setAuthModalOpen, setAuthMode, setCurrentPage, openVipModal } = useApp();

  const t = [
    {
      name: "Rizki H.",
      role: "Member VIP 6 bulan",
      avatar: "👨‍💼",
      text: "Sejak pakai ParlayPro, win rate saya naik dari 45% ke 72%. Analisis AI-nya benar-benar membantu menghilangkan bias emosional pas betting.",
      profit: "+18.7jt",
    },
    {
      name: "Andi W.",
      role: "Bettor Profesional",
      avatar: "🧑",
      text: "Fitur correlated parlay-nya juara. Saya biasa combine 3-4 leg dengan odds 4.00+ dan sering kena. Dashboard bankroll-nya juga rapi banget.",
      profit: "+42.3jt",
    },
    {
      name: "Dimas P.",
      role: "Member Premium",
      avatar: "👨‍💻",
      text: "Dulu sering rugi karena tebak-tebakan buta. Sekarang selalu cek analisa dulu. ROI bulanan saya konsisten di angka 25-30%.",
      profit: "+12.5jt",
    },
  ];

  return (
    <section id="testimonials" className="py-16 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold tracking-widest mb-4">
            TESTIMONI
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-3">
            Dipercaya <span className="text-purple-400">Ribuan Bettor</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
            Kisah nyata dari member yang sudah merasakan konsistensi profit bersama ParlayPro.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {t.map((item) => (
            <div key={item.name} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 hover:border-purple-500/40 transition">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">"{item.text}"</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl">
                    {item.avatar}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500">PROFIT</p>
                  <p className="text-emerald-400 font-bold">{item.profit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-gradient-to-r from-emerald-600/20 via-cyan-600/20 to-emerald-600/20 border border-emerald-500/30 rounded-3xl p-8 md:p-10 text-center">
          <h3 className="text-2xl md:text-4xl font-black text-white mb-3">
            Siap Jadi Bettor Profesional?
          </h3>
          <p className="text-slate-300 mb-6 max-w-xl mx-auto text-sm md:text-base">
            Bergabunglah dengan 25,000+ member yang sudah merasakan konsistensi profit.
            {!user && " Daftar gratis sekarang dan dapatkan bonus IDR 100,000!"}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => openVipModal("testimonial-cta")}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white font-bold px-8 py-3 rounded-xl shadow-xl shadow-yellow-500/30 flex items-center gap-2"
            >
              👑 Join VIP — Gratis
            </button>
            {user ? (
              <button
                onClick={() => setCurrentPage("parlay")}
                className="bg-slate-900/60 border border-slate-700 text-white font-bold px-8 py-3 rounded-xl hover:bg-slate-800"
              >
                🚀 Mulai Pasang Parlay
              </button>
            ) : (
              <button
                onClick={() => { setAuthMode("register"); setAuthModalOpen(true); }}
                className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-3 rounded-xl"
              >
                🎁 Daftar + Bonus 100k
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
