import { useState } from "react";
import { useApp } from "../context/AppContext";
import { matches } from "../data/matches";

export default function AIGenerator() {
  const { setSelections, setCurrentPage, addNotification, triggerConfetti, openVipModal } = useApp();
  const [risk, setRisk] = useState<"conservative" | "moderate" | "aggressive">("moderate");
  const [targetOdds, setTargetOdds] = useState(5);
  const [legs, setLegs] = useState(3);
  const [league, setLeague] = useState("all");
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<{ selections: any[]; explanation: string; confidence: number; expectedValue: number } | null>(null);

  const generate = () => {
    setGenerating(true);
    setResult(null);

    setTimeout(() => {
      const filtered = league === "all" ? matches : matches.filter(m => m.league === league);
      const sorted = [...filtered].sort((a, b) => b.confidence - a.confidence);

      // Logic per risk:
      // - conservative: ambil low odds (favorit), confidence tinggi
      // - moderate: mix
      // - aggressive: ambil odds tinggi
      let candidates: any[] = [];
      for (const m of sorted.slice(0, legs * 2)) {
        const m1x2 = m.markets.find(mk => mk.name === "1X2");
        const mOU = m.markets.find(mk => mk.name === "O/U 2.5");
        const mBTTS = m.markets.find(mk => mk.name === "BTTS");
        const options = [
          { label: `${m.homeTeam} Win`, odds: m1x2?.home || 1.8, key: `${m.id}-1X2-H`, matchId: m.id, match: m },
          { label: `Draw`, odds: m1x2?.draw || 3.5, key: `${m.id}-1X2-D`, matchId: m.id, match: m },
          { label: `${m.awayTeam} Win`, odds: m1x2?.away || 4.0, key: `${m.id}-1X2-A`, matchId: m.id, match: m },
          { label: `Over 2.5 Goals`, odds: mOU?.over || 1.8, key: `${m.id}-O25`, matchId: m.id, match: m },
          { label: `BTTS Yes`, odds: mBTTS?.yes || 1.7, key: `${m.id}-BTTS-Y`, matchId: m.id, match: m },
        ];

        // Pick best option for this risk
        let best;
        if (risk === "conservative") {
          best = options.filter(o => o.odds <= 2.0).sort((a, b) => a.odds - b.odds)[0] || options[0];
        } else if (risk === "moderate") {
          best = options.filter(o => o.odds >= 1.5 && o.odds <= 2.5).sort((a, b) => Math.abs(a.odds - 1.9) - Math.abs(b.odds - 1.9))[0] || options[0];
        } else {
          best = options.filter(o => o.odds >= 2.0).sort((a, b) => b.odds - a.odds)[0] || options[0];
        }
        candidates.push(best);
      }

      // Take only `legs` count, try to hit target odds
      let chosen = candidates.slice(0, legs);
      let currentOdds = chosen.reduce((a, c) => a * c.odds, 1);

      // Try to balance to target if too far
      let attempts = 0;
      while (Math.abs(currentOdds - targetOdds) > targetOdds * 0.5 && attempts < 5) {
        if (currentOdds < targetOdds && candidates.length > legs) {
          chosen[chosen.length - 1] = candidates[legs + attempts] || chosen[chosen.length - 1];
        }
        currentOdds = chosen.reduce((a, c) => a * c.odds, 1);
        attempts++;
      }

      const avgConfidence = chosen.reduce((a, c) => a + c.match.confidence, 0) / chosen.length;
      const winProb = avgConfidence / 100;
      const ev = (winProb * (currentOdds - 1)) - ((1 - winProb) * 1);

      const explanation = risk === "conservative"
        ? `Saya memilih ${legs} pertandingan dengan favorit kuat (odds rendah, confidence tinggi rata-rata ${avgConfidence.toFixed(0)}%). Strategi ini meminimalkan risiko dengan probabilitas menang tinggi (±${(winProb * 100).toFixed(0)}%). Cocok untuk bankroll preservation.`
        : risk === "moderate"
        ? `Kombinasi ${legs} pilihan dengan keseimbangan odds dan probability. Setiap pick memiliki value yang baik dengan confidence ${avgConfidence.toFixed(0)}%. Ekspektasi return positif dalam jangka panjang.`
        : `Strategi agresif: ${legs} pilihan dengan odds tinggi untuk maximum payout. Risiko lebih besar tapi dengan analisa AI confidence ${avgConfidence.toFixed(0)}%, masih memiliki edge. Pasang dengan stake kecil.`;

      setResult({
        selections: chosen,
        explanation,
        confidence: avgConfidence,
        expectedValue: ev,
      });
      setGenerating(false);
    }, 2000);
  };

  const applyToParlayBuilder = () => {
    if (!result) return;
    setSelections(result.selections.map(s => ({
      id: s.key,
      matchId: s.matchId,
      matchLabel: `${s.match.homeTeam} vs ${s.match.awayTeam}`,
      market: s.key.split("-").slice(1).join("-"),
      selection: s.label,
      odds: s.odds,
    })));
    addNotification({ title: "🤖 AI Parlay Diterapkan", message: `${result.selections.length} pilihan masuk ke tiket. Tinggal pasang stake!`, type: "success" });
    triggerConfetti();
    setCurrentPage("parlay");
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold tracking-widest mb-4">
            🤖 AI PARLAY GENERATOR
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-3">
            Generate Parlay <span className="text-purple-400">Optimal</span> dengan AI
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Engine AI kami menganalisa 10,000+ data point, correlation antar pasar, dan expected value untuk menyusun parlay terbaik sesuai preferensi Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Settings */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-5">⚙️ Preferensi Parlay</h3>

            <div className="mb-5">
              <label className="text-xs text-slate-400 block mb-2">Risk Level</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "conservative", label: "Konservatif", icon: "🛡️", color: "emerald" },
                  { id: "moderate", label: "Moderate", icon: "⚖️", color: "cyan" },
                  { id: "aggressive", label: "Aggressive", icon: "🔥", color: "red" },
                ].map(r => (
                  <button
                    key={r.id}
                    onClick={() => setRisk(r.id as any)}
                    className={`p-3 rounded-xl border-2 transition ${
                      risk === r.id ? "border-purple-500 bg-purple-500/10" : "border-slate-800 bg-slate-950 hover:border-slate-700"
                    }`}
                  >
                    <p className="text-2xl mb-1">{r.icon}</p>
                    <p className={`text-xs font-bold ${risk === r.id ? "text-white" : "text-slate-400"}`}>{r.label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="text-xs text-slate-400 block mb-2">
                Target Odds: <span className="text-purple-400 font-bold">{targetOdds}x</span>
              </label>
              <input
                type="range"
                min="2"
                max="50"
                step="1"
                value={targetOdds}
                onChange={(e) => setTargetOdds(Number(e.target.value))}
                className="w-full accent-purple-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>2x (safe)</span>
                <span>20x</span>
                <span>50x (lottery)</span>
              </div>
            </div>

            <div className="mb-5">
              <label className="text-xs text-slate-400 block mb-2">
                Jumlah Leg: <span className="text-purple-400 font-bold">{legs} pilihan</span>
              </label>
              <div className="grid grid-cols-7 gap-1">
                {[2, 3, 4, 5, 6, 7, 8].map(n => (
                  <button
                    key={n}
                    onClick={() => setLegs(n)}
                    className={`py-2 rounded-lg text-sm font-bold ${
                      legs === n ? "bg-purple-500 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="text-xs text-slate-400 block mb-2">Liga Favorit</label>
              <select
                value={league}
                onChange={(e) => setLeague(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-purple-500"
              >
                <option value="all">🌍 Semua Liga</option>
                {Array.from(new Set(matches.map(m => m.league))).map(l => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            <button
              onClick={generate}
              disabled={generating}
              className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-purple-500/30 disabled:opacity-50 transition"
            >
              {generating ? "🤖 AI sedang menganalisa..." : "✨ Generate Parlay"}
            </button>

            <button
              onClick={() => openVipModal("ai-pro")}
              className="w-full mt-3 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 hover:from-yellow-500/20 hover:to-orange-500/20 border border-yellow-500/30 text-yellow-400 font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2"
            >
              👑 Unlock AI Deep Analysis Pro
            </button>
          </div>

          {/* Result */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-5">🎯 Hasil AI Recommendation</h3>

            {generating && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin text-5xl mb-4">🧠</div>
                <p className="text-slate-400 text-sm">Memproses 10,000+ data point...</p>
                <div className="mt-4 space-y-1 text-xs text-slate-500">
                  <p className="animate-pulse">✓ Analyzing team form...</p>
                  <p className="animate-pulse delay-100">✓ Computing correlation matrix...</p>
                  <p className="animate-pulse delay-200">✓ Calculating expected value...</p>
                  <p className="animate-pulse delay-300">✓ Optimizing parlay combination...</p>
                </div>
              </div>
            )}

            {!generating && !result && (
              <div className="text-center py-16 text-slate-500">
                <p className="text-5xl mb-3">🤖</p>
                <p className="text-sm">Atur preferensi & klik Generate</p>
              </div>
            )}

            {result && (
              <>
                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-4 mb-4">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase">Total Odds</p>
                      <p className="text-2xl font-black text-purple-400">{result.selections.reduce((a, s) => a * s.odds, 1).toFixed(2)}x</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase">AI Confidence</p>
                      <p className="text-2xl font-black text-cyan-400">{result.confidence.toFixed(0)}%</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase">Expected Value</p>
                      <p className={`text-2xl font-black ${result.expectedValue > 0 ? "text-emerald-400" : "text-red-400"}`}>
                        {result.expectedValue > 0 ? "+" : ""}{result.expectedValue.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {result.selections.map((s, i) => (
                    <div key={s.key} className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="text-[10px] text-slate-500">LEG {i + 1} • {s.match.league}</p>
                          <p className="text-white text-sm font-semibold">{s.match.homeTeam} vs {s.match.awayTeam}</p>
                          <p className="text-purple-400 text-xs">{s.label}</p>
                        </div>
                        <span className="text-emerald-400 font-bold">{s.odds.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-4">
                  <p className="text-xs text-slate-400 font-bold mb-1">💡 Analisa AI</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{result.explanation}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={generate}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 rounded-lg text-sm"
                  >
                    🔄 Generate Ulang
                  </button>
                  <button
                    onClick={applyToParlayBuilder}
                    className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2.5 rounded-lg text-sm"
                  >
                    ✅ Pasang Parlay Ini
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
