import { useState } from "react";
import { useApp } from "../context/AppContext";
import { getLevelFromXP } from "../data/achievements";

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  profit: number;
  roi: number;
  winRate: number;
  bets: number;
  xp: number;
  verified: boolean;
  badge?: string;
}

const generateLeaderboard = (): LeaderboardEntry[] => {
  const names = [
    { name: "ParlayKing88", avatar: "👑", verified: true, badge: "VIP" },
    { name: "BettingPro_ID", avatar: "🎯", verified: true, badge: "VIP" },
    { name: "Rizki H.", avatar: "👨‍💼", verified: true },
    { name: "Marco Analytica", avatar: "⚽", verified: true, badge: "Tipster" },
    { name: "StatsKing", avatar: "📊", verified: true, badge: "Tipster" },
    { name: "Andi W.", avatar: "🧑", verified: true },
    { name: "Dimas Pro", avatar: "💎", verified: false },
    { name: "GoalGetter99", avatar: "⚡", verified: false },
    { name: "LuckyBet777", avatar: "🍀", verified: false },
    { name: "OddsHunter", avatar: "🎰", verified: true },
    { name: "ParlayMaster", avatar: "🏆", verified: true, badge: "Tipster" },
    { name: "BettingNoob", avatar: "🐣", verified: false },
    { name: "ValueBetter", avatar: "💰", verified: false },
    { name: "FootballGuru", avatar: "🥅", verified: true },
    { name: "ChampionBet", avatar: "🥇", verified: false },
  ];
  return names.map((n, i) => ({
    rank: i + 1,
    name: n.name,
    avatar: n.avatar,
    profit: Math.floor((50 - i) * 1000000 + Math.random() * 5000000),
    roi: Math.floor(50 - i * 2.5 + Math.random() * 10),
    winRate: Math.floor(70 - i * 1.5 + Math.random() * 15),
    bets: Math.floor(200 - i * 8 + Math.random() * 50),
    xp: Math.floor(10000 - i * 500 + Math.random() * 2000),
    verified: n.verified,
    badge: n.badge,
  }));
};

const leaderboardData = generateLeaderboard();

