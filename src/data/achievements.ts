export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xp: number;
  reward: number; // bonus IDR
  category: "betting" | "social" | "milestone" | "skill";
  check: (stats: AchievementStats) => boolean;
}

export interface AchievementStats {
  totalBets: number;
  wonBets: number;
  lostBets: number;
  currentStreak: number;
  bestStreak: number;
  totalProfit: number;
  totalStaked: number;
  highestOdds: number;
  highestWin: number;
  daysActive: number;
  totalDeposits: number;
  totalParlayLegs: number;
}

export const achievements: Achievement[] = [
  { id: "first_bet", title: "First Bet", description: "Pasang taruhan pertama", icon: "🎯", xp: 50, reward: 10000, category: "milestone", check: (s) => s.totalBets >= 1 },
  { id: "first_win", title: "First Win", description: "Menangkan parlay pertama", icon: "🏆", xp: 100, reward: 25000, category: "milestone", check: (s) => s.wonBets >= 1 },
  { id: "five_wins", title: "Hot Streak", description: "Menang 5 parlay", icon: "🔥", xp: 250, reward: 50000, category: "betting", check: (s) => s.wonBets >= 5 },
  { id: "ten_wins", title: "Pro Bettor", description: "Menang 10 parlay", icon: "💎", xp: 500, reward: 100000, category: "betting", check: (s) => s.wonBets >= 10 },
  { id: "streak_3", title: "3 in a Row", description: "Menang 3x berturut-turut", icon: "⚡", xp: 200, reward: 40000, category: "skill", check: (s) => s.bestStreak >= 3 },
  { id: "streak_5", title: "5 in a Row", description: "Menang 5x berturut-turut", icon: "⚡⚡", xp: 500, reward: 100000, category: "skill", check: (s) => s.bestStreak >= 5 },
  { id: "streak_10", title: "Unstoppable", description: "Menang 10x berturut-turut", icon: "👑", xp: 1500, reward: 500000, category: "skill", check: (s) => s.bestStreak >= 10 },
  { id: "big_odds", title: "Odds Hunter", description: "Menang parlay dengan odds 10x+", icon: "🎰", xp: 400, reward: 75000, category: "skill", check: (s) => s.highestOdds >= 10 },
  { id: "mega_odds", title: "Lottery Winner", description: "Menang parlay dengan odds 50x+", icon: "💰", xp: 2000, reward: 1000000, category: "skill", check: (s) => s.highestOdds >= 50 },
  { id: "big_win", title: "Big Spender", description: "Menang IDR 1jt+ dalam 1 parlay", icon: "💵", xp: 600, reward: 100000, category: "betting", check: (s) => s.highestWin >= 1000000 },
  { id: "huge_win", title: "Millionaire", description: "Menang IDR 10jt+ dalam 1 parlay", icon: "🤑", xp: 3000, reward: 2000000, category: "betting", check: (s) => s.highestWin >= 10000000 },
  { id: "ten_bets", title: "Active Player", description: "Pasang 10 taruhan", icon: "📊", xp: 150, reward: 25000, category: "betting", check: (s) => s.totalBets >= 10 },
  { id: "fifty_bets", title: "Veteran", description: "Pasang 50 taruhan", icon: "🎖️", xp: 750, reward: 150000, category: "betting", check: (s) => s.totalBets >= 50 },
  { id: "deposit_first", title: "Welcome Aboard", description: "Lakukan deposit pertama", icon: "💳", xp: 100, reward: 20000, category: "milestone", check: (s) => s.totalDeposits >= 1 },
  { id: "loyal_3days", title: "Loyal 3 Days", description: "Login 3 hari berturut", icon: "📅", xp: 100, reward: 15000, category: "milestone", check: (s) => s.daysActive >= 3 },
  { id: "loyal_7days", title: "Loyal Week", description: "Login 7 hari berturut", icon: "🗓️", xp: 300, reward: 50000, category: "milestone", check: (s) => s.daysActive >= 7 },
  { id: "loyal_30days", title: "Loyal Month", description: "Login 30 hari berturut", icon: "🏅", xp: 1500, reward: 250000, category: "milestone", check: (s) => s.daysActive >= 30 },
  { id: "multi_leg_5", title: "Risk Taker", description: "Pasang parlay 5+ leg", icon: "🎲", xp: 200, reward: 30000, category: "skill", check: (s) => s.totalParlayLegs >= 5 },
  { id: "multi_leg_10", title: "Daredevil", description: "Pasang parlay 10+ leg", icon: "🚀", xp: 500, reward: 100000, category: "skill", check: (s) => s.totalParlayLegs >= 10 },
  { id: "profit_1m", title: "Profitable", description: "Total profit IDR 1jt+", icon: "📈", xp: 400, reward: 75000, category: "betting", check: (s) => s.totalProfit >= 1000000 },
  { id: "profit_10m", title: "Highly Profitable", description: "Total profit IDR 10jt+", icon: "💹", xp: 1500, reward: 500000, category: "betting", check: (s) => s.totalProfit >= 10000000 },
];

export const dailyChallenges = [
  { id: "dc_3leg", title: "Pasang Parlay 3-Leg", description: "Pasang minimal 1 parlay dengan 3 atau lebih pilihan", reward: 25000, xp: 50, icon: "🎯" },
  { id: "dc_win", title: "Menangkan 1 Parlay", description: "Raih kemenangan pada minimal 1 parlay hari ini", reward: 50000, xp: 100, icon: "🏆" },
  { id: "dc_5bet", title: "Active Day", description: "Pasang minimal 5 taruhan hari ini", reward: 30000, xp: 75, icon: "⚡" },
  { id: "dc_analyze", title: "Smart Player", description: "Lihat 3 analisis match yang berbeda", reward: 15000, xp: 25, icon: "🧠" },
];

export function getLevelFromXP(xp: number): { level: number; currentXP: number; nextXP: number; title: string } {
  const titles = ["Rookie", "Amatir", "Hobbyist", "Skilled", "Expert", "Master", "Grandmaster", "Legend", "Mythic", "Immortal"];
  let level = 1;
  let needed = 100;
  let cumulative = 0;
  while (xp >= cumulative + needed && level < 100) {
    cumulative += needed;
    level++;
    needed = Math.floor(100 * Math.pow(1.15, level - 1));
  }
  const title = titles[Math.min(Math.floor(level / 5), titles.length - 1)];
  return { level, currentXP: xp - cumulative, nextXP: needed, title };
}
