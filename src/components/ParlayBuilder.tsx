import { useState, useMemo } from "react";
import { matches, getLeagues, type Match, type Market } from "../data/matches";
import { useApp } from "../context/AppContext";

export default function ParlayBuilder() {
  const { selections, addSelection, removeSelection, clearSelections, placeBet, user, setAuthModalOpen, setAuthMode, playSound } = useApp();
  const [stake, setStake] = useState(50000);
  const [placing, setPlacing] = useState(false);
  const [leagueFilter, setLeagueFilter] = useState("All");
  const [marketTab, setMarketTab] = useState<"popular" | "ou" | "handicap" | "btts" | "all">("popular");
  const [expandedMatch, setExpandedMatch] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const leagues = getLeagues();
  const filteredMatches = useMemo(() => {
    let list = leagueFilter === "All" ? matches : matches.filter((m) => m.league === leagueFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(m => m.homeTeam.toLowerCase().includes(q) || m.awayTeam.toLowerCase().includes(q) || m.league.toLowerCase().includes(q));
    }
    return list;
  }, [leagueFilter, searchQuery]);

  const combinedOdds = useMemo(() => selections.reduce((acc, s) => acc * s.odds, 1), [selections]);
  const potentialWin = stake * combinedOdds;
  const profit = potentialWin - stake;

  const toggleSelection = (match: Match, label: string, odds: number, marketKey: string, marketName: string) => {
    const id = `${match.id}-${marketKey}`;
    const existing = selections.find((s) => s.id === id);
    if (existing) {
      removeSelection(id);
    } else {
      addSelection({
        id,
        matchId: match.id,
        matchLabel: `${match.homeTeam} vs ${match.awayTeam}`,
        market: `${marketName}`,
        selection: label,
        odds,
      });
      playSound("click");
    }
  };

  const isSelected = (matchId: string, marketKey: string) =>
    selections.some((s) => s.id === `${matchId}-${marketKey}`);

  const handlePlaceBet = () => {
    if (!user) { setAuthMode("register"); setAuthModalOpen(true); return; }
    setPlacing(true);
    setTimeout(() => { placeBet(stake); setPlacing(false); }, 800);
  };

  // Market filter tabs for each match
  const getVisibleMarkets = (m: Match): Market[] => {
    if (marketTab === "all") return m.markets;
    if (marketTab === "popular") return m.markets.filter(mk => mk.name === "1X2" || mk.name === "BTTS" || mk.name === "Correct Score");
    if (marketTab === "ou") return m.markets.filter(mk => mk.name.startsWith("O/U"));
    if (marketTab === "handicap") return m.markets.filter(mk => mk.name.startsWith("HDP"));
    if (marketTab === "btts") return m.markets.filter(mk => mk.name === "BTTS");
    return m.markets;
  };

  return (
    <section className="py-16 bg-slate-950 relative min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-widest mb-4">
            PARLAY BUILDER • {matches.length} MATCHES
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-3">
            Susun Parlay <span className="text-emerald-400">Impianmu</span>
          </h2>
        </div>

        {/* League Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
          {leagues.map((l) => (
            <button key={l} onClick={() => setLeagueFilter(l)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                leagueFilter === l ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}>{l === "All" ? "🌍 Semua" : l}</button>
          ))}
        </div>

        {/* Market Type Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
          {([
            { id: "popular", label: "⭐ Popular" },
            { id: "ou", label: "⬆⬇ Over/Under" },
            { id: "handicap", label: "➕ Handicap" },
            { id: "btts", label: "⚽ BTTS" },
            { id: "all", label: "📋 Semua Pasar" },
          ] as const).map(t => (
            <button key={t.id} onClick={() => setMarketTab(t.id)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                marketTab === t.id ? "bg-cyan-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}>{t.label}</button>
          ))}
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 Cari tim atau liga..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Match List */}
          <div className="lg:col-span-2 space-y-3 max-h-[75vh] overflow-y-auto scrollbar-hide pr-1">
            {filteredMatches.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <p className="text-4xl mb-2">🔍</p>
                <p className="text-sm">Tidak ada pertandingan ditemukan</p>
              </div>
            )}
            {filteredMatches.map((m) => {
              const visMarkets = getVisibleMarkets(m);
              const isExpanded = expandedMatch === m.id;
              return (
                <div key={m.id} className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-xl overflow-hidden hover:border-emerald-500/30 transition">
                  {/* Match Header */}
                  <button
                    onClick={() => setExpandedMatch(isExpanded ? null : m.id)}
                    className="w-full p-4 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="text-xl shrink-0">{m.leagueLogo}</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] text-slate-500 uppercase">{m.league}</p>
                        <p className="text-white font-semibold text-sm truncate">
                          {m.homeTeam} <span className="text-slate-500 mx-1">vs</span> {m.awayTeam}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-right">
                        <p className="text-xs text-slate-500">{m.time}</p>
                        <p className="text-[10px] text-emerald-400">{m.confidence}% conf</p>
                      </div>
                      <span className="text-slate-500 text-sm">{isExpanded ? "▾" : "▸"}</span>
                    </div>
                  </button>

                    {/* Quick Odds Bar (always visible) */}
                    <div className="px-4 pb-3 grid grid-cols-4 gap-1.5">
                      {(() => {
                        const m1x2 = m.markets.find(mk => mk.name === "1X2");
                        const mOU = m.markets.find(mk => mk.name === "O/U 2.5");
                        return (
                          <>
                            {m1x2 && m1x2.home && m1x2.draw && m1x2.away && (
                              <>
                                <button onClick={(e) => { e.stopPropagation(); toggleSelection(m, `${m.homeTeam} Menang`, m1x2.home!, "1X2-H", "1X2"); }}
                                  className={`rounded-lg py-2 text-center text-xs transition ${isSelected(m.id, "1X2-H") ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"}`}>
                                  <p className="text-[9px] opacity-70">1</p>
                                  <p className="font-bold">{m1x2.home.toFixed(2)}</p>
                                </button>
                                <button onClick={(e) => { e.stopPropagation(); toggleSelection(m, "Draw", m1x2.draw!, "1X2-D", "1X2"); }}
                                  className={`rounded-lg py-2 text-center text-xs transition ${isSelected(m.id, "1X2-D") ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"}`}>
                                  <p className="text-[9px] opacity-70">X</p>
                                  <p className="font-bold">{m1x2.draw.toFixed(2)}</p>
                                </button>
                                <button onClick={(e) => { e.stopPropagation(); toggleSelection(m, `${m.awayTeam} Menang`, m1x2.away!, "1X2-A", "1X2"); }}
                                  className={`rounded-lg py-2 text-center text-xs transition ${isSelected(m.id, "1X2-A") ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"}`}>
                                  <p className="text-[9px] opacity-70">2</p>
                                  <p className="font-bold">{m1x2.away.toFixed(2)}</p>
                                </button>
                              </>
                            )}
                            {mOU && mOU.over && (
                              <button onClick={(e) => { e.stopPropagation(); toggleSelection(m, "Over 2.5", mOU.over!, "O/U25-O", "Over/Under 2.5"); }}
                                className={`rounded-lg py-2 text-center text-xs transition ${isSelected(m.id, "O/U25-O") ? "bg-emerald-500 text-white" : "bg-slate-800/60 text-slate-400 hover:bg-slate-700"}`}>
                                <p className="text-[9px] opacity-70">O/U</p>
                                <p className="font-bold">O {mOU.over.toFixed(2)}</p>
                              </button>
                            )}
                          </>
                        );
                      })()}
                    </div>

                  {/* Expanded Markets */}
                  {isExpanded && (
                    <div className="px-4 pb-4 space-y-2 border-t border-slate-800 pt-3">
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5">
                        {visMarkets.map(mk => {
                          if (mk.name === "1X2" && mk.home && mk.draw && mk.away) {
                            return (
                              <div key={mk.id} className="bg-slate-950/60 border border-slate-800 rounded-lg p-2">
                                <p className="text-[9px] text-cyan-400 font-bold mb-1.5">{mk.name}</p>
                                <div className="space-y-1">
                                  <button onClick={() => toggleSelection(m, `${m.homeTeam} Menang`, mk.home!, `${mk.id}-H`, mk.name)}
                                    className={`w-full flex justify-between items-center rounded px-2 py-1.5 text-xs transition ${isSelected(m.id, `${mk.id}-H`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                                    <span>1</span><span className="font-bold">{mk.home!.toFixed(2)}</span>
                                  </button>
                                  <button onClick={() => toggleSelection(m, "Draw", mk.draw!, `${mk.id}-D`, mk.name)}
                                    className={`w-full flex justify-between items-center rounded px-2 py-1.5 text-xs transition ${isSelected(m.id, `${mk.id}-D`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                                    <span>X</span><span className="font-bold">{mk.draw!.toFixed(2)}</span>
                                  </button>
                                  <button onClick={() => toggleSelection(m, `${m.awayTeam} Menang`, mk.away!, `${mk.id}-A`, mk.name)}
                                    className={`w-full flex justify-between items-center rounded px-2 py-1.5 text-xs transition ${isSelected(m.id, `${mk.id}-A`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                                    <span>2</span><span className="font-bold">{mk.away!.toFixed(2)}</span>
                                  </button>
                                </div>
                              </div>
                            );
                          }
                          if (mk.name.startsWith("O/U") && mk.over && mk.under) {
                            return (
                              <div key={mk.id} className="bg-slate-950/60 border border-slate-800 rounded-lg p-2">
                                <p className="text-[9px] text-cyan-400 font-bold mb-1.5">{mk.name}</p>
                                <div className="grid grid-cols-2 gap-1">
                                  <button onClick={() => toggleSelection(m, `Over ${mk.name.split(" ")[1]}`, mk.over!, `${mk.id}-O`, mk.name)}
                                    className={`rounded px-2 py-1.5 text-xs transition ${isSelected(m.id, `${mk.id}-O`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                                    <p className="text-[8px] opacity-60">Over</p>
                                    <p className="font-bold">{mk.over!.toFixed(2)}</p>
                                  </button>
                                  <button onClick={() => toggleSelection(m, `Under ${mk.name.split(" ")[1]}`, mk.under!, `${mk.id}-U`, mk.name)}
                                    className={`rounded px-2 py-1.5 text-xs transition ${isSelected(m.id, `${mk.id}-U`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                                    <p className="text-[8px] opacity-60">Under</p>
                                    <p className="font-bold">{mk.under!.toFixed(2)}</p>
                                  </button>
                                </div>
                              </div>
                            );
                          }
                          if (mk.name.startsWith("HDP") && mk.home && mk.away) {
                            return (
                              <div key={mk.id} className="bg-slate-950/60 border border-slate-800 rounded-lg p-2">
                                <p className="text-[9px] text-purple-400 font-bold mb-1.5">{mk.name} ({mk.line})</p>
                                <div className="grid grid-cols-2 gap-1">
                                  <button onClick={() => toggleSelection(m, `${m.homeTeam} HDP ${mk.line}`, mk.home!, `${mk.id}-H`, mk.name)}
                                    className={`rounded px-2 py-1.5 text-xs transition ${isSelected(m.id, `${mk.id}-H`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                                    <p className="text-[8px] opacity-60">Home</p>
                                    <p className="font-bold">{mk.home!.toFixed(2)}</p>
                                  </button>
                                  <button onClick={() => toggleSelection(m, `${m.awayTeam} HDP ${mk.line}`, mk.away!, `${mk.id}-A`, mk.name)}
                                    className={`rounded px-2 py-1.5 text-xs transition ${isSelected(m.id, `${mk.id}-A`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                                    <p className="text-[8px] opacity-60">Away</p>
                                    <p className="font-bold">{mk.away!.toFixed(2)}</p>
                                  </button>
                                </div>
                              </div>
                            );
                          }
                          if (mk.name === "BTTS" && mk.yes && mk.no) {
                            return (
                              <div key={mk.id} className="bg-slate-950/60 border border-slate-800 rounded-lg p-2">
                                <p className="text-[9px] text-orange-400 font-bold mb-1.5">Both Teams Score</p>
                                <div className="grid grid-cols-2 gap-1">
                                  <button onClick={() => toggleSelection(m, "BTTS Yes", mk.yes!, `${mk.id}-Y`, "BTTS")}
                                    className={`rounded px-2 py-1.5 text-xs transition ${isSelected(m.id, `${mk.id}-Y`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                                    <p className="text-[8px] opacity-60">Yes</p>
                                    <p className="font-bold">{mk.yes.toFixed(2)}</p>
                                  </button>
                                  <button onClick={() => toggleSelection(m, "BTTS No", mk.no!, `${mk.id}-N`, "BTTS")}
                                    className={`rounded px-2 py-1.5 text-xs transition ${isSelected(m.id, `${mk.id}-N`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                                    <p className="text-[8px] opacity-60">No</p>
                                    <p className="font-bold">{mk.no?.toFixed(2)}</p>
                                  </button>
                                </div>
                              </div>
                            );
                          }
                          if (mk.name === "Correct Score" && mk.home && mk.draw && mk.away) {
                            return (
                              <div key={mk.id} className="bg-slate-950/60 border border-slate-800 rounded-lg p-2">
                                <p className="text-[9px] text-yellow-400 font-bold mb-1.5">Correct Score</p>
                                <div className="space-y-1">
                                  <button onClick={() => toggleSelection(m, "Home Win CS", mk.home!, `${mk.id}-H`, "CS")}
                                    className={`w-full flex justify-between rounded px-2 py-1 text-xs ${isSelected(m.id, `${mk.id}-H`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300"}`}>
                                    <span>Home Win</span><span className="font-bold">{mk.home!.toFixed(2)}</span>
                                  </button>
                                  <button onClick={() => toggleSelection(m, "Draw Score", mk.draw!, `${mk.id}-D`, "CS")}
                                    className={`w-full flex justify-between rounded px-2 py-1 text-xs ${isSelected(m.id, `${mk.id}-D`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300"}`}>
                                    <span>Draw</span><span className="font-bold">{mk.draw!.toFixed(2)}</span>
                                  </button>
                                  <button onClick={() => toggleSelection(m, "Away Win CS", mk.away!, `${mk.id}-A`, "CS")}
                                    className={`w-full flex justify-between rounded px-2 py-1 text-xs ${isSelected(m.id, `${mk.id}-A`) ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300"}`}>
                                    <span>Away Win</span><span className="font-bold">{mk.away!.toFixed(2)}</span>
                                  </button>
                                </div>
                              </div>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bet Slip */}
          <div className="lg:sticky lg:top-24 self-start">
            <div className="bg-gradient-to-br from-emerald-900/40 to-slate-900 border border-emerald-500/30 rounded-2xl p-5 shadow-2xl shadow-emerald-500/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">🎟️ Tiket Parlay</h3>
                {selections.length > 0 && (
                  <button onClick={clearSelections} className="text-xs text-slate-400 hover:text-red-400">Hapus Semua</button>
                )}
              </div>

              {selections.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                  <p className="text-4xl mb-3">📋</p>
                  <p className="text-sm">Klik odds untuk menambahkan.</p>
                  <p className="text-xs mt-1">Expand match → pilih market → klik odds</p>
                </div>
              ) : (
                <>
                  <div className="space-y-2 mb-4 max-h-52 overflow-y-auto">
                    {selections.map((s) => (
                      <div key={s.id} className="bg-slate-900/70 border border-slate-800 rounded-lg p-2.5 group">
                        <div className="flex justify-between items-start">
                          <div className="flex-1 min-w-0 pr-2">
                            <p className="text-[10px] text-slate-500 truncate">{s.matchLabel}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-[9px] bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded font-bold">{s.market}</span>
                              <p className="text-xs text-white font-semibold truncate">{s.selection}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-emerald-400 font-bold text-sm">{s.odds.toFixed(2)}</span>
                            <button onClick={() => removeSelection(s.id)} className="text-slate-600 hover:text-red-400 text-xs">✕</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between"><span className="text-slate-400">Legs</span><span className="text-white font-semibold">{selections.length}</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">Odds Total</span><span className="text-emerald-400 font-bold">{combinedOdds.toFixed(2)}x</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">Prob. Implisit</span><span className="text-white">{Math.min(99, 100 / combinedOdds).toFixed(1)}%</span></div>

                    <div className="pt-2">
                      <label className="text-xs text-slate-400 block mb-1.5">Stake (IDR)</label>
                      <input type="number" value={stake} onChange={(e) => setStake(Math.max(0, Number(e.target.value)))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-emerald-500" />
                      <div className="grid grid-cols-4 gap-1 mt-1.5">
                        {[50000, 100000, 250000, 500000].map(v => (
                          <button key={v} onClick={() => setStake(v)}
                            className={`text-[10px] py-1.5 rounded font-semibold ${stake === v ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-300"}`}>
                            {v / 1000}k
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-950/50 border border-emerald-500/20 rounded-xl p-3 mb-3">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-slate-400">Potensi Menang</span>
                      <span className="text-xs text-emerald-400">+{((combinedOdds - 1) * 100).toFixed(0)}%</span>
                    </div>
                    <p className="text-xl font-black text-emerald-400">IDR {potentialWin.toLocaleString("id-ID", { maximumFractionDigits: 0 })}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Profit: <span className="text-emerald-300">IDR {profit.toLocaleString("id-ID", { maximumFractionDigits: 0 })}</span></p>
                  </div>

                  <button onClick={handlePlaceBet} disabled={placing}
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-500/30 transition disabled:opacity-50">
                    {placing ? "⏳ Memproses..." : user ? "🚀 Pasang Parlay" : "🔐 Login untuk Pasang"}
                  </button>
                  <p className="text-[10px] text-center text-slate-500 mt-2">18+ • Bermain bertanggung jawab</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
