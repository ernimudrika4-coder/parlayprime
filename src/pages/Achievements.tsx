import { useState } from "react";
import { useApp } from "../context/AppContext";
import { achievements, dailyChallenges, getLevelFromXP } from "../data/achievements";

export default function Achievements() {
  const { user, getStats, todayChallenges, addNotification } = useApp();
  const [filter, setFilter] = useState<"all" | "betting" | "social" | "milestone" | "skill">("all");
  const [spinning, setSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<number | null>(null);

  if (!user) return <div className="min-h-screen pt-32 text-center text-slate-400">Silakan login</div>;

  const stats = getStats();
  const level = getLevelFromXP(user.xp || 0);
  const xpProgress = (level.currentXP / level.nextXP) * 100;

  const filtered = filter === "all" ? achievements : achievements.filter(a => a.category === filter);

  const unlockedCount = user.unlockedAchievements.length;
  const totalAchievements = achievements.length;
  const completionPct = (unlockedCount / totalAchievements) * 100;

  const spinWheel = () => {
    const today = new Date().toDateString();
    const spunKey = `spin_${user.id}_${today}`;
    if (localStorage.getItem(spunKey)) {
      addNotification({ title: "Sudah spin hari ini", message: "Spin wheel reset besok pukul 00:00", type: "warning" });
      return;
    }
    setSpinning(true);
    setSpinResult(null);
    setTimeout(() => {
      const rewards = [10000, 25000, 50000, 100000, 5000, 250000, 15000, 75000];
      const idx = Math.floor(Math.random() * rewards.length);
      setSpinResult(idx);
      setSpinning(false);
      localStorage.setItem(spunKey, "1");
      addNotification({
        title: "🎉 Spin Reward!",
        message: `Anda mendapat IDR ${rewards[idx].toLocaleString("id-ID")}`,
        type: "success",
      });
      // Add reward
      const savedUser = JSON.parse(localStorage.getItem("parlay_user") || "{}");
      savedUser.balance = (savedUser.balance || 0) + rewards[idx];
      localStorage.setItem("parlay_user", JSON.stringify(savedUser));
      window.location.reload();
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6">🏆 Achievements & Rewards</h1>

        {/* Level Card */}
        <div className="bg-gradient-to-br from-yellow-500/20 via-orange-500/20 to-pink-500/20 border border-yellow-500/30 rounded-3xl p-6 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-4xl font-black text-white shadow-xl">
                {level.level}
              </div>
              <div>
                <p className="text-xs text-yellow-400 uppercase tracking-wider">Level {level.level}</p>
                <p className="text-2xl font-black text-white">{level.title}</p>
                <p className="text-xs text-slate-400 mt-1">{user.xp || 0} XP total</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Completion</p>
              <p className="text-3xl font-black text-emerald-400">{completionPct.toFixed(0)}%</p>
              <p className="text-xs text-slate-500">{unlockedCount}/{totalAchievements} unlocked</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Progress ke Level {level.level + 1}</span>
              <span>{level.currentXP} / {level.nextXP} XP</span>
            </div>
            <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-400 to-orange-500" style={{ width: `${xpProgress}%` }} />
            </div>
          </div>
        </div>

        {/* Daily Challenges & Spin */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-4">🎯 Daily Challenges</h3>
            <p className="text-xs text-slate-500 mb-4">Reset setiap hari pukul 00:00 WIB</p>
            <div className="space-y-3">
              {dailyChallenges.map(c => {
                const done = todayChallenges.find(t => t.id === c.id)?.completed;
                return (
                  <div key={c.id} className={`rounded-xl p-4 border ${done ? "bg-emerald-500/10 border-emerald-500/30" : "bg-slate-950 border-slate-800"}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center text-2xl">{c.icon}</div>
                      <div className="flex-1">
                        <p className="text-white font-semibold text-sm">{c.title}</p>
                        <p className="text-xs text-slate-400">{c.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-emerald-400 font-bold text-sm">+IDR {(c.reward / 1000).toFixed(0)}k</p>
                        <p className="text-purple-400 text-xs">+{c.xp} XP</p>
                        {done && <p className="text-emerald-500 text-xs mt-1">✓ Selesai</p>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Spin Wheel */}
          <div className="bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-orange-500/20 border border-purple-500/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
            <h3 className="text-white font-bold mb-3">🎰 Daily Spin</h3>
            <div className="relative w-40 h-40 mb-4">
              <div className={`w-full h-full rounded-full bg-gradient-conic from-emerald-500 via-yellow-500 via-purple-500 via-pink-500 via-cyan-500 to-emerald-500 ${spinning ? "animate-spin" : ""} transition-transform shadow-2xl`}
                style={{ background: "conic-gradient(#10b981, #f59e0b, #a855f7, #ec4899, #06b6d4, #ef4444, #10b981)" }}>
                <div className="absolute inset-2 rounded-full bg-slate-900 flex items-center justify-center">
                  <span className="text-3xl">🎁</span>
                </div>
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-0 h-0 border-l-8 border-r-8 border-t-12 border-l-transparent border-r-transparent border-t-yellow-400"></div>
            </div>
            {spinResult !== null && (
              <p className="text-emerald-400 font-bold mb-2 text-sm">
                +IDR {[10000, 25000, 50000, 100000, 5000, 250000, 15000, 75000][spinResult].toLocaleString("id-ID")} 🎉
              </p>
            )}
            <button
              onClick={spinWheel}
              disabled={spinning}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 text-white font-bold px-6 py-2 rounded-xl text-sm shadow-lg disabled:opacity-50"
            >
              {spinning ? "Spinning..." : "Spin Now!"}
            </button>
            <p className="text-[10px] text-slate-500 mt-2">1x per hari</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
          {[
            { id: "all", label: "Semua", icon: "🏆" },
            { id: "milestone", label: "Milestone", icon: "🎖️" },
            { id: "betting", label: "Betting", icon: "🎯" },
            { id: "skill", label: "Skill", icon: "🎲" },
            { id: "social", label: "Social", icon: "👥" },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as any)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold ${
                filter === f.id ? "bg-yellow-500 text-slate-900" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {f.icon} {f.label}
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(a => {
            const unlocked = user.unlockedAchievements.includes(a.id);
            return (
              <div
                key={a.id}
                className={`rounded-2xl p-5 border transition ${
                  unlocked
                    ? "bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/40"
                    : "bg-slate-900 border-slate-800 opacity-60 grayscale"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-5xl">{a.icon}</div>
                  {unlocked && <span className="text-emerald-400 text-xs font-bold bg-emerald-500/20 px-2 py-1 rounded-full">✓ Unlocked</span>}
                </div>
                <p className="text-white font-bold">{a.title}</p>
                <p className="text-xs text-slate-400 mb-3">{a.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                  <span className="text-purple-400 text-xs font-bold">+{a.xp} XP</span>
                  <span className="text-emerald-400 text-xs font-bold">+IDR {(a.reward / 1000).toFixed(0)}k</span>
                </div>
                {!unlocked && (() => {
                  // Calc progress
                  const conditions: Record<string, { curr: number; target: number }> = {
                    first_bet: { curr: stats.totalBets, target: 1 },
                    first_win: { curr: stats.wonBets, target: 1 },
                    five_wins: { curr: stats.wonBets, target: 5 },
                    ten_wins: { curr: stats.wonBets, target: 10 },
                    streak_3: { curr: stats.bestStreak, target: 3 },
                    streak_5: { curr: stats.bestStreak, target: 5 },
                    streak_10: { curr: stats.bestStreak, target: 10 },
                    big_odds: { curr: stats.highestOdds, target: 10 },
                    mega_odds: { curr: stats.highestOdds, target: 50 },
                    big_win: { curr: stats.highestWin, target: 1000000 },
                    huge_win: { curr: stats.highestWin, target: 10000000 },
                    ten_bets: { curr: stats.totalBets, target: 10 },
                    fifty_bets: { curr: stats.totalBets, target: 50 },
                    deposit_first: { curr: stats.totalDeposits, target: 1 },
                    loyal_3days: { curr: stats.daysActive, target: 3 },
                    loyal_7days: { curr: stats.daysActive, target: 7 },
                    loyal_30days: { curr: stats.daysActive, target: 30 },
                    multi_leg_5: { curr: stats.totalParlayLegs, target: 5 },
                    multi_leg_10: { curr: stats.totalParlayLegs, target: 10 },
                    profit_1m: { curr: stats.totalProfit, target: 1000000 },
                    profit_10m: { curr: stats.totalProfit, target: 10000000 },
                  };
                  const c = conditions[a.id];
                  if (!c) return null;
                  const pct = Math.min(100, (c.curr / c.target) * 100);
                  return (
                    <div className="mt-2">
                      <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-500" style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1">{c.curr.toLocaleString("id-ID")} / {c.target.toLocaleString("id-ID")}</p>
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
