import { useState } from "react";
import { useApp } from "../context/AppContext";

const depositMethods = [
  { id: "bca", name: "BCA Virtual Account", icon: "🏦", fee: 0 },
  { id: "bni", name: "BNI Virtual Account", icon: "🏦", fee: 0 },
  { id: "mandiri", name: "Mandiri Virtual Account", icon: "🏦", fee: 0 },
  { id: "ovo", name: "OVO", icon: "💜", fee: 0 },
  { id: "dana", name: "DANA", icon: "💙", fee: 0 },
  { id: "gopay", name: "GoPay", icon: "💚", fee: 0 },
  { id: "qris", name: "QRIS", icon: "📱", fee: 0 },
  { id: "crypto", name: "Crypto (USDT)", icon: "₿", fee: 0 },
];

const withdrawMethods = [
  { id: "bca", name: "BCA", icon: "🏦" },
  { id: "bni", name: "BNI", icon: "🏦" },
  { id: "mandiri", name: "Mandiri", icon: "🏦" },
  { id: "dana", name: "DANA", icon: "💙" },
  { id: "ovo", name: "OVO", icon: "💜" },
];

export default function Wallet() {
  const { user, transactions, deposit, withdraw } = useApp();
  const [tab, setTab] = useState<"deposit" | "withdraw" | "history">("deposit");
  const [amount, setAmount] = useState(100000);
  const [method, setMethod] = useState("bca");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState("");

  if (!user) {
    return (
      <div className="min-h-screen pt-32 px-6 text-center">
        <p className="text-slate-400">Silakan login terlebih dahulu</p>
      </div>
    );
  }

  const handleSubmit = () => {
    setProcessing(true);
    setSuccess("");
    setTimeout(() => {
      const m = tab === "deposit" ? depositMethods.find((x) => x.id === method)?.name : withdrawMethods.find((x) => x.id === method)?.name;
      const result = tab === "deposit" ? deposit(amount, m || "") : withdraw(amount, m || "");
      setProcessing(false);
      if (result.success) {
        setSuccess(result.message);
        setTimeout(() => setSuccess(""), 4000);
      } else {
        alert(result.message);
      }
    }, 1200);
  };

  const quickAmounts = tab === "deposit" ? [50000, 100000, 250000, 500000, 1000000, 5000000] : [100000, 250000, 500000, 1000000, 2500000, 5000000];

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-2">💰 Dompet Saya</h1>
        <p className="text-slate-400 mb-6">Kelola saldo, deposit, dan tarik dana</p>

        {/* Balance */}
        <div className="bg-gradient-to-br from-emerald-600 to-cyan-700 rounded-2xl p-6 mb-6 shadow-xl">
          <p className="text-emerald-100 text-sm">Saldo Tersedia</p>
          <p className="text-4xl font-black text-white mt-1">IDR {user.balance.toLocaleString("id-ID")}</p>
          <p className="text-emerald-200 text-xs mt-2">Tier: ⭐ {user.vipTier}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-slate-900 border border-slate-800 rounded-xl mb-6">
          {(["deposit", "withdraw", "history"] as const).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setSuccess(""); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition ${
                tab === t ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {t === "deposit" ? "💰 Deposit" : t === "withdraw" ? "📤 Withdraw" : "📜 Riwayat"}
            </button>
          ))}
        </div>

        {tab === "history" ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-4">Semua Transaksi</h3>
            {transactions.length === 0 ? (
              <p className="text-slate-500 text-center py-10 text-sm">Belum ada transaksi</p>
            ) : (
              <div className="space-y-2">
                {transactions.map((t) => (
                  <div key={t.id} className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-slate-800 flex items-center justify-center text-xl">
                        {t.type === "Deposit" ? "💰" : t.type === "Withdraw" ? "📤" : t.type === "Win" ? "🎉" : t.type === "Bonus" ? "🎁" : "🎯"}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{t.type}</p>
                        <p className="text-xs text-slate-500">{t.note}</p>
                        <p className="text-[10px] text-slate-600">{new Date(t.date).toLocaleString("id-ID")}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${t.amount > 0 ? "text-emerald-400" : "text-red-400"}`}>
                        {t.amount > 0 ? "+" : ""}IDR {Math.abs(t.amount).toLocaleString("id-ID")}
                      </p>
                      <p className={`text-[10px] ${
                        t.status === "Success" ? "text-emerald-400" : t.status === "Pending" ? "text-yellow-400" : "text-red-400"
                      }`}>● {t.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Amount */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">
                {tab === "deposit" ? "Nominal Deposit" : "Nominal Penarikan"}
              </h3>
              <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-4">
                <p className="text-xs text-slate-500 mb-1">IDR</p>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-transparent text-3xl font-black text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {quickAmounts.map((v) => (
                  <button
                    key={v}
                    onClick={() => setAmount(v)}
                    className={`text-xs py-2 rounded-lg font-semibold transition ${
                      amount === v ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {v >= 1000000 ? `${v / 1000000}jt` : `${v / 1000}k`}
                  </button>
                ))}
              </div>
              <div className="text-xs text-slate-500 space-y-1">
                <p>• Min {tab === "deposit" ? "deposit IDR 50,000" : "withdraw IDR 100,000"}</p>
                <p>• Diproses {tab === "deposit" ? "instan" : "1-3 jam"}</p>
                <p>• Tanpa biaya admin</p>
              </div>
            </div>

            {/* Method */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">
                {tab === "deposit" ? "Metode Pembayaran" : "Metode Pencairan"}
              </h3>
              <div className="grid grid-cols-2 gap-2 mb-5">
                {(tab === "deposit" ? depositMethods : withdrawMethods).map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className={`p-3 rounded-xl border transition text-left ${
                      method === m.id
                        ? "bg-emerald-500/10 border-emerald-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <p className="text-xl mb-1">{m.icon}</p>
                    <p className="text-xs font-semibold">{m.name}</p>
                  </button>
                ))}
              </div>

              <button
                onClick={handleSubmit}
                disabled={processing || amount <= 0}
                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processing ? "⏳ Memproses..." : tab === "deposit" ? `Deposit IDR ${amount.toLocaleString("id-ID")}` : `Tarik IDR ${amount.toLocaleString("id-ID")}`}
              </button>

              {success && (
                <div className="mt-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3 text-emerald-400 text-xs text-center">
                  ✅ {success}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
