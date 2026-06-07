import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";

export default function Bankroll() {
  const { user, history, updateUser } = useApp();
  const [bankroll, setBankroll] = useState(user?.balance || 1000000);
  const [winRate, setWinRate] = useState(55);
  const [avgOdds, setAvgOdds] = useState(2.0);
  const [unitPct, setUnitPct] = useState(2);
  const [projMonths, setProjMonths] = useState(3);
  const [betsPerWeek, setBetsPerWeek] = useState(20);
  const [depositLimit, setDepositLimit] = useState(user?.depositLimit || 10000000);
  const [lossLimit, setLossLimit] = useState(user?.lossLimit || 5000000);

  if (!user) return <div className="min-h-screen pt-32 text-center text-slate-400">Silakan login</div>;

  // Kelly Criterion: f* = (bp - q) / b
  const kelly = useMemo(() => {
    const b = avgOdds - 1;
    const p = winRate / 100;
    const q = 1 - p;
    const f = (b * p - q) / b;
    return Math.max(0, f);
  }, [avgOdds, winRate]);

  const kellyStake = Math.round(bankroll * kelly);
  const halfKellyStake = Math.round(bankroll * (kelly / 2));
  const quarterKellyStake = Math.round(bankroll * (kelly / 4));

  const unitStake = Math.round(bankroll * (unitPct / 100));

  // Profit projection
  const projection = useMemo(() => {
    const data: { week: number; bankroll: number }[] = [];
    let br = bankroll;
    const evPerBet = unitStake * (winRate / 100 * (avgOdds - 1) - (1 - winRate / 100));
    const weeks = projMonths * 4;
    for (let w = 0; w <= weeks; w++) {
      data.push({ week: w, bankroll: Math.round(br) });
      br += evPerBet * betsPerWeek;
    }
    return { data, final: Math.round(br), profit: Math.round(br - bankroll) };
  }, [bankroll, unitStake, winRate, avgOdds, projMonths, betsPerWeek]);

  const todayLoss = user.todayLoss || 0;
  const todayDeposit = user.todayDeposit || 0;
  const lossPct = lossLimit > 0 ? (todayLoss / lossLimit) * 100 : 0;
  const depositPct = depositLimit > 0 ? (todayDeposit / depositLimit) * 100 : 0;

  const saveLimits = () => {
    updateUser({ depositLimit, lossLimit });
  };

  // Estimated tax
  const totalProfit = history.reduce((acc, b) => acc + ((b.actualWin || 0) - b.stake), 0);
  const estimatedTax = Math.max(0, totalProfit * 0.25); // simulated PPh

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-2">💎 Bankroll Management Pro</h1>
        <p className="text-slate-400 mb-6 text-sm">Tools profesional untuk memaksimalkan profit jangka panjang & melindungi modal</p>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Kelly Calculator */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">🧮 Kelly Criterion Calculator</h3>
            <p className="text-xs text-slate-500 mb-4">Stake optimal berdasarkan probability & odds Anda</p>

            <div className="space-y-4 mb-5">
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Bankroll Total (IDR)</label>
                <input
                  type="number"
                  value={bankroll}
                  onChange={(e) => setBankroll(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">
                  Win Rate (%): <span className="text-emerald-400 font-bold">{winRate}%</span>
                </label>
                <input type="range" min="30" max="80" value={winRate} onChange={(e) => setWinRate(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">
                  Average Odds: <span className="text-cyan-400 font-bold">{avgOdds.toFixed(2)}x</span>
                </label>
                <input type="range" min="1.2" max="5" step="0.05" value={avgOdds} onChange={(e) => setAvgOdds(Number(e.target.value))} className="w-full accent-cyan-500" />
              </div>
            </div>

            <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 mb-3">
              <p className="text-xs text-slate-400 mb-1">Kelly Optimal Stake</p>
              <p className="text-3xl font-black text-emerald-400">{(kelly * 100).toFixed(2)}%</p>
              <p className="text-sm text-white">≈ IDR {kellyStake.toLocaleString("id-ID")}</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                <p className="text-xs text-slate-500">1/2 Kelly (recommended)</p>
                <p className="text-cyan-400 font-bold text-sm">IDR {halfKellyStake.toLocaleString("id-ID")}</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                <p className="text-xs text-slate-500">1/4 Kelly (safest)</p>
                <p className="text-purple-400 font-bold text-sm">IDR {quarterKellyStake.toLocaleString("id-ID")}</p>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 mt-3">
              💡 Tips: Fractional Kelly (1/2 atau 1/4) menurunkan variance & mengurangi risk of ruin. Stake penuh Kelly secara matematis optimal tapi sangat agresif.
            </p>
          </div>

          {/* Unit System */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">📏 Unit-Based Betting</h3>
            <p className="text-xs text-slate-500 mb-4">Sistem flat betting profesional untuk konsistensi</p>

            <div className="mb-5">
              <label className="text-xs text-slate-400 block mb-1.5">
                Unit Size: <span className="text-yellow-400 font-bold">{unitPct}% bankroll</span>
              </label>
              <input type="range" min="0.5" max="10" step="0.5" value={unitPct} onChange={(e) => setUnitPct(Number(e.target.value))} className="w-full accent-yellow-500" />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>0.5% (ultra safe)</span>
                <span>5% (aggressive)</span>
                <span>10% (yolo)</span>
              </div>
            </div>

            <div className="bg-slate-950 border border-yellow-500/30 rounded-xl p-4 mb-4">
              <p className="text-xs text-slate-400 mb-1">1 Unit (IDR)</p>
              <p className="text-3xl font-black text-yellow-400">IDR {unitStake.toLocaleString("id-ID")}</p>
            </div>

            <div className="space-y-2">
              {[1, 2, 3, 5, 10].map(u => (
                <div key={u} className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                  <span className="text-slate-400 text-sm">{u} Unit</span>
                  <span className="text-white font-bold text-sm">IDR {(unitStake * u).toLocaleString("id-ID")}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 mt-3">
              💡 Tipster pro umumnya merekomendasikan 1-3 unit per bet. Hindari "chase loss" dengan menaikkan unit drastis.
            </p>
          </div>

          {/* Projection */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:col-span-2">
            <h3 className="text-white font-bold mb-4">🔮 Profit Projection Calculator</h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">
                  Period: <span className="text-purple-400 font-bold">{projMonths} bulan</span>
                </label>
                <input type="range" min="1" max="12" value={projMonths} onChange={(e) => setProjMonths(Number(e.target.value))} className="w-full accent-purple-500" />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">
                  Bets per Week: <span className="text-purple-400 font-bold">{betsPerWeek}</span>
                </label>
                <input type="range" min="1" max="100" value={betsPerWeek} onChange={(e) => setBetsPerWeek(Number(e.target.value))} className="w-full accent-purple-500" />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 mb-4">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400">Starting Bankroll</p>
                <p className="text-lg font-bold text-white">IDR {bankroll.toLocaleString("id-ID")}</p>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
                <p className="text-xs text-slate-400">Projected Bankroll</p>
                <p className="text-lg font-bold text-emerald-400">IDR {projection.final.toLocaleString("id-ID")}</p>
              </div>
              <div className={`rounded-xl p-4 border ${projection.profit >= 0 ? "bg-cyan-500/10 border-cyan-500/30" : "bg-red-500/10 border-red-500/30"}`}>
                <p className="text-xs text-slate-400">Expected Profit</p>
                <p className={`text-lg font-bold ${projection.profit >= 0 ? "text-cyan-400" : "text-red-400"}`}>
                  {projection.profit >= 0 ? "+" : ""}IDR {projection.profit.toLocaleString("id-ID")}
                </p>
              </div>
            </div>

            {/* Simple SVG chart */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
              <svg viewBox="0 0 400 120" className="w-full h-32">
                <polyline
                  fill="none"
                  stroke={projection.profit >= 0 ? "#10b981" : "#ef4444"}
                  strokeWidth="2"
                  points={projection.data.map((d, i) => {
                    const x = (i / (projection.data.length - 1)) * 380 + 10;
                    const max = Math.max(...projection.data.map(p => p.bankroll), bankroll);
                    const min = Math.min(...projection.data.map(p => p.bankroll), 0);
                    const y = 110 - ((d.bankroll - min) / (max - min || 1)) * 100;
                    return `${x},${y}`;
                  }).join(" ")}
                />
              </svg>
              <p className="text-[10px] text-center text-slate-500 mt-1">Bankroll projection over time ({projMonths} bulan)</p>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              ⚠️ Proyeksi berdasarkan asumsi win rate & odds konstan. Real result akan ber-variasi karena variance. Selalu trade dengan stake yang Anda siap kehilangan.
            </p>
          </div>

          {/* Stop-Loss / Limits */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:col-span-2">
            <h3 className="text-white font-bold mb-4">🛑 Stop-Loss & Limits</h3>
            <p className="text-xs text-slate-500 mb-4">Set batasan harian untuk melindungi diri dari overspending</p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Deposit Limit Harian (IDR)</label>
                <input
                  type="number"
                  value={depositLimit}
                  onChange={(e) => setDepositLimit(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-emerald-500"
                />
                <div className="mt-2">
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-slate-500">Hari ini: IDR {todayDeposit.toLocaleString("id-ID")}</span>
                    <span className={depositPct >= 80 ? "text-red-400" : "text-slate-500"}>{depositPct.toFixed(0)}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${depositPct >= 80 ? "bg-red-500" : "bg-cyan-500"}`} style={{ width: `${Math.min(100, depositPct)}%` }} />
                  </div>
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Loss Limit Harian (IDR)</label>
                <input
                  type="number"
                  value={lossLimit}
                  onChange={(e) => setLossLimit(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
                />
                <div className="mt-2">
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-slate-500">Loss hari ini: IDR {todayLoss.toLocaleString("id-ID")}</span>
                    <span className={lossPct >= 80 ? "text-red-400" : "text-slate-500"}>{lossPct.toFixed(0)}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${lossPct >= 80 ? "bg-red-500" : "bg-yellow-500"}`} style={{ width: `${Math.min(100, lossPct)}%` }} />
                  </div>
                </div>
              </div>
            </div>
            <button onClick={saveLimits} className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-5 py-2 rounded-lg text-sm">
              Simpan Limits
            </button>
          </div>

          {/* Tax Calculator */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:col-span-2">
            <h3 className="text-white font-bold mb-4">📋 Tax Calculator (Simulasi PPh)</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-500">Total Profit YTD</p>
                <p className={`text-xl font-bold ${totalProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                  IDR {Math.abs(totalProfit).toLocaleString("id-ID")}
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-500">Estimasi PPh (25%)</p>
                <p className="text-xl font-bold text-yellow-400">
                  IDR {estimatedTax.toLocaleString("id-ID")}
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-500">Net Profit Setelah Pajak</p>
                <p className="text-xl font-bold text-cyan-400">
                  IDR {Math.max(0, totalProfit - estimatedTax).toLocaleString("id-ID")}
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-500">Effective Tax Rate</p>
                <p className="text-xl font-bold text-purple-400">
                  {totalProfit > 0 ? "25%" : "0%"}
                </p>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 mt-3">
              ⚠️ Simulasi saja. Untuk perhitungan PPh akurat, konsultasikan dengan tax advisor profesional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
