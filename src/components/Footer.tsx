import { useApp } from "../context/AppContext";

export default function Footer() {
  const { setCurrentPage, setAuthModalOpen, setAuthMode, user, openVipModal } = useApp();

  const go = (p: string) => {
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-xl">⚽</div>
              <div>
                <p className="text-white font-black">ParlayPro</p>
                <p className="text-[10px] text-emerald-400 tracking-widest">ANALYSIS & BID</p>
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Platform analisis parlay bola profesional dengan teknologi AI dan data real-time.
              Betting cerdas, profit konsisten.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm">PRODUK</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button onClick={() => go("parlay")} className="hover:text-emerald-400">Parlay Builder</button></li>
              <li><button onClick={() => go("analysis")} className="hover:text-emerald-400">AI Predictions</button></li>
              <li><button onClick={() => go("analysis")} className="hover:text-emerald-400">Live Odds</button></li>
              {user && <li><button onClick={() => go("dashboard")} className="hover:text-emerald-400">Bankroll Tracker</button></li>}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm">EDUKASI</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button onClick={() => go("strategies")} className="hover:text-emerald-400">Strategi Parlay</button></li>
              <li><button onClick={() => go("strategies")} className="hover:text-emerald-400">Bankroll Management</button></li>
              <li><button onClick={() => go("strategies")} className="hover:text-emerald-400">Panduan Pemula</button></li>
              {!user && (
                <li>
                  <button onClick={() => { setAuthMode("register"); setAuthModalOpen(true); }} className="hover:text-emerald-400">
                    Daftar Gratis
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm">JOIN COMMUNITY</h4>
            <button
              onClick={() => openVipModal("footer")}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold text-sm py-2.5 rounded-lg mb-3 flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.13-.05-.18s-.14-.04-.21-.02c-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
              </svg>
              VIP Telegram
            </button>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>📧 support@parlaypro.id</li>
              <li>💬 Live Chat 24/7</li>
              <li>📱 @ParlayProID</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-500">
            © 2026 ParlayPro. Semua hak dilindungi. 18+ • Bermain bertanggung jawab.
          </p>
          <div className="flex gap-4 text-xs text-slate-500">
            <a href="#" className="hover:text-emerald-400">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-emerald-400">Kebijakan Privasi</a>
            <a href="#" className="hover:text-emerald-400">Responsible Gaming</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
