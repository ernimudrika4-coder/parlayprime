import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from "react";
import { achievements, dailyChallenges, type AchievementStats } from "../data/achievements";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  vipTier: "Free" | "Premium" | "VIP";
  joinedAt: string;
  xp: number;
  unlockedAchievements: string[];
  completedChallenges: { date: string; ids: string[] };
  lastLogin: string;
  loginStreak: number;
  following: string[]; // tipster IDs
  language: "id" | "en";
  theme: "dark" | "light";
  soundEnabled: boolean;
  depositLimit: number; // daily
  lossLimit: number; // daily
  todayLoss: number;
  todayDeposit: number;
  selfExcludeUntil?: string;
}

export interface BetSelection {
  id: string;
  matchId: string;
  matchLabel: string;
  market: string;
  selection: string;
  odds: number;
}

export interface BetHistory {
  id: string;
  selections: BetSelection[];
  stake: number;
  totalOdds: number;
  potentialWin: number;
  status: "Pending" | "Won" | "Lost" | "Cashout";
  placedAt: string;
  settledAt?: string;
  actualWin?: number;
}

export interface Transaction {
  id: string;
  type: "Deposit" | "Withdraw" | "Bet" | "Win" | "Bonus" | "Achievement" | "Challenge";
  amount: number;
  status: "Success" | "Pending" | "Failed";
  date: string;
  note?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error" | "achievement";
  date: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  timestamp: string;
  suggestions?: string[];
}

interface AppContextType {
  user: User | null;
  selections: BetSelection[];
  history: BetHistory[];
  transactions: Transaction[];
  notifications: Notification[];
  chatMessages: ChatMessage[];
  currentPage: string;
  authModalOpen: boolean;
  authMode: "login" | "register";
  chatOpen: boolean;
  confetti: boolean;
  achievementToast: string | null;
  realityCheckShown: boolean;
  vipModalOpen: boolean;
  vipModalSource: string | null;

  setCurrentPage: (p: string) => void;
  setAuthModalOpen: (b: boolean) => void;
  setAuthMode: (m: "login" | "register") => void;
  setChatOpen: (b: boolean) => void;
  setRealityCheckShown: (b: boolean) => void;
  openVipModal: (source?: string) => void;
  setVipModalOpen: (b: boolean) => void;

  login: (email: string, password: string) => { success: boolean; message: string };
  register: (data: { name: string; email: string; phone: string; password: string }) => { success: boolean; message: string };
  logout: () => void;

  addSelection: (sel: BetSelection) => void;
  removeSelection: (id: string) => void;
  clearSelections: () => void;
  setSelections: (s: BetSelection[]) => void;
  placeBet: (stake: number) => { success: boolean; message: string };

  deposit: (amount: number, method: string) => { success: boolean; message: string };
  withdraw: (amount: number, method: string) => { success: boolean; message: string };
  updateUser: (patch: Partial<User>) => void;

  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  addNotification: (n: Omit<Notification, "id" | "date" | "read">) => void;

  sendChatMessage: (text: string) => void;
  clearChat: () => void;

  toggleFollow: (tipsterId: string) => void;

  triggerConfetti: () => void;
  playSound: (type: "win" | "click" | "alert") => void;

  getStats: () => AchievementStats;
  getCurrentStreak: () => number;
  todayChallenges: { id: string; completed: boolean }[];
}

const AppContext = createContext<AppContextType | null>(null);

