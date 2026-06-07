import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend, AreaChart, Area } from "recharts";

export default function Analytics() {
  const { user, history } = useApp();

  if (!user) return <div className="min-h-screen pt-32 text-center text-slate-400">Silakan login</div>;

  const profitTimeline = useMemo(() => {
    const days = 30;
    const data: { date: string; profit: number; cumulative: number }[] = [];
    let cumulative = 0;
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const ds = d.toISOString().slice(0, 10);
      const dayBets = history.filter(b => b.placedAt.slice(0, 10) === ds);
      const profit = dayBets.reduce((acc, b) => acc + ((b.actualWin || 0) - b.stake), 0);
      cumulative += profit;
      data.push({ date: d.toLocaleDateString("id-ID", { day: "2-digit", month: "short" }), profit, cumulative });
    }
    return data;
  }, [history]);

  const winRateByLeague = useMemo(() => {
    const map: Record<string, { wins: number; total: number }> = {};
    history.forEach(b => {
      if (b.status === "Pending") return;
      const lg = b.selections[0]?.matchLabel.split(" ")[0] || "Unknown";
      if (!map[lg]) map[lg] = { wins: 0, total: 0 };
      map[lg].total++;
      if (b.status === "Won") map[lg].wins++;
    });
    return Object.entries(map).map(([league, d]) => ({
      league: league.slice(0, 12),
      winRate: d.total > 0 ? (d.wins / d.total) * 100 : 0,
      total: d.total,
    }));
  }, [history]);

  const marketDist = useMemo(() => {
    const map: Record<string, number> = {};
    history.forEach(b => {
      b.selections.forEach(s => {
        const cat = s.market.startsWith("1X2") ? "1X2" : s.market.startsWith("O") || s.market.startsWith("U") ? "O/U" : s.market.startsWith("BTTS") ? "BTTS" : s.market.startsWith("LIVE") ? "Live" : "Other";
        map[cat] = (map[cat] || 0) + 1;
      });
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [history]);

  const heatmap = useMemo(() => {
    const hours = Array.from({ length: 24 }, (_, h) => ({ hour: h, count: 0, wins: 0 }));
    history.forEach(b => {
      const h = new Date(b.placedAt).getHours();
      hours[h].count++;
      if (b.status === "Won") hours[h].wins++;
    });
    return hours;
  }, [history]);

  const calendarData = useMemo(() => {
    const days: { date: string; profit: number; color: string }[] = [];
    for (let i = 35; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const ds = d.toISOString().slice(0, 10);
      const dayBets = history.filter(b => b.placedAt.slice(0, 10) === ds);
      const profit = dayBets.reduce((acc, b) => acc + ((b.actualWin || 0) - b.stake), 0);
      const color = dayBets.length === 0 ? "#1e293b" : profit > 0 ? "#10b981" : profit < 0 ? "#ef4444" : "#64748b";
      days.push({ date: ds, profit, color });
    }
    return days;
  }, [history]);

  const stats = useMemo(() => {
    const won = history.filter(b => b.status === "Won");
    const lost = history.filter(b => b.status === "Lost");
    const totalStaked = history.reduce((a, b) => a + b.stake, 0);
    const totalWon = won.reduce((a, b) => a + (b.actualWin || 0), 0);
    const winRate = (won.length + lost.length) > 0 ? (won.length / (won.length + lost.length)) * 100 : 0;
    const avgOdds = history.length > 0 ? history.reduce((a, b) => a + b.totalOdds, 0) / history.length : 0;
    const roi = totalStaked > 0 ? ((totalWon - totalStaked) / totalStaked) * 100 : 0;
    const bestBet = won.length > 0 ? Math.max(...won.map(b => b.actualWin || 0)) : 0;
    return { winRate, avgOdds, roi, bestBet, totalStaked, totalWon, profit: totalWon - totalStaked };
  }, [history]);

  const exportReport = () => {
    const csv = [
      ["Date", "Selections", "Odds", "Stake", "Status", "Win"],
      ...history.map(b => [
        new Date(b.placedAt).toLocaleString("id-ID"),
        b.selections.length,
        b.totalOdds.toFixed(2),
        b.stake,
        b.status,
        b.actualWin || 0,
      ]),
    ].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `parlay-report-${Date.now()}.csv`;
    a.click();
  };

  const COLORS = ["#10b981", "#06b6d4", "#a855f7", "#f59e0b", "#ef4444", "#ec4899"];

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-white mb-1">📊 Advanced Analytics</h1>
            <p className="text-slate-400 text-sm">Insight mendalam tentang performa betting Anda</p>
          </div>
          <button
            onClick={exportReport}
            disabled={history.length === 0}
            className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-5 py-2.5 rounded-xl text-sm disabled:opacity-50"
          >
            📥 Export CSV
          </button>
        </div>

        {history.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-16 text-center">
            <p className="text-5xl mb-4">📈</p>
            <p className="text-white font-bold mb-2">Belum ada data untuk dianalisa</p>
            <p className="text-slate-500 text-sm">Mulai pasang parlay untuk melihat analytics lengkap</p>
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                { label: "Win Rate", value: `${stats.winRate.toFixed(1)}%`, color: "text-emerald-400" },
                { label: "ROI", value: `${stats.roi >= 0 ? "+" : ""}${stats.roi.toFixed(1)}%`, color: stats.roi >= 0 ? "text-cyan-400" : "text-red-400" },
                { label: "Avg Odds", value: `${stats.avgOdds.toFixed(2)}x`, color: "text-purple-400" },
                { label: "Best Win", value: `IDR ${(stats.bestBet / 1000).toFixed(0)}k`, color: "text-yellow-400" },
              ].map(s => (
                <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                  <p className="text-xs text-slate-500 uppercase">{s.label}</p>
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              {/* Cumulative P/L */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-white font-bold mb-4">📈 Profit/Loss Timeline (30 hari)</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={profitTimeline}>
                    <defs>
                      <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" stroke="#64748b" fontSize={10} />
                    <YAxis stroke="#64748b" fontSize={10} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                    <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b" }} formatter={(v: any) => `IDR ${Number(v).toLocaleString("id-ID")}`} />
                    <Area type="monotone" dataKey="cumulative" stroke="#10b981" fill="url(#grad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Win Rate by Leg Count */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-white font-bold mb-4">🎯 Win Rate per Liga</h3>
                {winRateByLeague.length === 0 ? (
                  <div className="h-[250px] flex items-center justify-center text-slate-500 text-sm">Belum cukup data</div>
                ) : (
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={winRateByLeague}>
                      <XAxis dataKey="league" stroke="#64748b" fontSize={10} />
                      <YAxis stroke="#64748b" fontSize={10} />
                      <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b" }} />
                      <Bar dataKey="winRate" fill="#06b6d4" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* Market Distribution */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-white font-bold mb-4">🥧 Distribusi Pasar</h3>
                {marketDist.length === 0 ? (
                  <div className="h-[250px] flex items-center justify-center text-slate-500 text-sm">Belum cukup data</div>
                ) : (
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={marketDist} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                        {marketDist.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b" }} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* Hourly Heatmap */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-white font-bold mb-4">🌡️ Hourly Activity Heatmap</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={heatmap}>
                    <XAxis dataKey="hour" stroke="#64748b" fontSize={10} tickFormatter={(v) => `${v}h`} />
                    <YAxis stroke="#64748b" fontSize={10} />
                    <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b" }} labelFormatter={(v) => `Jam ${v}:00`} />
                    <Line type="monotone" dataKey="count" stroke="#a855f7" strokeWidth={2} dot={{ r: 4 }} name="Total Bets" />
                    <Line type="monotone" dataKey="wins" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Wins" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Calendar Heatmap */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6">
              <h3 className="text-white font-bold mb-4">📅 Streak Calendar (36 hari terakhir)</h3>
              <div className="grid grid-cols-12 gap-1.5">
                {calendarData.map((d, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded transition hover:scale-125 cursor-pointer"
                    style={{ backgroundColor: d.color }}
                    title={`${d.date}: ${d.profit >= 0 ? "+" : ""}IDR ${d.profit.toLocaleString("id-ID")}`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-end gap-3 mt-4 text-xs text-slate-500">
                <span>Less profit</span>
                <div className="flex gap-1">
                  <div className="w-3 h-3 rounded bg-red-500" />
                  <div className="w-3 h-3 rounded bg-slate-500" />
                  <div className="w-3 h-3 rounded" style={{ background: "#1e293b" }} />
                  <div className="w-3 h-3 rounded bg-emerald-500" />
                </div>
                <span>More profit</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
