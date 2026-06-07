export interface Market {
  id: string;
  name: string;
  home?: number;
  draw?: number;
  away?: number;
  over?: number;
  under?: number;
  line?: string;
  yes?: number;
  no?: number;
}

export interface Match {
  id: string;
  league: string;
  leagueLogo: string;
  country: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  date: string;
  time: string;
  status: "upcoming" | "live" | "finished";
  homeScore?: number;
  awayScore?: number;
  minute?: number;
  markets: Market[];
  formHome: string[];
  formAway: string[];
  homeWinRate: number;
  awayWinRate: number;
  prediction: string;
  confidence: number;
}

export const matches: Match[] = [
  // === PREMIER LEAGUE ===
  {
    id: "m1",
    league: "Premier League",
    leagueLogo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    country: "England",
    homeTeam: "Manchester City",
    awayTeam: "Arsenal",
    homeLogo: "🔵",
    awayLogo: "🔴",
    date: "2026-04-25",
    time: "19:30",
    status: "upcoming",
    markets: [
      { id: "m1-1x2", name: "1X2", home: 1.85, draw: 3.60, away: 4.20 },
      { id: "m1-ou2", name: "O/U 1.5", over: 1.20, under: 4.50 },
      { id: "m1-ou3", name: "O/U 2.5", over: 1.70, under: 2.15 },
      { id: "m1-ou4", name: "O/U 3.5", over: 2.50, under: 1.52 },
      { id: "m1-hc1", name: "HDP -1.5", home: 2.30, away: 1.62, line: "-1.5" },
      { id: "m1-hc2", name: "HDP -2.5", home: 3.50, away: 1.28, line: "-2.5" },
      { id: "m1-btts", name: "BTTS", yes: 1.65, no: 2.20 },
      { id: "m1-cs", name: "Correct Score", home: 3.40, draw: 12.0, away: 10.0 },
    ],
    formHome: ["W", "W", "D", "W", "W"],
    formAway: ["W", "W", "W", "D", "W"],
    homeWinRate: 78,
    awayWinRate: 72,
    prediction: "Manchester City Win / Over 2.5",
    confidence: 86,
  },
  {
    id: "m2",
    league: "Premier League",
    leagueLogo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    country: "England",
    homeTeam: "Liverpool",
    awayTeam: "Chelsea",
    homeLogo: "🔴",
    awayLogo: "🔵",
    date: "2026-04-25",
    time: "16:30",
    status: "upcoming",
    markets: [
      { id: "m2-1x2", name: "1X2", home: 1.75, draw: 3.80, away: 4.50 },
      { id: "m2-ou3", name: "O/U 2.5", over: 1.75, under: 2.05 },
      { id: "m2-ou4", name: "O/U 3.5", over: 2.60, under: 1.48 },
      { id: "m2-hc1", name: "HDP -1", home: 2.15, away: 1.70, line: "-1" },
      { id: "m2-hc2", name: "HDP -1.5", home: 2.70, away: 1.45, line: "-1.5" },
      { id: "m2-btts", name: "BTTS", yes: 1.60, no: 2.30 },
      { id: "m2-cs", name: "Correct Score", home: 3.00, draw: 13.0, away: 11.0 },
    ],
    formHome: ["W", "D", "W", "W", "W"],
    formAway: ["D", "W", "L", "W", "W"],
    homeWinRate: 76,
    awayWinRate: 60,
    prediction: "Liverpool Win / BTTS Yes",
    confidence: 82,
  },
  {
    id: "m3",
    league: "Premier League",
    leagueLogo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    country: "England",
    homeTeam: "Tottenham",
    awayTeam: "Newcastle",
    homeLogo: "⚪",
    awayLogo: "⬛",
    date: "2026-04-26",
    time: "21:00",
    status: "upcoming",
    markets: [
      { id: "m3-1x2", name: "1X2", home: 2.10, draw: 3.50, away: 3.30 },
      { id: "m3-ou3", name: "O/U 2.5", over: 1.80, under: 2.00 },
      { id: "m3-hc1", name: "HDP -0.5", home: 1.95, away: 1.88, line: "-0.5" },
      { id: "m3-btts", name: "BTTS", yes: 1.70, no: 2.10 },
    ],
    formHome: ["D", "W", "L", "W", "D"],
    formAway: ["W", "W", "D", "W", "L"],
    homeWinRate: 58,
    awayWinRate: 62,
    prediction: "BTTS Yes / Over 2.5",
    confidence: 74,
  },
  {
    id: "m4",
    league: "Premier League",
    leagueLogo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    country: "England",
    homeTeam: "Aston Villa",
    awayTeam: "Man United",
    homeLogo: "🟤",
    awayLogo: "🔴",
    date: "2026-04-26",
    time: "18:45",
    status: "upcoming",
    markets: [
      { id: "m4-1x2", name: "1X2", home: 2.40, draw: 3.40, away: 2.90 },
      { id: "m4-ou3", name: "O/U 2.5", over: 1.72, under: 2.10 },
      { id: "m4-hc1", name: "HDP +0.5", home: 1.78, away: 2.05, line: "+0.5" },
      { id: "m4-btts", name: "BTTS", yes: 1.80, no: 1.95 },
    ],
    formHome: ["W", "D", "W", "L", "W"],
    formAway: ["L", "W", "D", "L", "W"],
    homeWinRate: 55,
    awayWinRate: 50,
    prediction: "Aston Villa Win",
    confidence: 68,
  },

  // === LA LIGA ===
  {
    id: "m5",
    league: "La Liga",
    leagueLogo: "🇪🇸",
    country: "Spain",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    homeLogo: "⚪",
    awayLogo: "🔵",
    date: "2026-04-25",
    time: "20:00",
    status: "upcoming",
    markets: [
      { id: "m5-1x2", name: "1X2", home: 2.10, draw: 3.40, away: 3.30 },
      { id: "m5-ou2", name: "O/U 1.5", over: 1.12, under: 6.50 },
      { id: "m5-ou3", name: "O/U 2.5", over: 1.60, under: 2.30 },
      { id: "m5-ou4", name: "O/U 3.5", over: 2.20, under: 1.65 },
      { id: "m5-hc1", name: "HDP -0.5", home: 2.05, away: 1.78, line: "-0.5" },
      { id: "m5-hc2", name: "HDP -1.5", home: 3.80, away: 1.25, line: "-1.5" },
      { id: "m5-btts", name: "BTTS", yes: 1.55, no: 2.40 },
      { id: "m5-cs", name: "Correct Score", home: 3.20, draw: 11.0, away: 10.5 },
    ],
    formHome: ["W", "W", "W", "W", "D"],
    formAway: ["W", "D", "W", "W", "W"],
    homeWinRate: 82,
    awayWinRate: 75,
    prediction: "BTTS Yes / Over 2.5",
    confidence: 91,
  },
  {
    id: "m6",
    league: "La Liga",
    leagueLogo: "🇪🇸",
    country: "Spain",
    homeTeam: "Atletico Madrid",
    awayTeam: "Sevilla",
    homeLogo: "🔴",
    awayLogo: "⚪",
    date: "2026-04-26",
    time: "19:00",
    status: "upcoming",
    markets: [
      { id: "m6-1x2", name: "1X2", home: 1.70, draw: 3.60, away: 4.80 },
      { id: "m6-ou3", name: "O/U 2.5", over: 2.00, under: 1.80 },
      { id: "m6-hc1", name: "HDP -1", home: 2.20, away: 1.65, line: "-1" },
      { id: "m6-btts", name: "BTTS", yes: 1.75, no: 2.00 },
    ],
    formHome: ["W", "W", "D", "W", "W"],
    formAway: ["L", "D", "W", "L", "D"],
    homeWinRate: 72,
    awayWinRate: 42,
    prediction: "Atletico Win / Under 2.5",
    confidence: 80,
  },
  {
    id: "m7",
    league: "La Liga",
    leagueLogo: "🇪🇸",
    country: "Spain",
    homeTeam: "Real Sociedad",
    awayTeam: "Athletic Bilbao",
    homeLogo: "🔵",
    awayLogo: "🔴",
    date: "2026-04-26",
    time: "21:00",
    status: "upcoming",
    markets: [
      { id: "m7-1x2", name: "1X2", home: 2.30, draw: 3.30, away: 3.10 },
      { id: "m7-ou3", name: "O/U 2.5", over: 2.10, under: 1.72 },
      { id: "m7-hc1", name: "HDP -0.5", home: 2.20, away: 1.65, line: "-0.5" },
      { id: "m7-btts", name: "BTTS", yes: 1.85, no: 1.90 },
    ],
    formHome: ["D", "W", "W", "L", "D"],
    formAway: ["W", "L", "W", "W", "D"],
    homeWinRate: 55,
    awayWinRate: 58,
    prediction: "Draw / Under 2.5",
    confidence: 65,
  },

  // === SERIE A ===
  {
    id: "m8",
    league: "Serie A",
    leagueLogo: "🇮🇹",
    country: "Italy",
    homeTeam: "Inter Milan",
    awayTeam: "Juventus",
    homeLogo: "🔵",
    awayLogo: "⚫",
    date: "2026-04-24",
    time: "18:45",
    status: "upcoming",
    markets: [
      { id: "m8-1x2", name: "1X2", home: 1.95, draw: 3.25, away: 4.00 },
      { id: "m8-ou3", name: "O/U 2.5", over: 1.90, under: 1.90 },
      { id: "m8-ou4", name: "O/U 3.5", over: 2.80, under: 1.42 },
      { id: "m8-hc1", name: "HDP -1", home: 2.50, away: 1.52, line: "-1" },
      { id: "m8-hc2", name: "HDP -1.5", home: 3.20, away: 1.32, line: "-1.5" },
      { id: "m8-btts", name: "BTTS", yes: 1.80, no: 1.95 },
      { id: "m8-cs", name: "Correct Score", home: 2.80, draw: 12.5, away: 13.0 },
    ],
    formHome: ["W", "W", "D", "W", "W"],
    formAway: ["D", "W", "L", "W", "D"],
    homeWinRate: 74,
    awayWinRate: 58,
    prediction: "Inter Milan Win",
    confidence: 79,
  },
  {
    id: "m9",
    league: "Serie A",
    leagueLogo: "🇮🇹",
    country: "Italy",
    homeTeam: "AC Milan",
    awayTeam: "Napoli",
    homeLogo: "🔴",
    awayLogo: "🔵",
    date: "2026-04-25",
    time: "20:45",
    status: "upcoming",
    markets: [
      { id: "m9-1x2", name: "1X2", home: 2.60, draw: 3.20, away: 2.70 },
      { id: "m9-ou3", name: "O/U 2.5", over: 1.65, under: 2.20 },
      { id: "m9-hc1", name: "HDP +0.5", home: 1.60, away: 2.30, line: "+0.5" },
      { id: "m9-btts", name: "BTTS", yes: 1.62, no: 2.25 },
    ],
    formHome: ["L", "W", "D", "W", "L"],
    formAway: ["W", "W", "W", "D", "W"],
    homeWinRate: 52,
    awayWinRate: 70,
    prediction: "Napoli Win / BTTS Yes",
    confidence: 75,
  },

  // === BUNDESLIGA ===
  {
    id: "m10",
    league: "Bundesliga",
    leagueLogo: "🇩🇪",
    country: "Germany",
    homeTeam: "Bayern Munich",
    awayTeam: "Dortmund",
    homeLogo: "🔴",
    awayLogo: "🟡",
    date: "2026-04-24",
    time: "17:30",
    status: "upcoming",
    markets: [
      { id: "m10-1x2", name: "1X2", home: 1.55, draw: 4.50, away: 5.50 },
      { id: "m10-ou3", name: "O/U 2.5", over: 1.50, under: 2.55 },
      { id: "m10-ou4", name: "O/U 3.5", over: 2.00, under: 1.80 },
      { id: "m10-hc1", name: "HDP -1", home: 1.90, away: 1.92, line: "-1" },
      { id: "m10-hc2", name: "HDP -1.5", home: 2.25, away: 1.62, line: "-1.5" },
      { id: "m10-hc3", name: "HDP -2", home: 3.20, away: 1.32, line: "-2" },
      { id: "m10-btts", name: "BTTS", yes: 1.45, no: 2.70 },
      { id: "m10-cs", name: "Correct Score", home: 2.20, draw: 16.0, away: 14.0 },
    ],
    formHome: ["W", "W", "W", "W", "W"],
    formAway: ["L", "W", "W", "D", "W"],
    homeWinRate: 88,
    awayWinRate: 65,
    prediction: "Bayern Win / Over 2.5 / BTTS Yes",
    confidence: 93,
  },
  {
    id: "m11",
    league: "Bundesliga",
    leagueLogo: "🇩🇪",
    country: "Germany",
    homeTeam: "Bayer Leverkusen",
    awayTeam: "RB Leipzig",
    homeLogo: "🔴",
    awayLogo: "🔵",
    date: "2026-04-25",
    time: "17:30",
    status: "upcoming",
    markets: [
      { id: "m11-1x2", name: "1X2", home: 1.80, draw: 3.70, away: 4.20 },
      { id: "m11-ou3", name: "O/U 2.5", over: 1.65, under: 2.25 },
      { id: "m11-hc1", name: "HDP -1", home: 2.30, away: 1.60, line: "-1" },
      { id: "m11-btts", name: "BTTS", yes: 1.58, no: 2.35 },
    ],
    formHome: ["W", "W", "W", "D", "W"],
    formAway: ["D", "L", "W", "W", "D"],
    homeWinRate: 75,
    awayWinRate: 55,
    prediction: "Leverkusen Win / Over 2.5",
    confidence: 78,
  },

  // === LIGUE 1 ===
  {
    id: "m12",
    league: "Ligue 1",
    leagueLogo: "🇫🇷",
    country: "France",
    homeTeam: "PSG",
    awayTeam: "Marseille",
    homeLogo: "🔵",
    awayLogo: "⚪",
    date: "2026-04-25",
    time: "21:00",
    status: "upcoming",
    markets: [
      { id: "m12-1x2", name: "1X2", home: 1.45, draw: 4.80, away: 6.50 },
      { id: "m12-ou3", name: "O/U 2.5", over: 1.65, under: 2.20 },
      { id: "m12-ou4", name: "O/U 3.5", over: 2.30, under: 1.60 },
      { id: "m12-hc1", name: "HDP -1.5", home: 1.85, away: 1.98, line: "-1.5" },
      { id: "m12-hc2", name: "HDP -2", home: 2.30, away: 1.62, line: "-2" },
      { id: "m12-btts", name: "BTTS", yes: 1.75, no: 2.05 },
      { id: "m12-cs", name: "Correct Score", home: 2.00, draw: 18.0, away: 16.0 },
    ],
    formHome: ["W", "W", "W", "W", "D"],
    formAway: ["W", "L", "W", "W", "D"],
    homeWinRate: 85,
    awayWinRate: 62,
    prediction: "PSG Win & Over 2.5",
    confidence: 88,
  },
  {
    id: "m13",
    league: "Ligue 1",
    leagueLogo: "🇫🇷",
    country: "France",
    homeTeam: "Lyon",
    awayTeam: "Monaco",
    homeLogo: "🔵",
    awayLogo: "🔴",
    date: "2026-04-26",
    time: "21:00",
    status: "upcoming",
    markets: [
      { id: "m13-1x2", name: "1X2", home: 2.50, draw: 3.40, away: 2.70 },
      { id: "m13-ou3", name: "O/U 2.5", over: 1.70, under: 2.10 },
      { id: "m13-hc1", name: "HDP +0.5", home: 1.55, away: 2.35, line: "+0.5" },
      { id: "m13-btts", name: "BTTS", yes: 1.68, no: 2.15 },
    ],
    formHome: ["D", "W", "L", "D", "W"],
    formAway: ["W", "D", "W", "W", "L"],
    homeWinRate: 48,
    awayWinRate: 55,
    prediction: "Monaco Win / BTTS",
    confidence: 66,
  },

  // === EREDIVISIE ===
  {
    id: "m14",
    league: "Eredivisie",
    leagueLogo: "🇳🇱",
    country: "Netherlands",
    homeTeam: "PSV",
    awayTeam: "Ajax",
    homeLogo: "🔴",
    awayLogo: "🔴",
    date: "2026-04-26",
    time: "16:45",
    status: "upcoming",
    markets: [
      { id: "m14-1x2", name: "1X2", home: 1.90, draw: 3.80, away: 3.80 },
      { id: "m14-ou3", name: "O/U 2.5", over: 1.50, under: 2.55 },
      { id: "m14-ou4", name: "O/U 3.5", over: 1.95, under: 1.85 },
      { id: "m14-hc1", name: "HDP -1", home: 2.50, away: 1.52, line: "-1" },
      { id: "m14-btts", name: "BTTS", yes: 1.40, no: 2.80 },
    ],
    formHome: ["W", "W", "W", "W", "W"],
    formAway: ["W", "W", "D", "W", "W"],
    homeWinRate: 80,
    awayWinRate: 78,
    prediction: "BTTS Yes / Over 3.5",
    confidence: 82,
  },

  // === PRIMERA DIVISION ARGENTINA ===
  {
    id: "m15",
    league: "Primera División",
    leagueLogo: "🇦🇷",
    country: "Argentina",
    homeTeam: "Boca Juniors",
    awayTeam: "River Plate",
    homeLogo: "🔵",
    awayLogo: "🔴",
    date: "2026-04-27",
    time: "02:00",
    status: "upcoming",
    markets: [
      { id: "m15-1x2", name: "1X2", home: 2.20, draw: 3.10, away: 3.30 },
      { id: "m15-ou3", name: "O/U 2.5", over: 2.00, under: 1.80 },
      { id: "m15-hc1", name: "HDP -0.5", home: 2.10, away: 1.72, line: "-0.5" },
      { id: "m15-btts", name: "BTTS", yes: 1.78, no: 1.98 },
    ],
    formHome: ["W", "D", "W", "L", "W"],
    formAway: ["W", "W", "L", "D", "W"],
    homeWinRate: 60,
    awayWinRate: 55,
    prediction: "Boca Juniors Win",
    confidence: 64,
  },

  // === BRASILEIRÃO ===
  {
    id: "m16",
    league: "Brasileirão",
    leagueLogo: "🇧🇷",
    country: "Brazil",
    homeTeam: "Flamengo",
    awayTeam: "Palmeiras",
    homeLogo: "🔴",
    awayLogo: "🟢",
    date: "2026-04-27",
    time: "00:00",
    status: "upcoming",
    markets: [
      { id: "m16-1x2", name: "1X2", home: 2.00, draw: 3.30, away: 3.60 },
      { id: "m16-ou3", name: "O/U 2.5", over: 1.85, under: 1.95 },
      { id: "m16-hc1", name: "HDP -0.5", home: 1.90, away: 1.92, line: "-0.5" },
      { id: "m16-btts", name: "BTTS", yes: 1.65, no: 2.20 },
    ],
    formHome: ["W", "W", "D", "W", "L"],
    formAway: ["W", "D", "W", "W", "W"],
    homeWinRate: 62,
    awayWinRate: 68,
    prediction: "Draw / BTTS Yes",
    confidence: 70,
  },
];

