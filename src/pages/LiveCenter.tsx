import { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { matches } from "../data/matches";

interface LiveMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  league: string;
  homeScore: number;
  awayScore: number;
  minute: number;
  status: "1H" | "HT" | "2H" | "FT";
  events: Array<{ minute: number; type: "goal" | "yellow" | "red" | "sub"; team: "home" | "away"; player: string }>;
  liveOdds: { home: number; draw: number; away: number; over: number; under: number };
  ballX: number;
  ballY: number;
  possession: number; // home %
  shots: { home: number; away: number };
  corners: { home: number; away: number };
}

const initialLiveMatches: LiveMatch[] = matches.slice(0, 4).map((m, i) => ({
  id: m.id,
  homeTeam: m.homeTeam,
  awayTeam: m.awayTeam,
  homeLogo: m.homeLogo,
  awayLogo: m.awayLogo,
  league: m.league,
  homeScore: [1, 0, 2, 1][i],
  awayScore: [0, 1, 1, 1][i],
  minute: [23, 41, 67, 89][i],
  status: (["1H", "1H", "2H", "2H"][i] as LiveMatch["status"]),
  events: [
    { minute: 12, type: "goal", team: "home", player: "Star Player" },
    { minute: 34, type: "yellow", team: "away", player: "Defender" },
  ],
  liveOdds: { home: (m.markets.find(mk => mk.name === "1X2")?.home || 2.0) * 0.9, draw: (m.markets.find(mk => mk.name === "1X2")?.draw || 3.5) * 1.1, away: (m.markets.find(mk => mk.name === "1X2")?.away || 3.5) * 1.05, over: (m.markets.find(mk => mk.name === "O/U 2.5")?.over || 1.8) * 0.95, under: (m.markets.find(mk => mk.name === "O/U 2.5")?.under || 2.0) * 1.1 },
  ballX: 50,
  ballY: 50,
  possession: 50 + (Math.random() - 0.5) * 30,
  shots: { home: Math.floor(Math.random() * 8) + 2, away: Math.floor(Math.random() * 8) + 2 },
  corners: { home: Math.floor(Math.random() * 5), away: Math.floor(Math.random() * 5) },
}));

