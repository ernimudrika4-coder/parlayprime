import { useApp } from "../context/AppContext";

export default function RealityCheck() {
  const { realityCheckShown, setRealityCheckShown, user, getStats, logout, setCurrentPage } = useApp();

  if (!realityCheckShown || !user) return null;

  const stats = getStats();
  const todayBets = stats.totalBets; // approximation
  const todayLoss = user.todayLoss || 0;
  const sessionTime = 30; // approximation

  return (
    <div className="fixed inset-0 z-[150] bg-black/80 backdrop-blur flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-slate-900 border-2 border-yellow-500 rounded-3xl p-6 max-w-md w-full shadow-2xl">
        <div className="text-center mb-4">
          <p className="text-6xl mb-2">⏰</p>
          <h3 className="text-2xl font-black text-yellow-400 mb-1">Reality Check</h3>
          <p className="text-slate-400 text-sm">Anda sudah bermain selama {sessionTime} menit</p>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 mb-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Total taruhan</span>
            <span className="text-white font-bold">{todayBets} bets</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Loss hari ini</span>
            <span className={todayLoss > 100000 ? "text-red-400 font-bold" : "text-white font-bold"}>
              IDR {todayLoss.toLocaleString("id-ID")}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Saldo saat ini</span>
            <span className="text-emerald-400 font-bold">IDR {user.balance.toLocaleString("id-ID")}</span>
          </div>
        </div>

        <p className="text-xs text-slate-400 text-center mb-4 italic">
          💡 Tetap kontrol emosi. Bermain untuk fun, bukan untuk recovery loss. Bila merasa lelah, ambil break sejenak.
        </p>

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setRealityCheckShown(false)}
            className="bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold py-2.5 rounded-lg"
          >
            Lanjut Main
          </button>
          <button
            onClick={() => { setRealityCheckShown(false); setCurrentPage("safety"); }}
            className="bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-bold py-2.5 rounded-lg"
          >
            Set Limit
          </button>
          <button
            onClick={() => { setRealityCheckShown(false); logout(); setCurrentPage("home"); }}
            className="bg-red-500 hover:bg-red-400 text-white text-xs font-bold py-2.5 rounded-lg"
          >
            Take Break
          </button>
        </div>
      </div>
    </div>
  );
}
