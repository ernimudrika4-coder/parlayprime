import { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { getLevelFromXP } from "../data/achievements";

export default function Navbar() {
  const { user, selections, notifications, currentPage, setCurrentPage, setAuthModalOpen, setAuthMode, logout, updateUser, todayChallenges, clearAllNotifications, openVipModal } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const level = user ? getLevelFromXP(user.xp || 0) : null;
  const pendingChallenges = user ? todayChallenges.filter(c => !c.completed).length : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setUserMenuOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) setProductsOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const mainNav = [
    { id: "home", label: "Beranda" },
    { id: "parlay", label: "Parlay" },
    { id: "live", label: "🔴 Live", highlight: true },
    { id: "ai", label: "🤖 AI Gen", highlight: true },
    { id: "analysis", label: "Analisis" },
  ];

  const productsMenu = [
    { id: "analytics", label: "📊 Analytics Pro", desc: "Advanced charts & insights" },
    { id: "achievements", label: "🏆 Achievements", desc: "XP, badges & daily rewards" },
    { id: "leaderboard", label: "🏅 Leaderboard", desc: "Top bettor & tipster" },
    { id: "bankroll", label: "💎 Bankroll Tools", desc: "Kelly calc & projections" },
    { id: "strategies", label: "📚 Strategi", desc: "Pro betting strategies" },
    { id: "safety", label: "🛡️ Safety", desc: "Responsible gaming" },
  ];

  const go = (page: string) => {
    setCurrentPage(page);
    setMobileOpen(false);
    setUserMenuOpen(false);
    setProductsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleTheme = () => {
    updateUser({ theme: user?.theme === "dark" ? "light" : "dark" });
  };

  const toggleSound = () => {
    updateUser({ soundEnabled: !user?.soundEnabled });
  };

  return (
    <nav className={`fixed top-0 inset-x-0 z-40 transition-all ${
      scrolled || currentPage !== "home"
        ? "bg-slate-950/90 backdrop-blur-lg border-b border-slate-800"
        : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-2">
        <button onClick={() => go("home")} className="flex items-center gap-2 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-xl shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition">⚽</div>
          <div className="text-left hidden sm:block">
            <p className="text-white font-black text-lg leading-none">ParlayPro</p>
            <p className="text-[10px] text-emerald-400 tracking-widest">ANALYSIS & BID</p>
          </div>
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {mainNav.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                currentPage === item.id
                  ? "bg-emerald-500/15 text-emerald-400"
                  : item.highlight ? "text-yellow-400 hover:bg-slate-800/60"
                  : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800/60"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => openVipModal("navbar")}
            className="ml-2 px-3 py-1.5 rounded-lg text-sm font-bold transition bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white shadow-lg shadow-yellow-500/30 flex items-center gap-1"
          >
            👑 VIP
          </button>

          <div className="relative" ref={productsRef}>
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-emerald-400 hover:bg-slate-800/60 flex items-center gap-1"
            >
              Lainnya <span className="text-xs">▾</span>
            </button>
            {productsOpen && (
              <div className="absolute top-12 left-0 w-72 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
                {productsMenu.map(p => (
                  <button key={p.id} onClick={() => go(p.id)} className="w-full text-left px-4 py-3 hover:bg-slate-800 border-b border-slate-800 last:border-0">
                    <p className="text-white text-sm font-semibold">{p.label}</p>
                    <p className="text-[10px] text-slate-500">{p.desc}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {selections.length > 0 && (
            <button onClick={() => go("parlay")} className="relative bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-sm font-bold px-3 py-2 rounded-lg hover:bg-emerald-500/30 transition">
              🎟️ {selections.length}
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
            </button>
          )}

          {user && (
            <div className="relative" ref={notifRef}>
              <button onClick={() => setNotifOpen(!notifOpen)} className="relative w-10 h-10 rounded-lg bg-slate-800/80 border border-slate-700 hover:bg-slate-700 flex items-center justify-center text-lg">
                🔔
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-12 w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
                  <div className="p-3 border-b border-slate-800 flex justify-between items-center">
                    <p className="text-white font-bold text-sm">Notifikasi</p>
                    {notifications.length > 0 && (
                      <button onClick={clearAllNotifications} className="text-xs text-slate-400 hover:text-red-400">Clear all</button>
                    )}
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-slate-500 text-sm">
                        <p className="text-3xl mb-2">📭</p>
                        Belum ada notifikasi
                      </div>
                    ) : (
                      notifications.slice(0, 10).map((n) => (
                        <div key={n.id} className={`p-3 border-b border-slate-800 hover:bg-slate-800/50 ${!n.read ? "bg-slate-800/30" : ""}`}>
                          <p className="text-white text-sm font-semibold">{n.title}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{n.message}</p>
                          <p className="text-[10px] text-slate-600 mt-1">{new Date(n.date).toLocaleString("id-ID")}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {user ? (
            <div className="relative" ref={menuRef}>
              <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 bg-slate-800/80 border border-slate-700 hover:bg-slate-700 rounded-lg px-2 py-1.5 transition">
                <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-xs font-bold text-white">
                  {user.name[0].toUpperCase()}
                  {level && (
                    <span className="absolute -bottom-1 -right-1 text-[9px] bg-yellow-500 text-slate-900 font-black w-4 h-4 rounded-full flex items-center justify-center border border-slate-900">
                      {level.level}
                    </span>
                  )}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-white text-xs font-semibold leading-none">{user.name}</p>
                  <p className="text-emerald-400 text-[11px] font-bold mt-0.5">IDR {user.balance.toLocaleString("id-ID")}</p>
                </div>
                {pendingChallenges > 0 && (
                  <span className="hidden sm:flex w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
                )}
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-12 w-72 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
                  <div className="p-4 border-b border-slate-800 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10">
                    <p className="text-white font-bold">{user.name}</p>
                    <p className="text-xs text-slate-400">{user.email}</p>
                    {level && (
                      <>
                        <div className="mt-3 flex items-center justify-between text-xs">
                          <span className="text-yellow-400 font-bold">⭐ Lv {level.level} {level.title}</span>
                          <span className="text-slate-500">{level.currentXP}/{level.nextXP} XP</span>
                        </div>
                        <div className="mt-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-yellow-400 to-orange-500" style={{ width: `${(level.currentXP / level.nextXP) * 100}%` }}></div>
                        </div>
                      </>
                    )}
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[10px] text-slate-500 uppercase">Saldo</span>
                      <span className="text-emerald-400 font-bold">IDR {user.balance.toLocaleString("id-ID")}</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-[10px] text-slate-500 uppercase">Login Streak</span>
                      <span className="text-orange-400 font-bold">🔥 {user.loginStreak} hari</span>
                    </div>
                  </div>
                  <button onClick={() => go("dashboard")} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">📊 Dashboard</button>
                  <button onClick={() => go("achievements")} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 flex justify-between items-center">
                    🏆 Achievements
                    {pendingChallenges > 0 && <span className="text-[10px] bg-yellow-500 text-slate-900 font-bold px-1.5 rounded-full">{pendingChallenges}</span>}
                  </button>
                  <button onClick={() => go("wallet")} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">💰 Dompet & Deposit</button>
                  <button onClick={() => go("history")} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">📜 Riwayat</button>
                  <button onClick={() => go("analytics")} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">📈 Analytics Pro</button>
                  <button onClick={() => go("bankroll")} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">💎 Bankroll Tools</button>
                  <button onClick={() => go("leaderboard")} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">🏅 Leaderboard</button>
                  <button onClick={() => go("profile")} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">⚙️ Pengaturan</button>
                  <button onClick={() => go("safety")} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">🛡️ Safety Center</button>

                  <div className="border-t border-slate-800 px-4 py-2 flex justify-between items-center">
                    <button onClick={toggleTheme} className="text-xs text-slate-400 hover:text-white">
                      {user.theme === "dark" ? "🌙 Dark" : "☀️ Light"}
                    </button>
                    <button onClick={toggleSound} className="text-xs text-slate-400 hover:text-white">
                      {user.soundEnabled ? "🔊 Sound" : "🔇 Mute"}
                    </button>
                  </div>

                  <button onClick={() => { logout(); go("home"); }} className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 border-t border-slate-800">
                    🚪 Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button onClick={() => { setAuthMode("login"); setAuthModalOpen(true); }} className="hidden sm:block text-slate-300 hover:text-white text-sm font-medium px-3 py-2">Masuk</button>
              <button onClick={() => { setAuthMode("register"); setAuthModalOpen(true); }} className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold text-sm px-4 py-2 rounded-lg shadow-lg shadow-emerald-500/30">Daftar</button>
            </>
          )}

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white text-xl w-10 h-10 flex items-center justify-center">
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
          {[...mainNav, ...productsMenu].map((item) => (
            <button key={item.id} onClick={() => go(item.id)} className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm ${
              currentPage === item.id ? "bg-emerald-500/15 text-emerald-400" : "text-slate-300"
            }`}>
              {item.label}
            </button>
          ))}
          {user && (
            <>
              <div className="border-t border-slate-800 pt-2 mt-2">
                <button onClick={() => go("wallet")} className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-slate-300">💰 Dompet</button>
                <button onClick={() => go("profile")} className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-slate-300">⚙️ Pengaturan</button>
                <div className="flex gap-2 mt-2 px-3">
                  <button onClick={toggleTheme} className="flex-1 bg-slate-800 text-white text-xs py-2 rounded-lg">
                    {user.theme === "dark" ? "🌙 Dark" : "☀️ Light"}
                  </button>
                  <button onClick={toggleSound} className="flex-1 bg-slate-800 text-white text-xs py-2 rounded-lg">
                    {user.soundEnabled ? "🔊 Sound" : "🔇 Mute"}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