export default function LiveCenter() {
  const { addSelection, addNotification, setCurrentPage, playSound, triggerConfetti, openVipModal } = useApp();
  const [liveMatches, setLiveMatches] = useState(initialLiveMatches);
  const [selectedId, setSelectedId] = useState(initialLiveMatches[0].id);
  const lastEventTime = useRef(Date.now());

  const selected = liveMatches.find(m => m.id === selectedId)!;

  // Live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMatches(prev => prev.map(m => {
        const status: LiveMatch["status"] = m.status;
        if (status === "FT" || status === "HT") return m;

        const newMinute = Math.min(90, m.minute + 1);
        let newStatus: LiveMatch["status"] = status;
        if (newMinute >= 45 && newMinute < 50 && status === "1H") newStatus = "HT";
        else if (newMinute >= 90) newStatus = "FT";
        else if (newMinute > 45 && status === "1H") newStatus = "2H";

        // Random goal chance
        const goalChance = Math.random();
        let homeScore = m.homeScore;
        let awayScore = m.awayScore;
        const newEvents = [...m.events];

        if (goalChance < 0.04 && Date.now() - lastEventTime.current > 15000) {
          const isHome = Math.random() < 0.5;
          if (isHome) homeScore++;
          else awayScore++;
          newEvents.push({
            minute: newMinute,
            type: "goal",
            team: isHome ? "home" : "away",
            player: ["Striker", "Midfielder", "Winger", "Forward"][Math.floor(Math.random() * 4)],
          });
          lastEventTime.current = Date.now();
          if (m.id === selectedId) {
            playSound("win");
            addNotification({
              title: "⚽ GOAL!",
              message: `${isHome ? m.homeTeam : m.awayTeam} mencetak gol di menit ${newMinute}! Skor ${homeScore}-${awayScore}`,
              type: "success",
            });
          }
        } else if (goalChance < 0.08 && Date.now() - lastEventTime.current > 10000) {
          const isHome = Math.random() < 0.5;
          newEvents.push({
            minute: newMinute,
            type: Math.random() < 0.85 ? "yellow" : "red",
            team: isHome ? "home" : "away",
            player: "Player",
          });
          lastEventTime.current = Date.now();
        }

        return {
          ...m,
          minute: newMinute,
          status: newStatus,
          homeScore,
          awayScore,
          events: newEvents.slice(-10),
          ballX: 20 + Math.random() * 60,
          ballY: 20 + Math.random() * 60,
          possession: Math.max(30, Math.min(70, m.possession + (Math.random() - 0.5) * 5)),
          liveOdds: {
            home: Math.max(1.1, m.liveOdds.home + (Math.random() - 0.5) * 0.1),
            draw: Math.max(1.1, m.liveOdds.draw + (Math.random() - 0.5) * 0.1),
            away: Math.max(1.1, m.liveOdds.away + (Math.random() - 0.5) * 0.1),
            over: Math.max(1.1, m.liveOdds.over + (Math.random() - 0.5) * 0.1),
            under: Math.max(1.1, m.liveOdds.under + (Math.random() - 0.5) * 0.1),
          },
          shots: {
            home: Math.random() < 0.1 ? m.shots.home + 1 : m.shots.home,
            away: Math.random() < 0.1 ? m.shots.away + 1 : m.shots.away,
          },
        };
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, [selectedId]);

  const handleLiveBet = (selection: string, odds: number, market: string) => {
    addSelection({
      id: `live-${selected.id}-${market}-${Date.now()}`,
      matchId: selected.id,
      matchLabel: `🔴 LIVE: ${selected.homeTeam} ${selected.homeScore}-${selected.awayScore} ${selected.awayTeam}`,
      market: `LIVE-${market}`,
      selection,
      odds,
    });
    addNotification({ title: "✅ Live bet ditambahkan", message: `${selection} @ ${odds.toFixed(2)}`, type: "success" });
    triggerConfetti();
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span className="text-red-400 font-bold text-sm tracking-widest">LIVE NOW</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white">⚽ Live Match Center</h1>
            <p className="text-slate-400 text-sm">Real-time scores • In-play betting • Live odds movement</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Matches Live</p>
            <p className="text-2xl font-black text-emerald-400">{liveMatches.filter(m => m.status !== "FT").length}</p>
          </div>
        </div>

        {/* Match Selector */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {liveMatches.map(m => (
            <button
              key={m.id}
              onClick={() => setSelectedId(m.id)}
              className={`whitespace-nowrap flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                selectedId === m.id ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{m.homeLogo}</span>
                <span className="font-bold text-sm">{m.homeScore}-{m.awayScore}</span>
                <span className="text-xl">{m.awayLogo}</span>
              </div>
              <div className="text-left">
                <p className="text-[10px] opacity-70">{m.status === "FT" ? "FULL TIME" : m.status === "HT" ? "HALF TIME" : `${m.minute}'`}</p>
                <p className="text-xs font-semibold">{m.homeTeam.split(" ")[0]} vs {m.awayTeam.split(" ")[0]}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Live View */}
          <div className="lg:col-span-2 space-y-4">
            {/* Score Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-500 uppercase">{selected.league}</span>
                <span className="text-xs font-bold text-red-400">
                  {selected.status === "FT" ? "✓ FT" : selected.status === "HT" ? "⏸ HT" : `🔴 ${selected.minute}'`}
                </span>
              </div>
              <div className="grid grid-cols-3 items-center py-4">
                <div className="text-center">
                  <div className="text-5xl mb-2">{selected.homeLogo}</div>
                  <p className="text-white font-bold text-sm md:text-base">{selected.homeTeam}</p>
                </div>
                <div className="text-center">
                  <p className="text-5xl md:text-7xl font-black text-white tabular-nums">
                    {selected.homeScore} <span className="text-slate-600">-</span> {selected.awayScore}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-5xl mb-2">{selected.awayLogo}</div>
                  <p className="text-white font-bold text-sm md:text-base">{selected.awayTeam}</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-3">
                <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                  <span>0'</span>
                  <span>45'</span>
                  <span>90'</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-red-500" style={{ width: `${(selected.minute / 90) * 100}%` }} />
                </div>
              </div>
            </div>

            {/* Football Pitch */}
            <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 border border-emerald-800 rounded-2xl p-4 relative aspect-[2/1.2] overflow-hidden">
              <div className="absolute inset-2 border-2 border-white/30 rounded-md">
                {/* Center circle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-white/30 rounded-full"></div>
                <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/30"></div>
                {/* Goals */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-16 bg-white/20"></div>
                <div className="absolute top-1/2 -translate-y-1/2 right-0 w-2 h-16 bg-white/20"></div>
                {/* Penalty boxes */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 w-16 h-32 border-2 border-l-0 border-white/20"></div>
                <div className="absolute top-1/2 -translate-y-1/2 right-0 w-16 h-32 border-2 border-r-0 border-white/20"></div>
                {/* Ball */}
                <div
                  className="absolute w-4 h-4 bg-white rounded-full shadow-lg transition-all duration-1000"
                  style={{ left: `${selected.ballX}%`, top: `${selected.ballY}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-50"></div>
                </div>
              </div>
              {/* Stats overlay */}
              <div className="absolute top-2 left-2 bg-black/60 backdrop-blur rounded-lg px-2 py-1">
                <p className="text-[10px] text-white/80">Possession</p>
                <p className="text-white text-sm font-bold">{selected.possession.toFixed(0)}% - {(100 - selected.possession).toFixed(0)}%</p>
              </div>
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur rounded-lg px-2 py-1">
                <p className="text-[10px] text-white/80">Shots</p>
                <p className="text-white text-sm font-bold">{selected.shots.home} - {selected.shots.away}</p>
              </div>
              <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur rounded-lg px-2 py-1">
                <p className="text-[10px] text-white/80">Corners</p>
                <p className="text-white text-sm font-bold">{selected.corners.home} - {selected.corners.away}</p>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <h3 className="text-white font-bold mb-3">📜 Match Timeline</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {selected.events.slice().reverse().map((e, i) => (
                  <div key={i} className={`flex items-center gap-3 p-2 rounded-lg ${e.team === "home" ? "bg-emerald-500/5" : "bg-red-500/5"}`}>
                    <span className="text-white font-mono font-bold text-sm w-10">{e.minute}'</span>
                    <span className="text-xl">
                      {e.type === "goal" ? "⚽" : e.type === "yellow" ? "🟨" : e.type === "red" ? "🟥" : "🔄"}
                    </span>
                    <div className="flex-1">
                      <p className="text-white text-sm font-semibold">
                        {e.type === "goal" ? "GOAL!" : e.type === "yellow" ? "Yellow Card" : e.type === "red" ? "Red Card" : "Substitution"}
                      </p>
                      <p className="text-xs text-slate-400">{e.player} • {e.team === "home" ? selected.homeTeam : selected.awayTeam}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Betting Sidebar */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-red-900/30 to-slate-900 border border-red-500/30 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-red-400 text-xs font-bold tracking-wider">🔴 LIVE BETTING</span>
              </div>
              <p className="text-xs text-slate-400 mb-3">Result 1X2</p>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <button
                  onClick={() => handleLiveBet(`${selected.homeTeam} Win (LIVE)`, selected.liveOdds.home, "1X2-H")}
                  className="bg-slate-800 hover:bg-emerald-600 text-white p-3 rounded-lg transition"
                >
                  <p className="text-[10px] opacity-70">1</p>
                  <p className="font-bold tabular-nums">{selected.liveOdds.home.toFixed(2)}</p>
                </button>
                <button
                  onClick={() => handleLiveBet(`Draw (LIVE)`, selected.liveOdds.draw, "1X2-D")}
                  className="bg-slate-800 hover:bg-emerald-600 text-white p-3 rounded-lg transition"
                >
                  <p className="text-[10px] opacity-70">X</p>
                  <p className="font-bold tabular-nums">{selected.liveOdds.draw.toFixed(2)}</p>
                </button>
                <button
                  onClick={() => handleLiveBet(`${selected.awayTeam} Win (LIVE)`, selected.liveOdds.away, "1X2-A")}
                  className="bg-slate-800 hover:bg-emerald-600 text-white p-3 rounded-lg transition"
                >
                  <p className="text-[10px] opacity-70">2</p>
                  <p className="font-bold tabular-nums">{selected.liveOdds.away.toFixed(2)}</p>
                </button>
              </div>
              <p className="text-xs text-slate-400 mb-3">Total Goals (Next Goal)</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleLiveBet(`Over Next Goal (LIVE)`, selected.liveOdds.over, "OVER")}
                  className="bg-slate-800 hover:bg-emerald-600 text-white p-3 rounded-lg transition"
                >
                  <p className="text-[10px] opacity-70">Over</p>
                  <p className="font-bold tabular-nums">{selected.liveOdds.over.toFixed(2)}</p>
                </button>
                <button
                  onClick={() => handleLiveBet(`Under Next Goal (LIVE)`, selected.liveOdds.under, "UNDER")}
                  className="bg-slate-800 hover:bg-emerald-600 text-white p-3 rounded-lg transition"
                >
                  <p className="text-[10px] opacity-70">Under</p>
                  <p className="font-bold tabular-nums">{selected.liveOdds.under.toFixed(2)}</p>
                </button>
              </div>
              <button
                onClick={() => setCurrentPage("parlay")}
                className="w-full mt-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2.5 rounded-lg text-sm"
              >
                🎟️ Buka Tiket Parlay
              </button>
              <button
                onClick={() => openVipModal("live-vip")}
                className="w-full mt-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 text-white font-bold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2"
              >
                👑 Live Insider Tips VIP
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <h3 className="text-white font-bold mb-3 text-sm">⚡ Quick Stats</h3>
              <div className="space-y-3">
                {[
                  { label: "Possession", home: selected.possession, away: 100 - selected.possession, format: (v: number) => `${v.toFixed(0)}%` },
                  { label: "Shots", home: selected.shots.home, away: selected.shots.away, format: (v: number) => v.toString() },
                  { label: "Corners", home: selected.corners.home, away: selected.corners.away, format: (v: number) => v.toString() },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span className="text-white font-semibold">{stat.format(stat.home)}</span>
                      <span>{stat.label}</span>
                      <span className="text-white font-semibold">{stat.format(stat.away)}</span>
                    </div>
                    <div className="flex h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="bg-emerald-500" style={{ width: `${(stat.home / (stat.home + stat.away || 1)) * 100}%` }} />
                      <div className="bg-red-500" style={{ width: `${(stat.away / (stat.home + stat.away || 1)) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