export default function Leaderboard() {
  const { user, getStats, toggleFollow } = useApp();
  const [period, setPeriod] = useState<"weekly" | "monthly" | "alltime">("weekly");
  const [metric, setMetric] = useState<"profit" | "roi" | "winRate">("profit");

  const stats = user ? getStats() : null;
  const myLevel = user ? getLevelFromXP(user.xp || 0) : null;

  const sorted = [...leaderboardData].sort((a, b) => {
    const ratio = period === "weekly" ? 0.3 : period === "monthly" ? 0.7 : 1;
    return (b[metric] * ratio) - (a[metric] * ratio);
  }).map((e, i) => ({ ...e, rank: i + 1 }));

  const myRank = user ? Math.max(1, Math.floor(Math.random() * 50) + 10) : null;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">🏅 Leaderboard</h1>
          <p className="text-slate-400 text-sm">Top bettor & tipster di ParlayPro. Reward mingguan untuk Top 10!</p>
        </div>

        {/* My Position */}
        {user && stats && myLevel && (
          <div className="bg-gradient-to-br from-emerald-600/20 to-cyan-600/20 border border-emerald-500/30 rounded-2xl p-5 mb-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-2xl font-black text-white">
                  {user.name[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-xs text-emerald-400 uppercase">Posisi Anda</p>
                  <p className="text-2xl font-black text-white">#{myRank}</p>
                  <p className="text-xs text-slate-400">{user.name} • Level {myLevel.level} {myLevel.title}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Total Profit Anda</p>
                <p className={`text-2xl font-black ${stats.totalProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {stats.totalProfit >= 0 ? "+" : ""}IDR {Math.abs(stats.totalProfit).toLocaleString("id-ID")}
                </p>
                <p className="text-xs text-slate-500">{stats.wonBets} wins / {stats.totalBets} bets</p>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl">
            {(["weekly", "monthly", "alltime"] as const).map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  period === p ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {p === "weekly" ? "Mingguan" : p === "monthly" ? "Bulanan" : "All-Time"}
              </button>
            ))}
          </div>
          <div className="flex gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl">
            {(["profit", "roi", "winRate"] as const).map(m => (
              <button
                key={m}
                onClick={() => setMetric(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  metric === m ? "bg-cyan-500 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {m === "profit" ? "💰 Profit" : m === "roi" ? "📈 ROI" : "🎯 Win Rate"}
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {sorted.slice(0, 3).map((e, i) => {
            const podiumColors = ["from-yellow-400 to-yellow-600", "from-slate-300 to-slate-500", "from-orange-400 to-orange-600"];
            const heights = ["h-32", "h-24", "h-20"];
            const medals = ["🥇", "🥈", "🥉"];
            const order = [1, 0, 2];
            const idx = order[i];
            return (
              <div key={e.name} className={`bg-slate-900 border border-slate-800 rounded-2xl p-4 text-center flex flex-col justify-end ${heights[idx]}`}>
                <div className={`w-12 h-12 mx-auto rounded-full bg-gradient-to-br ${podiumColors[idx]} flex items-center justify-center text-xl shadow-lg mb-2`}>
                  {e.avatar}
                </div>
                <p className="text-3xl mb-1">{medals[idx]}</p>
                <p className="text-white font-bold text-xs truncate">{sorted[idx].name}</p>
                <p className="text-emerald-400 text-xs font-bold">
                  {metric === "profit" ? `${(sorted[idx].profit / 1000000).toFixed(1)}jt` : metric === "roi" ? `+${sorted[idx].roi}%` : `${sorted[idx].winRate}%`}
                </p>
              </div>
            );
          })}
        </div>

        {/* Full List */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          {sorted.map(e => (
            <div key={e.name} className="flex items-center gap-3 p-4 border-b border-slate-800 last:border-0 hover:bg-slate-800/30">
              <div className="w-8 text-center">
                <p className={`font-black ${e.rank <= 3 ? "text-yellow-400" : e.rank <= 10 ? "text-emerald-400" : "text-slate-500"}`}>
                  #{e.rank}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-lg">
                {e.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <p className="text-white font-semibold text-sm truncate">{e.name}</p>
                  {e.verified && <span className="text-cyan-400 text-xs">✓</span>}
                  {e.badge && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      e.badge === "VIP" ? "bg-yellow-500/20 text-yellow-400" : "bg-cyan-500/20 text-cyan-400"
                    }`}>{e.badge}</span>
                  )}
                </div>
                <p className="text-[10px] text-slate-500">{e.bets} bets • {e.winRate}% WR • Lv {getLevelFromXP(e.xp).level}</p>
              </div>
              <div className="text-right">
                <p className={`font-bold text-sm ${metric === "profit" ? "text-emerald-400" : metric === "roi" ? "text-cyan-400" : "text-purple-400"}`}>
                  {metric === "profit" ? `IDR ${(e.profit / 1000000).toFixed(1)}jt` : metric === "roi" ? `+${e.roi}%` : `${e.winRate}%`}
                </p>
              </div>
              {user && (
                <button
                  onClick={() => toggleFollow(e.name)}
                  className={`text-xs font-bold px-3 py-1 rounded-lg ${
                    user.following.includes(e.name)
                      ? "bg-slate-700 text-slate-300"
                      : "bg-emerald-500 hover:bg-emerald-400 text-white"
                  }`}
                >
                  {user.following.includes(e.name) ? "✓ Following" : "+ Follow"}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Reward Info */}
        <div className="mt-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">🎁 Weekly Reward Pool</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-center">
            <div className="bg-slate-900/50 rounded-lg p-3">
              <p className="text-2xl">🥇</p>
              <p className="text-xs text-slate-400">#1</p>
              <p className="text-emerald-400 font-bold text-sm">IDR 5jt</p>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-3">
              <p className="text-2xl">🥈</p>
              <p className="text-xs text-slate-400">#2</p>
              <p className="text-emerald-400 font-bold text-sm">IDR 3jt</p>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-3">
              <p className="text-2xl">🥉</p>
              <p className="text-xs text-slate-400">#3</p>
              <p className="text-emerald-400 font-bold text-sm">IDR 2jt</p>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-3">
              <p className="text-2xl">🏆</p>
              <p className="text-xs text-slate-400">#4-10</p>
              <p className="text-emerald-400 font-bold text-sm">IDR 500k</p>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-3">
              <p className="text-2xl">⭐</p>
              <p className="text-xs text-slate-400">#11-50</p>
              <p className="text-emerald-400 font-bold text-sm">Free Bet 100k</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
