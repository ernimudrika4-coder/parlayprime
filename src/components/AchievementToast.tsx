import { useApp } from "../context/AppContext";
import { achievements } from "../data/achievements";

export default function AchievementToast() {
  const { achievementToast } = useApp();
  if (!achievementToast) return null;
  const a = achievements.find(x => x.id === achievementToast);
  if (!a) return null;

  return (
    <div className="fixed top-1/4 left-1/2 -translate-x-1/2 z-[160] animate-achievement-pop pointer-events-none">
      <div className="bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-600 rounded-3xl p-6 shadow-2xl shadow-yellow-500/50 max-w-xs text-center border-4 border-yellow-300">
        <p className="text-xs text-white/80 font-bold tracking-widest mb-1">🏆 ACHIEVEMENT UNLOCKED</p>
        <div className="text-7xl mb-2 animate-bounce">{a.icon}</div>
        <p className="text-2xl font-black text-white mb-1">{a.title}</p>
        <p className="text-sm text-white/90 mb-3">{a.description}</p>
        <div className="flex justify-center gap-3 text-sm">
          <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-white font-bold">+{a.xp} XP</span>
          <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-white font-bold">+IDR {(a.reward / 1000).toFixed(0)}k</span>
        </div>
      </div>
    </div>
  );
}
