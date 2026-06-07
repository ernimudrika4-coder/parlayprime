import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

const steps = [
  {
    title: "Selamat Datang di ParlayPro! 🎉",
    description: "Platform analisis parlay bola paling profesional di Indonesia. Mari kita tour fitur utama.",
    icon: "⚽",
  },
  {
    title: "Pasang Parlay dengan Mudah",
    description: "Pilih odds dari berbagai pertandingan, sistem otomatis hitung kombinasi & potensi kemenangan.",
    icon: "🎯",
  },
  {
    title: "AI-Powered Analysis",
    description: "Engine AI kami menganalisa 10,000+ data point untuk memberikan rekomendasi parlay terbaik.",
    icon: "🤖",
  },
  {
    title: "Live Match Center",
    description: "Pantau pertandingan real-time, lihat live odds movement, dan pasang in-play betting.",
    icon: "🔴",
  },
  {
    title: "Earn XP & Achievements",
    description: "Setiap aktivitas memberi XP. Unlock achievements untuk reward bonus & naik level!",
    icon: "🏆",
  },
  {
    title: "Bermain Bertanggung Jawab",
    description: "Set deposit & loss limit, gunakan Kelly Calculator, dan jangan ragu break bila perlu. Safety first!",
    icon: "🛡️",
  },
];

export default function Onboarding() {
  const { user, setCurrentPage } = useApp();
  const [step, setStep] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (user && !localStorage.getItem(`onboarded_${user.id}`)) {
      setShow(true);
    }
  }, [user]);

  if (!show || !user) return null;

  const close = () => {
    localStorage.setItem(`onboarded_${user.id}`, "1");
    setShow(false);
  };

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else { close(); setCurrentPage("parlay"); }
  };

  const current = steps[step];

  return (
    <div className="fixed inset-0 z-[140] bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl shadow-emerald-500/20">
        <button onClick={close} className="absolute top-4 right-4 text-slate-500 hover:text-white text-sm">Skip ✕</button>

        <div className="text-7xl mb-4">{current.icon}</div>
        <h2 className="text-2xl font-black text-white mb-3">{current.title}</h2>
        <p className="text-slate-300 text-sm leading-relaxed mb-6">{current.description}</p>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-6">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === step ? "w-8 bg-emerald-500" : i < step ? "w-2 bg-emerald-700" : "w-2 bg-slate-700"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 rounded-xl text-sm">
              ← Back
            </button>
          )}
          <button onClick={next} className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold py-2.5 rounded-xl text-sm shadow-lg shadow-emerald-500/30">
            {step === steps.length - 1 ? "🚀 Mulai!" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