export interface ExpertPick {
  id: string;
  tipster: string;
  avatar: string;
  title: string;
  odds: number;
  stake: number;
  confidence: number;
  analysis: string;
  winStreak: number;
  roi: number;
}

export const expertPicks: ExpertPick[] = [
  {
    id: "p1",
    tipster: "Marco Analytica",
    avatar: "⚽",
    title: "Bayern Munich Win + BTTS Yes + Over 2.5",
    odds: 2.25,
    stake: 150,
    confidence: 93,
    analysis: "Bayern tampil dominan di Allianz Arena dengan rekor 88% home win rate. Pertahanan Dortmund rapuh tandang namun lini serang tajam — kombinasi sempurna untuk BTTS & Over 2.5.",
    winStreak: 7,
    roi: 32.5,
  },
  {
    id: "p2",
    tipster: "StatsKing",
    avatar: "👑",
    title: "Real Madrid Win + Over 2.5 Goals",
    odds: 2.35,
    stake: 200,
    confidence: 88,
    analysis: "El Clasico selalu menghadirkan gol. Real Madrid mencetak 2.8 gol/match di kandang, Barcelona 2.4. Head-to-head 7 laga terakhir selalu over 2.5.",
    winStreak: 5,
    roi: 28.1,
  },
  {
    id: "p3",
    tipster: "ParlayMaster",
    avatar: "🎯",
    title: "Man City + PSG + Inter — Combo 3 Tim",
    odds: 5.42,
    stake: 100,
    confidence: 81,
    analysis: "Parlay konservatif 3 laga kandang dengan odds solid. Ketiga tim unggul dalam kualitas skuad dan rekor kandang.",
    winStreak: 3,
    roi: 45.2,
  },
  {
    id: "p4",
    tipster: "GoalHunter",
    avatar: "🎯",
    title: "PSV vs Ajax — BTTS Yes + Over 3.5",
    odds: 2.10,
    stake: 120,
    confidence: 85,
    analysis: "Kedua tim punya rata-rata 3+ gol/match. H2H 8 dari 10 pertemuan terakhir berakhir BTTS. Eredivisie liga paling banyak gol di Eropa.",
    winStreak: 4,
    roi: 22.8,
  },
];

// Helper
export function getLeagues(): string[] {
  return ["All", ...Array.from(new Set(matches.map((m) => m.league)))];
}

export function getMatchesByLeague(league: string): Match[] {
  if (league === "All") return matches;
  return matches.filter((m) => m.league === league);
}
