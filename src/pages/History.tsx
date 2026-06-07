import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function History() {
  const { user, history, setCurrentPage } = useApp();
  const [filter, setFilter] = useState<"all" | "Pending" | "Won" | "Lost">("all");

  if (!user) {
    return <div className="min-h-screen pt-32 px-6 text-center text-slate-400">Silakan login</div>;
  }

  const filtered = filter === "all" ? history : history.filter((b) => b.status === filter);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-2">📜 Riwayat Taruhan</h1>
        <p className="text-slate-400 mb-6">Pantau seluruh tiket parlay yang pernah Anda pasang</p>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {(["all", "Pending", "Won", "Lost"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition ${
                filter === f ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {f === "all" ? "Semua" : f === "Pending" ? "⏳ Berlangsung" : f === "Won" ? "✅ Menang" : "❌ Kalah"}
              <span className="ml-2 text-xs opacity-70">
                ({f === "all" ? history.length : history.filter((b) => b.status === f).length})
              </span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
            <p className="text-5xl mb-3">🎯</p>
            <p className="text-white font-bold mb-1">Belum ada riwayat</p>
            <p className="text-slate-500 text-sm mb-4">Mulai pasang parlay pertama Anda sekarang</p>
            <button
              onClick={() => setCurrentPage("parlay")}
              className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-6 py-2.5 rounded-xl"
            >
              Buka Parlay Builder
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((b) => {
              const isWon = b.status === "Won";
              const isLost = b.status === "Lost";
              const isPending = b.status === "Pending";
              return (
                <div
                  key={b.id}
                  className={`rounded-2xl p-5 border ${
                    isWon ? "bg-emerald-500/5 border-emerald-500/30"
                      : isLost ? "bg-red-500/5 border-red-500/30"
                      : "bg-slate-900 border-slate-800"
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-xs text-slate-500">{new Date(b.placedAt).toLocaleString("id-ID")}</p>
                      <p className="text-white font-bold mt-1">
                        Parlay {b.selections.length} Leg • {b.totalOdds.toFixed(2)}x
                      </p>
                    </div>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        isWon ? "bg-emerald-500 text-white"
                          : isLost ? "bg-red-500 text-white"
                          : "bg-yellow-500 text-slate-900"
                      }`}
                    >
                      {isPending ? "⏳ Berlangsung" : isWon ? "✅ Menang" : "❌ Kalah"}
                    </span>
                  </div>

                  <div className="space-y-1.5 mb-4">
                    {b.selections.map((s) => (
                      <div key={s.id} className="bg-slate-950/50 rounded-lg p-2.5 flex justify-between items-center text-sm">
                        <div>
                          <p className="text-slate-400 text-xs">{s.matchLabel}</p>
                          <p className="text-white text-xs font-semibold">{s.selection}</p>
                        </div>
                        <span className="text-emerald-400 font-bold text-sm">{s.odds.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-800">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase">Stake</p>
                      <p className="text-white font-bold text-sm">IDR {b.stake.toLocaleString("id-ID")}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase">{isPending ? "Potensi" : "Hasil"}</p>
                      <p className={`font-bold text-sm ${isWon ? "text-emerald-400" : isLost ? "text-red-400" : "text-cyan-400"}`}>
                        {isWon ? `+IDR ${(b.actualWin || 0).toLocaleString("id-ID")}` : isLost ? "IDR 0" : `IDR ${b.potentialWin.toLocaleString("id-ID")}`}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase">{isPending ? "Status" : "Selesai"}</p>
                      <p className="text-slate-300 text-sm">
                        {isPending ? "Menunggu" : b.settledAt ? new Date(b.settledAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "-"}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
