import { useState } from "react";
import { matches, expertPicks } from "../data/matches";
import { useApp } from "../context/AppContext";
import VIPLockOverlay from "./VIPLockOverlay";

function FormBadge({ r }: { r: string }) {
  const c = r === "W" ? "bg-emerald-500" : r === "D" ? "bg-slate-500" : "bg-red-500";
  return (
    <span className={`inline-flex items-center justify-center w-6 h-6 rounded ${c} text-[10px] font-bold text-white`}>
      {r}
    </span>
  );
}

export default function MatchAnalysis() {
  const { addSelection, addNotification } = useApp();
  const [activeMatch, setActiveMatch] = useState(matches[0].id);
  const [activeTab, setActiveTab] = useState<"odds" | "stats" | "h2h" | "picks">("odds");
  const match = matches.find((m) => m.id === activeMatch)!;

  const handleAddPick = (matchId: string, selection: string, odds: number, market: string) => {
    const m = matches.find(x => x.id === matchId)!;
    addSelection({
      id: `${matchId}-${market}-${Date.now()}`,
      matchId: m.id,
      matchLabel: `${m.homeTeam} vs ${m.awayTeam}`,
      market,
      selection,
      odds,
    });
    addNotification({ title: "✅ Pick ditambahkan", message: `${selection} @ ${odds.toFixed(2)}`, type: "success" });
  };

  const handleCopyPick = (pick: typeof expertPicks[0]) => {
    handleAddPick(matches[0].id, pick.title, pick.odds, `EXPERT-${pick.id}`);
    addNotification({ title: "✅ Pick Pakar Disalin", message: `${pick.title} ditambahkan ke parlay`, type: "success" });
  };

  const tabs = [
    { id: "odds" as const, label: "📊 Semua Odds" },
    { id: "stats" as const, label: "📈 Statistik" },
    { id: "h2h" as const, label: "🏟️ H2H & Prediksi" },
    { id: "picks" as const, label: "⭐ Pakar Picks" },
  ];

  return (
    <section className="py-16 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold tracking-widest mb-4">
            MATCH ANALYSIS
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-3">
            Analisis <span className="text-cyan-400">Mendalam</span> Setiap Laga
          </h2>
        </div>

        {/* Match Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
          {matches.map((m) => (
            <button key={m.id} onClick={() => { setActiveMatch(m.id); setActiveTab("odds"); }}
              className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
                activeMatch === m.id ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}>
              <span>{m.leagueLogo}</span>
              <span>{m.homeTeam.split(" ").pop()} vs {m.awayTeam.split(" ").pop()}</span>
            </button>
          ))}
        </div>

        {/* Content Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === t.id ? "bg-slate-700 text-white" : "bg-slate-800/60 text-slate-400 hover:text-white"
              }`}>{t.label}</button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-5">
            {/* Score Header */}
            <div className="grid grid-cols-3 items-center gap-3 mb-4 pb-4 border-b border-slate-800">
              <div className="text-center">
                <div className="text-4xl mb-1">{match.homeLogo}</div>
                <p className="text-white font-bold text-xs md:text-sm">{match.homeTeam}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500">{match.league} • {match.date} • {match.time}</p>
                <p className="text-2xl font-black text-slate-400">VS</p>
                <span className="text-xs text-emerald-400 font-bold">Confidence {match.confidence}%</span>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-1">{match.awayLogo}</div>
                <p className="text-white font-bold text-xs md:text-sm">{match.awayTeam}</p>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === "odds" && (
              <div className="grid sm:grid-cols-2 gap-3">
                {match.markets.map(mk => (
                  <div key={mk.id} className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                    <p className="text-[10px] text-cyan-400 font-bold mb-2 uppercase">{mk.name} {mk.line ? `(${mk.line})` : ""}</p>
                    {mk.home !== undefined && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm"><span className="text-slate-400">1 (Home)</span><span className="text-white font-bold">{mk.home.toFixed(2)}</span></div>
                        {mk.draw && <div className="flex justify-between text-sm"><span className="text-slate-400">X (Draw)</span><span className="text-white font-bold">{mk.draw.toFixed(2)}</span></div>}
                        <div className="flex justify-between text-sm"><span className="text-slate-400">2 (Away)</span><span className="text-white font-bold">{mk.away?.toFixed(2)}</span></div>
                      </div>
                    )}
                    {mk.over !== undefined && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm"><span className="text-slate-400">Over</span><span className="text-white font-bold">{mk.over.toFixed(2)}</span></div>
                        <div className="flex justify-between text-sm"><span className="text-slate-400">Under</span><span className="text-white font-bold">{mk.under?.toFixed(2)}</span></div>
                      </div>
                    )}
                    {mk.yes !== undefined && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm"><span className="text-slate-400">Yes</span><span className="text-white font-bold">{mk.yes.toFixed(2)}</span></div>
                        <div className="flex justify-between text-sm"><span className="text-slate-400">No</span><span className="text-white font-bold">{mk.no?.toFixed(2)}</span></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "stats" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-2">Form Home (5 terakhir)</p>
                    <div className="flex gap-1.5">{match.formHome.map((r, i) => <FormBadge key={i} r={r} />)}</div>
                    <p className="text-sm text-slate-400 mt-2">Win Rate: <span className="text-emerald-400 font-bold">{match.homeWinRate}%</span></p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-2">Form Away (5 terakhir)</p>
                    <div className="flex gap-1.5">{match.formAway.map((r, i) => <FormBadge key={i} r={r} />)}</div>
                    <p className="text-sm text-slate-400 mt-2">Win Rate: <span className="text-emerald-400 font-bold">{match.awayWinRate}%</span></p>
                  </div>
                </div>
                {/* Fake stats bars */}
                <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                  {["Goals Scored", "Goals Conceded", "Possession", "Shots on Target", "Corners"].map((label, i) => {
                    const homeVal = 60 - i * 8 + Math.random() * 10;
                    return (
                      <div key={label} className="mb-3 last:mb-0">
                        <div className="flex justify-between text-xs text-slate-400 mb-1">
                          <span className="text-white font-semibold">{(homeVal / 10).toFixed(1)}</span>
                          <span>{label}</span>
                          <span className="text-white font-semibold">{((100 - homeVal) / 10).toFixed(1)}</span>
                        </div>
                        <div className="flex h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="bg-emerald-500" style={{ width: `${homeVal}%` }} />
                          <div className="bg-red-500" style={{ width: `${100 - homeVal}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "h2h" && (
              <div className="space-y-4">
                <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                  <h4 className="text-white font-bold mb-3">🤖 AI Prediction</h4>
                  <p className="text-sm text-slate-300 leading-relaxed mb-3">
                    Berdasarkan 10,000+ data historis: <strong className="text-emerald-400">{match.prediction}</strong> dengan keyakinan <strong className="text-cyan-400">{match.confidence}%</strong>.
                  </p>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500" style={{ width: `${match.confidence}%` }} />
                  </div>
                </div>
                <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                  <h4 className="text-white font-bold mb-3">🏟️ Head-to-Head (Simulasi)</h4>
                  <div className="space-y-2">
                    {["2-1, 1-0, 0-0, 2-2, 3-1, 1-2, 0-1, 2-0"].flatMap(s => s.split(", ")).map((score, i) => (
                      <div key={i} className="flex justify-between items-center bg-slate-950 rounded-lg px-3 py-2 text-sm">
                        <span className="text-slate-400">{2019 + Math.floor(i / 2)}</span>
                        <span className="text-white font-bold">{score}</span>
                        <span className="text-xs text-slate-500">Season {i < 4 ? "Away" : "Home"}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => handleAddPick(match.id, `${match.homeTeam} Menang`, match.markets[0].home || 1.8, "1X2-H")}
                  className="w-full bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-3 rounded-xl"
                >
                  ➕ Tambahkan Rekomendasi ke Parlay
                </button>
              </div>
            )}

            {activeTab === "picks" && (
              <div className="space-y-3">
                {/* Free picks */}
                {expertPicks.slice(0, 2).map(p => (
                  <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center text-xl">{p.avatar}</div>
                      <div>
                        <p className="text-white font-bold text-sm flex items-center gap-1">{p.tipster} <span className="text-[9px] bg-slate-700 text-slate-300 px-1.5 rounded">FREE</span></p>
                        <p className="text-xs text-slate-500">🔥 {p.winStreak} streak • ROI +{p.roi}%</p>
                      </div>
                      <span className="ml-auto text-xs bg-emerald-500/20 text-emerald-400 font-bold px-2 py-1 rounded">{p.confidence}%</span>
                    </div>
                    <p className="text-white font-semibold text-sm mb-1">{p.title}</p>
                    <p className="text-xs text-slate-400 mb-3 leading-relaxed">{p.analysis}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-400 font-bold">Odds: {p.odds.toFixed(2)}x</span>
                      <button onClick={() => handleCopyPick(p)} className="bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-bold px-4 py-1.5 rounded-lg">Copy Pick</button>
                    </div>
                  </div>
                ))}

                {/* VIP-locked picks */}
                {expertPicks.slice(2).map(p => (
                  <div key={p.id} className="relative bg-slate-900 border border-yellow-500/30 rounded-xl p-4 overflow-hidden">
                    <div className="filter blur-[6px] pointer-events-none select-none">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-xl">{p.avatar}</div>
                        <div>
                          <p className="text-white font-bold text-sm">{p.tipster}</p>
                          <p className="text-xs text-slate-500">🔥 {p.winStreak} streak • ROI +{p.roi}%</p>
                        </div>
                      </div>
                      <p className="text-white font-semibold text-sm mb-1">{p.title}</p>
                      <p className="text-xs text-slate-400 mb-3 leading-relaxed">{p.analysis}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-400 font-bold">Odds: {p.odds.toFixed(2)}x</span>
                      </div>
                    </div>
                    <VIPLockOverlay
                      title="Premium Pick VIP"
                      subtitle="Pick eksklusif dari tipster top dengan win rate 87%"
                      source="premium-pick"
                    />
                  </div>
                ))}

                <VIPLockOverlay
                  compact
                  title="🔥 +5 Picks Hari Ini"
                  subtitle="Akses semua premium picks via Telegram"
                  source="more-picks"
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick Prediction */}
            <div className="bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 border border-cyan-500/30 rounded-2xl p-5">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">🎯 Prediksi Cepat</h3>
              <p className="text-sm text-cyan-400 font-bold mb-3">{match.prediction}</p>
              <div className="space-y-1.5 mb-4">
                {match.markets.filter(mk => mk.name === "1X2" || mk.name.startsWith("O/U 2.5") || mk.name === "BTTS").map(mk => {
                  const bestOdds = mk.home || mk.over || mk.yes || 0;
                  const bestLabel = mk.name === "1X2" ? `${match.homeTeam} Win` : mk.name.startsWith("O/U") ? "Over 2.5" : "BTTS Yes";
                  return (
                    <div key={mk.id} className="flex justify-between items-center bg-slate-900/60 rounded-lg px-3 py-2">
                      <span className="text-xs text-white">{bestLabel}</span>
                      <span className="text-emerald-400 font-bold text-sm">{bestOdds.toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
              <button
                onClick={() => {
                  const m1x2 = match.markets.find(m => m.name === "1X2");
                  if (m1x2?.home) handleAddPick(match.id, `${match.homeTeam} Menang`, m1x2.home, "1X2-H");
                }}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-2.5 rounded-lg text-sm"
              >
                ➕ Tambahkan ke Parlay
              </button>
            </div>

            {/* Expert Picks Sidebar */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5">
              <h3 className="text-white font-bold text-sm mb-3">⭐ Top Picks Hari Ini</h3>
              {expertPicks.slice(0, 2).map(p => (
                <div key={p.id} className="bg-slate-900/60 border border-slate-800 rounded-lg p-3 mb-2 last:mb-0">
                  <p className="text-white font-semibold text-xs mb-1">{p.title}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-bold text-xs">{p.odds.toFixed(2)}x</span>
                    <button onClick={() => handleCopyPick(p)} className="text-[10px] bg-cyan-500 text-white px-2 py-1 rounded">Copy</button>
                  </div>
                </div>
              ))}
              <button onClick={() => setActiveTab("picks")} className="w-full text-center text-cyan-400 text-xs font-bold mt-3 hover:underline">
                Lihat Semua Picks →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