const defaultUserExtras = (): Partial<User> => ({
  xp: 0,
  unlockedAchievements: [],
  completedChallenges: { date: new Date().toDateString(), ids: [] },
  lastLogin: new Date().toISOString(),
  loginStreak: 1,
  following: [],
  language: "id",
  theme: "dark",
  soundEnabled: true,
  depositLimit: 10000000,
  lossLimit: 5000000,
  todayLoss: 0,
  todayDeposit: 0,
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [selections, setSelections] = useState<BetSelection[]>([]);
  const [history, setHistory] = useState<BetHistory[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentPage, setCurrentPage] = useState("home");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [chatOpen, setChatOpen] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [achievementToast, setAchievementToast] = useState<string | null>(null);
  const [realityCheckShown, setRealityCheckShown] = useState(false);
  const [vipModalOpen, setVipModalOpen] = useState(false);
  const [vipModalSource, setVipModalSource] = useState<string | null>(null);
  const sessionStart = useRef(Date.now());

  const openVipModal = (source?: string) => {
    setVipModalSource(source || null);
    setVipModalOpen(true);
  };

  // Load from localStorage
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("parlay_user");
      const savedSelections = localStorage.getItem("parlay_selections");
      const savedHistory = localStorage.getItem("parlay_history");
      const savedTx = localStorage.getItem("parlay_transactions");
      const savedNotif = localStorage.getItem("parlay_notifications");
      const savedChat = localStorage.getItem("parlay_chat");

      if (savedUser) {
        const u = JSON.parse(savedUser);
        // Reset daily limits if new day
        const today = new Date().toDateString();
        const lastLoginDate = u.lastLogin ? new Date(u.lastLogin).toDateString() : "";
        if (lastLoginDate !== today) {
          u.todayLoss = 0;
          u.todayDeposit = 0;
          u.completedChallenges = { date: today, ids: [] };
          // Login streak
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          if (lastLoginDate === yesterday.toDateString()) {
            u.loginStreak = (u.loginStreak || 0) + 1;
          } else {
            u.loginStreak = 1;
          }
          u.lastLogin = new Date().toISOString();
        }
        setUser(u);
      }
      if (savedSelections) setSelections(JSON.parse(savedSelections));
      if (savedHistory) setHistory(JSON.parse(savedHistory));
      if (savedTx) setTransactions(JSON.parse(savedTx));
      if (savedNotif) setNotifications(JSON.parse(savedNotif));
      if (savedChat) setChatMessages(JSON.parse(savedChat));
    } catch (e) {
      console.warn("Load failed", e);
    }
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem("parlay_user", JSON.stringify(user));
    else localStorage.removeItem("parlay_user");
  }, [user]);

  useEffect(() => { localStorage.setItem("parlay_selections", JSON.stringify(selections)); }, [selections]);
  useEffect(() => { localStorage.setItem("parlay_history", JSON.stringify(history)); }, [history]);
  useEffect(() => { localStorage.setItem("parlay_transactions", JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem("parlay_notifications", JSON.stringify(notifications.slice(0, 50))); }, [notifications]);
  useEffect(() => { localStorage.setItem("parlay_chat", JSON.stringify(chatMessages.slice(-50))); }, [chatMessages]);

  // Apply theme
  useEffect(() => {
    document.documentElement.dataset.theme = user?.theme || "dark";
  }, [user?.theme]);

  // Reality check every 30 min
  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => {
      const minutes = Math.floor((Date.now() - sessionStart.current) / 60000);
      if (minutes > 0 && minutes % 30 === 0) {
        setRealityCheckShown(true);
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [user]);

  const playSound: AppContextType["playSound"] = (type) => {
    if (!user?.soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.value = 0.05;
      if (type === "win") {
        osc.frequency.value = 800;
        osc.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.start(); osc.stop(ctx.currentTime + 0.4);
      } else if (type === "click") {
        osc.frequency.value = 600;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        osc.start(); osc.stop(ctx.currentTime + 0.05);
      } else {
        osc.frequency.value = 400;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.start(); osc.stop(ctx.currentTime + 0.15);
      }
    } catch {}
  };

  const triggerConfetti = () => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 4000);
  };

  const addNotification: AppContextType["addNotification"] = (n) => {
    const newNotif: Notification = {
      ...n,
      id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev].slice(0, 50));
  };

  const getStats = (): AchievementStats => {
    const wonBets = history.filter(b => b.status === "Won").length;
    const lostBets = history.filter(b => b.status === "Lost").length;
    const totalProfit = history.reduce((acc, b) => acc + ((b.actualWin || 0) - b.stake), 0);
    const totalStaked = history.reduce((a, b) => a + b.stake, 0);
    const highestOdds = Math.max(0, ...history.filter(b => b.status === "Won").map(b => b.totalOdds));
    const highestWin = Math.max(0, ...history.map(b => b.actualWin || 0));
    const totalParlayLegs = Math.max(0, ...history.map(b => b.selections.length));
    const totalDeposits = transactions.filter(t => t.type === "Deposit").length;
    const bestStreak = getBestStreak();
    return {
      totalBets: history.length,
      wonBets,
      lostBets,
      currentStreak: getCurrentStreak(),
      bestStreak,
      totalProfit,
      totalStaked,
      highestOdds,
      highestWin,
      daysActive: user?.loginStreak || 0,
      totalDeposits,
      totalParlayLegs,
    };
  };

  const getCurrentStreak = () => {
    let streak = 0;
    for (const b of history) {
      if (b.status === "Won") streak++;
      else if (b.status === "Lost") break;
    }
    return streak;
  };

  const getBestStreak = () => {
    let best = 0, curr = 0;
    const settled = [...history].reverse().filter(b => b.status === "Won" || b.status === "Lost");
    for (const b of settled) {
      if (b.status === "Won") { curr++; best = Math.max(best, curr); }
      else curr = 0;
    }
    return best;
  };

  // Check achievements after state changes
  useEffect(() => {
    if (!user) return;
    const stats = getStats();
    const newlyUnlocked: string[] = [];
    for (const a of achievements) {
      if (!user.unlockedAchievements.includes(a.id) && a.check(stats)) {
        newlyUnlocked.push(a.id);
      }
    }
    if (newlyUnlocked.length > 0) {
      const totalReward = newlyUnlocked.reduce((acc, id) => acc + (achievements.find(a => a.id === id)?.reward || 0), 0);
      const totalXP = newlyUnlocked.reduce((acc, id) => acc + (achievements.find(a => a.id === id)?.xp || 0), 0);
      setUser({
        ...user,
        unlockedAchievements: [...user.unlockedAchievements, ...newlyUnlocked],
        balance: user.balance + totalReward,
        xp: (user.xp || 0) + totalXP,
      });
      newlyUnlocked.forEach((id) => {
        const a = achievements.find(x => x.id === id)!;
        setTransactions(prev => [{
          id: `tx-ach-${Date.now()}-${id}`,
          type: "Achievement",
          amount: a.reward,
          status: "Success",
          date: new Date().toISOString(),
          note: `🏆 ${a.title}`,
        }, ...prev]);
        addNotification({
          title: `🏆 Achievement: ${a.title}`,
          message: `${a.description} • +${a.xp} XP • +IDR ${a.reward.toLocaleString("id-ID")}`,
          type: "achievement",
        });
      });
      setAchievementToast(newlyUnlocked[0]);
      setTimeout(() => setAchievementToast(null), 5000);
      triggerConfetti();
      playSound("win");
    }
  }, [history, transactions.length]);

  // Today's challenges
  const todayChallenges = dailyChallenges.map(c => ({
    id: c.id,
    completed: user?.completedChallenges?.ids.includes(c.id) || false,
  }));

  const checkChallenges = (newHistory: BetHistory[]) => {
    if (!user) return;
    const today = new Date().toDateString();
    const todayBets = newHistory.filter(b => new Date(b.placedAt).toDateString() === today);
    const todayWins = todayBets.filter(b => b.status === "Won");
    const completed = user.completedChallenges?.ids || [];
    const newCompleted: string[] = [];

    if (!completed.includes("dc_3leg") && todayBets.some(b => b.selections.length >= 3)) newCompleted.push("dc_3leg");
    if (!completed.includes("dc_win") && todayWins.length >= 1) newCompleted.push("dc_win");
    if (!completed.includes("dc_5bet") && todayBets.length >= 5) newCompleted.push("dc_5bet");

    if (newCompleted.length > 0) {
      const totalReward = newCompleted.reduce((acc, id) => acc + (dailyChallenges.find(c => c.id === id)?.reward || 0), 0);
      const totalXP = newCompleted.reduce((acc, id) => acc + (dailyChallenges.find(c => c.id === id)?.xp || 0), 0);
      setUser({
        ...user,
        balance: user.balance + totalReward,
        xp: (user.xp || 0) + totalXP,
        completedChallenges: { date: today, ids: [...completed, ...newCompleted] },
      });
      newCompleted.forEach(id => {
        const c = dailyChallenges.find(x => x.id === id)!;
        setTransactions(prev => [{
          id: `tx-ch-${Date.now()}-${id}`,
          type: "Challenge",
          amount: c.reward,
          status: "Success",
          date: new Date().toISOString(),
          note: `🎯 ${c.title}`,
        }, ...prev]);
        addNotification({
          title: `🎯 Daily Challenge: ${c.title}`,
          message: `+${c.xp} XP • +IDR ${c.reward.toLocaleString("id-ID")}`,
          type: "achievement",
        });
      });
    }
  };

  const login: AppContextType["login"] = (email, password) => {
    if (!email || !password) return { success: false, message: "Email & password wajib diisi" };
    if (password.length < 4) return { success: false, message: "Password minimal 4 karakter" };

    const stored = localStorage.getItem(`parlay_account_${email.toLowerCase()}`);
    if (stored) {
      const acc = JSON.parse(stored);
      if (acc.password !== password) return { success: false, message: "Password salah" };
      const today = new Date().toDateString();
      const lastLogin = acc.user.lastLogin ? new Date(acc.user.lastLogin).toDateString() : "";
      const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
      const isYesterday = lastLogin === yesterday.toDateString();
      const updatedUser = {
        ...defaultUserExtras(),
        ...acc.user,
        lastLogin: new Date().toISOString(),
        loginStreak: lastLogin === today ? acc.user.loginStreak : isYesterday ? (acc.user.loginStreak || 0) + 1 : 1,
        todayLoss: lastLogin === today ? acc.user.todayLoss : 0,
        todayDeposit: lastLogin === today ? acc.user.todayDeposit : 0,
        completedChallenges: lastLogin === today ? acc.user.completedChallenges : { date: today, ids: [] },
      };
      setUser(updatedUser);
      addNotification({ title: "Login berhasil", message: `Selamat datang kembali, ${updatedUser.name}! 🔥 Streak: ${updatedUser.loginStreak} hari`, type: "success" });
      playSound("click");
      return { success: true, message: "Login berhasil" };
    }

    const demoUser: User = {
      id: `u-${Date.now()}`,
      name: email.split("@")[0],
      email,
      phone: "08000000000",
      balance: 500000,
      vipTier: "Free",
      joinedAt: new Date().toISOString(),
      ...defaultUserExtras(),
    } as User;
    setUser(demoUser);
    addNotification({ title: "Login Demo", message: "Login sebagai demo user dengan saldo IDR 500,000", type: "info" });
    return { success: true, message: "Login berhasil (demo mode)" };
  };

  const register: AppContextType["register"] = (data) => {
    if (!data.name || !data.email || !data.phone || !data.password) return { success: false, message: "Semua field wajib diisi" };
    if (!/\S+@\S+\.\S+/.test(data.email)) return { success: false, message: "Format email tidak valid" };
    if (data.password.length < 6) return { success: false, message: "Password minimal 6 karakter" };
    if (data.phone.length < 10) return { success: false, message: "Nomor HP tidak valid" };

    const existing = localStorage.getItem(`parlay_account_${data.email.toLowerCase()}`);
    if (existing) return { success: false, message: "Email sudah terdaftar, silakan login" };

    const newUser: User = {
      id: `u-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      balance: 100000,
      vipTier: "Free",
      joinedAt: new Date().toISOString(),
      ...defaultUserExtras(),
    } as User;
    localStorage.setItem(`parlay_account_${data.email.toLowerCase()}`, JSON.stringify({ user: newUser, password: data.password }));
    setUser(newUser);
    setTransactions((prev) => [{
      id: `tx-${Date.now()}`,
      type: "Bonus",
      amount: 100000,
      status: "Success",
      date: new Date().toISOString(),
      note: "Welcome Bonus",
    }, ...prev]);
    addNotification({ title: "🎉 Selamat datang!", message: "Akun berhasil dibuat. Bonus IDR 100,000 telah ditambahkan.", type: "success" });
    triggerConfetti();
    return { success: true, message: "Registrasi berhasil" };
  };

  const logout = () => {
    if (user) {
      const accKey = `parlay_account_${user.email.toLowerCase()}`;
      const stored = localStorage.getItem(accKey);
      if (stored) {
        const acc = JSON.parse(stored);
        localStorage.setItem(accKey, JSON.stringify({ ...acc, user }));
      }
    }
    setUser(null);
    setSelections([]);
    addNotification({ title: "Logout", message: "Anda telah keluar dari akun", type: "info" });
  };

  const updateUser: AppContextType["updateUser"] = (patch) => {
    if (!user) return;
    setUser({ ...user, ...patch });
  };

  const addSelection: AppContextType["addSelection"] = (sel) => {
    setSelections((prev) => {
      const filtered = prev.filter((s) => !(s.matchId === sel.matchId && s.market.split("-")[0] === sel.market.split("-")[0]));
      return [...filtered, sel];
    });
    playSound("click");
  };

  const removeSelection = (id: string) => setSelections((prev) => prev.filter((s) => s.id !== id));
  const clearSelections = () => setSelections([]);

  const placeBet: AppContextType["placeBet"] = (stake) => {
    if (!user) return { success: false, message: "Silakan login terlebih dahulu" };

    if (user.selfExcludeUntil && new Date(user.selfExcludeUntil) > new Date()) {
      const until = new Date(user.selfExcludeUntil).toLocaleString("id-ID");
      return { success: false, message: `Akun di-exclude hingga ${until}` };
    }

    if (selections.length === 0) return { success: false, message: "Belum ada pilihan parlay" };
    if (stake < 10000) return { success: false, message: "Minimal taruhan IDR 10,000" };
    if (stake > user.balance) return { success: false, message: "Saldo tidak mencukupi" };

    if (user.lossLimit > 0 && (user.todayLoss + stake) > user.lossLimit) {
      return { success: false, message: `Loss limit harian (IDR ${user.lossLimit.toLocaleString("id-ID")}) terlampaui. Cooling period diperlukan.` };
    }

    const totalOdds = selections.reduce((a, s) => a * s.odds, 1);
    const potentialWin = stake * totalOdds;

    const bet: BetHistory = {
      id: `bet-${Date.now()}`,
      selections: [...selections],
      stake,
      totalOdds,
      potentialWin,
      status: "Pending",
      placedAt: new Date().toISOString(),
    };

    const newHistory = [bet, ...history];
    setHistory(newHistory);
    setUser({ ...user, balance: user.balance - stake });
    setTransactions((prev) => [{
      id: `tx-${Date.now()}`,
      type: "Bet",
      amount: -stake,
      status: "Success",
      date: new Date().toISOString(),
      note: `Parlay ${selections.length} pilihan`,
    }, ...prev]);
    setSelections([]);
    addNotification({
      title: "✅ Tiket Parlay Dipasang",
      message: `${selections.length} pilihan • odds ${totalOdds.toFixed(2)}x • potensi IDR ${potentialWin.toLocaleString("id-ID")}`,
      type: "success",
    });
    playSound("click");
    checkChallenges(newHistory);

    const delay = 8000 + Math.random() * 7000;
    setTimeout(() => {
      const winProb = Math.max(0.15, Math.min(0.75, 1 / Math.sqrt(totalOdds)));
      const won = Math.random() < winProb;

      setHistory((prev) => {
        const updated = prev.map((b) => b.id === bet.id ? {
          ...b,
          status: won ? "Won" as const : "Lost" as const,
          settledAt: new Date().toISOString(),
          actualWin: won ? potentialWin : 0,
        } : b);
        checkChallenges(updated);
        return updated;
      });

      if (won) {
        setUser((prev) => prev ? { ...prev, balance: prev.balance + potentialWin } : prev);
        setTransactions((prev) => [{
          id: `tx-${Date.now()}`,
          type: "Win",
          amount: potentialWin,
          status: "Success",
          date: new Date().toISOString(),
          note: `Parlay menang!`,
        }, ...prev]);
        addNotification({ title: "🎉 PARLAY MENANG!", message: `Selamat! Anda mendapat IDR ${potentialWin.toLocaleString("id-ID")}`, type: "success" });
        triggerConfetti();
        playSound("win");
      } else {
        setUser((prev) => prev ? { ...prev, todayLoss: (prev.todayLoss || 0) + stake } : prev);
        addNotification({ title: "💔 Parlay Kalah", message: `Sayang sekali, parlay tidak masuk. Coba strategi lain.`, type: "error" });
        playSound("alert");
      }
    }, delay);

    return { success: true, message: "Tiket parlay berhasil dipasang!" };
  };

  const deposit: AppContextType["deposit"] = (amount, method) => {
    if (!user) return { success: false, message: "Silakan login terlebih dahulu" };
    if (amount < 50000) return { success: false, message: "Minimal deposit IDR 50,000" };
    if (amount > 100000000) return { success: false, message: "Maksimal deposit IDR 100,000,000" };

    if (user.depositLimit > 0 && (user.todayDeposit + amount) > user.depositLimit) {
      return { success: false, message: `Deposit limit harian (IDR ${user.depositLimit.toLocaleString("id-ID")}) terlampaui` };
    }

    setUser({ ...user, balance: user.balance + amount, todayDeposit: (user.todayDeposit || 0) + amount });
    setTransactions((prev) => [{
      id: `tx-${Date.now()}`,
      type: "Deposit",
      amount,
      status: "Success",
      date: new Date().toISOString(),
      note: `via ${method}`,
    }, ...prev]);
    addNotification({ title: "💰 Deposit Berhasil", message: `IDR ${amount.toLocaleString("id-ID")} via ${method} masuk ke saldo`, type: "success" });
    playSound("win");
    return { success: true, message: "Deposit berhasil" };
  };

  const withdraw: AppContextType["withdraw"] = (amount, method) => {
    if (!user) return { success: false, message: "Silakan login terlebih dahulu" };
    if (amount < 100000) return { success: false, message: "Minimal withdraw IDR 100,000" };
    if (amount > user.balance) return { success: false, message: "Saldo tidak mencukupi" };

    setUser({ ...user, balance: user.balance - amount });
    setTransactions((prev) => [{
      id: `tx-${Date.now()}`,
      type: "Withdraw",
      amount: -amount,
      status: "Pending",
      date: new Date().toISOString(),
      note: `ke ${method}`,
    }, ...prev]);
    addNotification({ title: "📤 Withdraw Diproses", message: `IDR ${amount.toLocaleString("id-ID")} ke ${method} diproses 1-3 jam`, type: "info" });
    return { success: true, message: "Withdraw diproses" };
  };

  const markNotificationRead = (id: string) =>
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const clearAllNotifications = () => setNotifications([]);

  const toggleFollow = (tipsterId: string) => {
    if (!user) return;
    const following = user.following.includes(tipsterId)
      ? user.following.filter(id => id !== tipsterId)
      : [...user.following, tipsterId];
    setUser({ ...user, following });
    addNotification({
      title: user.following.includes(tipsterId) ? "Unfollow" : "✅ Following",
      message: user.following.includes(tipsterId) ? "Anda berhenti mengikuti tipster" : "Anda akan dapat notif setiap tipster pasang bet baru",
      type: "info",
    });
  };

  const sendChatMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      role: "user",
      text,
      timestamp: new Date().toISOString(),
    };
    setChatMessages(prev => [...prev, userMsg]);

    // Simulate AI response
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = "";
      let suggestions: string[] = [];

      if (lower.includes("analisa") || lower.includes("analisis")) {
        reply = "📊 Berdasarkan data terkini, Real Madrid memiliki 82% home win rate dengan rata-rata 2.8 gol/match. Barcelona unggul di possession tapi defense rapuh tandang. Rekomendasi: BTTS Yes + Over 2.5 dengan odds gabungan sekitar 2.40x. Confidence level 88%.";
        suggestions = ["Buatkan parlay", "Lihat statistik H2H", "Top tips hari ini"];
      } else if (lower.includes("parlay") && (lower.includes("buat") || lower.includes("generate") || lower.includes("rekomendasi"))) {
        reply = "🎯 Saya merekomendasikan parlay konservatif: Bayern Munich Win (1.55) + Real Madrid Win (2.10) + PSG Win (1.45). Total odds: 4.72x. Win probability ±42%. Stake yang disarankan: 2% dari bankroll.";
        suggestions = ["Tampilkan di builder", "Variasi agresif", "Coba combo BTTS"];
      } else if (lower.includes("kelly") || lower.includes("stake")) {
        reply = "💰 Kelly Criterion: f = (bp - q) / b. Untuk odds 2.0 dengan win rate 55%: stake optimal = 10% bankroll. TAPI gunakan fractional Kelly (1/4 atau 1/2) untuk reduce variance. Untuk bankroll IDR 1jt, stake = IDR 25,000 - 50,000.";
        suggestions = ["Kalkulator Kelly", "Buka bankroll tools"];
      } else if (lower.includes("statistik") || lower.includes("stats") || lower.includes("win rate")) {
        reply = "📈 Bayern Munich di kandang musim ini: 17W-2D-1L (88% WR), Avg 3.2 goals/match, BTTS 65%, Clean Sheet 53%. Tandang mereka: 72% WR. Cocok untuk parlay 1X2 conservatif.";
        suggestions = ["Lihat tim lain", "Best matches hari ini"];
      } else if (lower.includes("kenapa") && (lower.includes("kalah") || lower.includes("rugi"))) {
        reply = "🧠 Pola yang saya deteksi: 70% kekalahan Anda terjadi pada parlay 4+ leg dengan odds di atas 8x. Saran: kurangi jumlah leg ke 2-3, fokus value bet pada odds 1.50-2.50, gunakan Kelly fractional 1/4 untuk stake.";
        suggestions = ["Lihat statistik saya", "Tips improvement"];
      } else if (lower.includes("tips") || lower.includes("hari ini")) {
        reply = "🔥 Top 3 picks hari ini:\n1. Bayern vs Dortmund — Over 2.5 (1.50) — Conf 93%\n2. Real Madrid vs Barca — BTTS Yes (1.55) — Conf 91%\n3. PSG vs Marseille — PSG Win (1.45) — Conf 88%\n\nCombo 3 ini = 3.36x odds";
        suggestions = ["Tambahkan ke parlay", "Detail per match"];
      } else if (lower.includes("halo") || lower.includes("hi") || lower.includes("hai")) {
        reply = "👋 Halo! Saya ParlayBot, asisten AI Anda. Saya bisa bantu analisa match, buatkan rekomendasi parlay, jelaskan strategi, hingga analisa pola taruhan Anda. Mau coba apa?";
        suggestions = ["Tips hari ini", "Buatkan parlay", "Analisa Real Madrid"];
      } else {
        reply = "💡 Saya dapat membantu Anda dengan:\n• Analisa match dan statistik tim\n• Rekomendasi parlay sesuai risk profile\n• Strategi bankroll management & Kelly Criterion\n• Tips harian dari AI engine\n• Analisa pola taruhan personal\n\nCoba tanya tentang salah satunya!";
        suggestions = ["Tips hari ini", "Buatkan parlay", "Kelly Calculator"];
      }

      const botMsg: ChatMessage = {
        id: `m-${Date.now() + 1}`,
        role: "bot",
        text: reply,
        timestamp: new Date().toISOString(),
        suggestions,
      };
      setChatMessages(prev => [...prev, botMsg]);
    }, 800 + Math.random() * 800);
  };

  const clearChat = () => setChatMessages([]);

  return (
    <AppContext.Provider
      value={{
        user, selections, history, transactions, notifications, chatMessages,
        currentPage, authModalOpen, authMode, chatOpen, confetti, achievementToast, realityCheckShown,
        vipModalOpen, vipModalSource,
        setCurrentPage, setAuthModalOpen, setAuthMode, setChatOpen, setRealityCheckShown,
        openVipModal, setVipModalOpen,
        login, register, logout,
        addSelection, removeSelection, clearSelections, setSelections, placeBet,
        deposit, withdraw, updateUser,
        markNotificationRead, clearAllNotifications, addNotification,
        sendChatMessage, clearChat,
        toggleFollow,
        triggerConfetti, playSound,
        getStats, getCurrentStreak,
        todayChallenges,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
