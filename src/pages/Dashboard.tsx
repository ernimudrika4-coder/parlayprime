import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const { user, history, transactions, setCurrentPage } = useApp();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <p className="text-slate-400">Silakan login untuk mengakses dashboard.</p>
      </div>
    );
  }

  const totalBets = history.length;
  const wonBets = history.filter((b) => b.status === "Won").length;
  const lostBets = history.filter((b) => b.status === "Lost").length;
  const pendingBets = history.filter((b) => b.status === "Pending").length;
  const winRate = totalBets > 0 ? ((wonBets / (wonBets + lostBets)) * 100 || 0) : 0;

  const totalStaked = history.reduce((a, b) => a + b.stake, 0);
  const totalWon = history.filter((b) => b.status === "Won").reduce((a, b) => a + (b.actualWin || 0), 0);
  const netProfit = totalWon - totalStaked + history.filter(b => b.status === "Pending").reduce((a, b) => a + b.stake, 0);
  const roi = totalStaked > 0 ? (netProfit / totalStaked) * 100 : 0;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
            Halo, {user.name} 👋
          </h1>
          <p className="text-slate-400">Inilah ringkasan performa parlay Anda</p>
        </div>

        {/* Balance Card */}
        <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-cyan-700 rounded-3xl p-6 sm:p-8 mb-6 shadow-2xl shadow-emerald-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
          <div className="absolute bottom-0 right-20 w-32 h-32 bg-white/5 rounded-full" />
          <div className="relative">
            <p className="text-emerald-100 text-sm">Saldo Tersedia</p>
            <p className="text-4xl sm:text-5xl font-black text-white mt-1">
              IDR {user.balance.toLocaleString("id-ID")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setCurrentPage("wallet")}
                className="bg-white text-emerald-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-emerald-50 transition"
              >
                💰 Deposit
              </button>
              <button
                onClick={() => setCurrentPage("wallet")}
                className="bg-emerald-800/40 backdrop-blur text-white border border-white/30 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-emerald-800/60 transition"
              >
                📤 Tarik Dana
              </button>
              <button
                onClick={() => setCurrentPage("parlay")}
                className="bg-emerald-800/40 backdrop-blur text-white border border-white/30 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-emerald-800/60 transition"
              >
                🎯 Pasang Parlay
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <p className="text-xs text-slate-500 uppercase mb-1">Total Bet</p>
            <p className="text-2xl font-black text-white">{totalBets}</p>
            <p className="text-xs text-slate-500 mt-1">{pendingBets} pending</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <p className="text-xs text-slate-500 uppercase mb-1">Win Rate</p>
            <p className="text-2xl font-black text-emerald-400">{winRate.toFixed(0)}%</p>
            <p className="text-xs text-slate-500 mt-1">{wonBets} menang / {lostBets} kalah</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <p className="text-xs text-slate-500 uppercase mb-1">Total Profit</p>
            <p className={`text-2xl font-black ${netProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>
              {netProfit >= 0 ? "+" : ""}{(netProfit / 1000).toFixed(0)}k
            </p>
            <p className="text-xs text-slate-500 mt-1">IDR {Math.abs(netProfit).toLocaleString("id-ID")}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <p className="text-xs text-slate-500 uppercase mb-1">ROI</p>
            <p className={`text-2xl font-black ${roi >= 0 ? "text-cyan-400" : "text-red-400"}`}>
              {roi >= 0 ? "+" : ""}{roi.toFixed(1)}%
            </p>
            <p className="text-xs text-slate-500 mt-1">Return on Investment</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Bets */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold">Taruhan Terbaru</h3>
              <button onClick={() => setCurrentPage("history")} className="text-xs text-emerald-400 hover:underline">
                Lihat Semua →
              </button>
            </div>
            {history.length === 0 ? (
              <div className="text-center py-10 text-slate-500">
                <p className="text-3xl mb-2">🎯</p>
                <p className="text-sm">Belum ada taruhan</p>
                <button
                  onClick={() => setCurrentPage("parlay")}
                  className="mt-3 text-xs bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-400"
                >
                  Pasang Parlay Pertama
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {history.slice(0, 5).map((b) => (
                  <div key={b.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-xs text-slate-400">{b.selections.length} pilihan • odds {b.totalOdds.toFixed(2)}x</p>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          b.status === "Won" ? "bg-emerald-500/20 text-emerald-400"
                            : b.status === "Lost" ? "bg-red-500/20 text-red-400"
                            : "bg-yellow-500/20 text-yellow-400"
                        }`}
                      >
                        {b.status === "Pending" ? "⏳ Berlangsung" : b.status === "Won" ? "✅ Menang" : "❌ Kalah"}
                      </span>
                    </div>
                    <p className="text-white text-sm font-semibold truncate">{b.selections[0]?.matchLabel}</p>
                    <div className="flex justify-between mt-1.5 text-xs">
                      <span className="text-slate-500">Stake: IDR {b.stake.toLocaleString("id-ID")}</span>
                      <span className={b.status === "Won" ? "text-emerald-400 font-bold" : "text-slate-400"}>
                        {b.status === "Won" ? `+IDR ${(b.actualWin || 0).toLocaleString("id-ID")}` : `Potensi: ${(b.potentialWin / 1000).toFixed(0)}k`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Transactions */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold">Transaksi Terbaru</h3>
              <button onClick={() => setCurrentPage("wallet")} className="text-xs text-emerald-400 hover:underline">
                Lihat Semua →
              </button>
            </div>
            {transactions.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-sm">Belum ada transaksi</div>
            ) : (
              <div className="space-y-2">
                {transactions.slice(0, 6).map((t) => (
                  <div key={t.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-base">
                        {t.type === "Deposit" ? "💰" : t.type === "Withdraw" ? "📤" : t.type === "Win" ? "🎉" : t.type === "Bonus" ? "🎁" : "🎯"}
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">{t.type}</p>
                        <p className="text-[10px] text-slate-500">{t.note || ""} • {new Date(t.date).toLocaleDateString("id-ID")}</p>
                      </div>
                    </div>
                    <p className={`text-sm font-bold ${t.amount > 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {t.amount > 0 ? "+" : ""}IDR {Math.abs(t.amount).toLocaleString("id-ID")}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
