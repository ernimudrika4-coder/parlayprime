import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Safety() {
  const { user, updateUser, addNotification, logout, setCurrentPage } = useApp();
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizDone, setQuizDone] = useState(false);
  const [kycStep, setKycStep] = useState(0);
  const [excludeDuration, setExcludeDuration] = useState<"24h" | "7d" | "30d" | "perm">("24h");

  if (!user) return <div className="min-h-screen pt-32 text-center text-slate-400">Silakan login</div>;

  const quizQuestions = [
    "Apakah Anda pernah berbohong tentang seberapa banyak Anda bertaruh?",
    "Apakah betting mempengaruhi pekerjaan atau hubungan Anda?",
    "Apakah Anda pernah meminjam uang untuk bertaruh?",
    "Apakah Anda merasa harus bet lebih banyak untuk feel excited?",
    "Apakah Anda chase loss dengan stake lebih besar?",
    "Apakah betting menjadi cara escape dari masalah?",
  ];

  const quizScore = Object.values(quizAnswers).reduce((a, v) => a + v, 0);
  const riskLevel = quizScore <= 2 ? "Low" : quizScore <= 5 ? "Moderate" : quizScore <= 8 ? "High" : "Critical";
  const riskColor = quizScore <= 2 ? "emerald" : quizScore <= 5 ? "yellow" : quizScore <= 8 ? "orange" : "red";

  const applySelfExclusion = () => {
    const now = new Date();
    let until: Date;
    if (excludeDuration === "24h") until = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    else if (excludeDuration === "7d") until = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    else if (excludeDuration === "30d") until = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    else until = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);

    updateUser({ selfExcludeUntil: until.toISOString() });
    addNotification({
      title: "⚠️ Self-Exclusion Aktif",
      message: `Akun Anda di-exclude hingga ${until.toLocaleString("id-ID")}`,
      type: "warning",
    });
    setTimeout(() => { logout(); setCurrentPage("home"); }, 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">🛡️ Safety & Responsible Gaming</h1>
          <p className="text-slate-400 text-sm">Kami berkomitmen pada bermain yang aman, bertanggung jawab, dan sehat</p>
        </div>

        {user.selfExcludeUntil && new Date(user.selfExcludeUntil) > new Date() && (
          <div className="bg-red-500/10 border-2 border-red-500 rounded-2xl p-5 mb-6">
            <p className="text-red-400 font-bold mb-1">⚠️ Self-Exclusion Aktif</p>
            <p className="text-sm text-slate-300">Akun Anda tidak dapat memasang taruhan hingga {new Date(user.selfExcludeUntil).toLocaleString("id-ID")}</p>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Self Assessment */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-2">🧠 Self-Assessment Quiz</h3>
            <p className="text-xs text-slate-500 mb-4">Cek apakah betting Anda sehat (jawab jujur)</p>

            {!quizDone ? (
              <>
                <div className="space-y-3 mb-4">
                  {quizQuestions.map((q, i) => (
                    <div key={i} className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                      <p className="text-sm text-white mb-2">{i + 1}. {q}</p>
                      <div className="flex gap-2">
                        {[0, 1, 2].map(v => (
                          <button
                            key={v}
                            onClick={() => setQuizAnswers({ ...quizAnswers, [i]: v })}
                            className={`flex-1 py-1.5 rounded text-xs font-semibold ${
                              quizAnswers[i] === v ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                            }`}
                          >
                            {v === 0 ? "Tidak Pernah" : v === 1 ? "Kadang" : "Sering"}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setQuizDone(true)}
                  disabled={Object.keys(quizAnswers).length < quizQuestions.length}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white font-bold py-2.5 rounded-lg text-sm"
                >
                  Lihat Hasil
                </button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-6xl mb-3">{riskLevel === "Low" ? "✅" : riskLevel === "Moderate" ? "⚠️" : "🚨"}</p>
                <p className={`text-2xl font-black text-${riskColor}-400 mb-2`}>Risk Level: {riskLevel}</p>
                <p className="text-sm text-slate-400 mb-4">
                  {riskLevel === "Low" ? "Pola betting Anda terlihat sehat. Tetap jaga kontrol dan budget."
                    : riskLevel === "Moderate" ? "Ada beberapa tanda awal yang perlu diperhatikan. Set limit & jangan chase loss."
                    : riskLevel === "High" ? "Sebaiknya kurangi frekuensi & nominal. Pertimbangkan self-exclusion 7 hari."
                    : "URGENT: Anda perlu break panjang. Hubungi konselor profesional segera."}
                </p>
                <button onClick={() => { setQuizDone(false); setQuizAnswers({}); }} className="text-xs text-emerald-400 underline">
                  Ulangi Quiz
                </button>
              </div>
            )}
          </div>

          {/* KYC Verification */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-2">🆔 KYC Verification</h3>
            <p className="text-xs text-slate-500 mb-4">Verifikasi identitas (18+) sesuai regulasi anti-money laundering</p>

            <div className="space-y-2 mb-4">
              {["Upload Foto KTP", "Upload Selfie dengan KTP", "Konfirmasi Data", "Review (1-3 hari)"].map((step, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${kycStep > i ? "bg-emerald-500/10 border border-emerald-500/30" : kycStep === i ? "bg-cyan-500/10 border border-cyan-500/30" : "bg-slate-950 border border-slate-800"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    kycStep > i ? "bg-emerald-500 text-white" : kycStep === i ? "bg-cyan-500 text-white" : "bg-slate-800 text-slate-500"
                  }`}>
                    {kycStep > i ? "✓" : i + 1}
                  </div>
                  <p className="text-white text-sm">{step}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => setKycStep(Math.min(4, kycStep + 1))}
              disabled={kycStep >= 4}
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-2.5 rounded-lg text-sm disabled:opacity-50"
            >
              {kycStep === 0 ? "Mulai Verifikasi" : kycStep >= 4 ? "✅ Verified" : "Lanjut Step Berikutnya"}
            </button>
          </div>
        </div>

        {/* Self-Exclusion */}
        <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-2xl p-6 mb-6">
          <h3 className="text-white font-bold mb-2">🚫 Self-Exclusion</h3>
          <p className="text-xs text-slate-400 mb-4">
            Butuh break? Self-exclude akun Anda. Selama periode aktif, Anda tidak bisa login atau pasang bet.
          </p>
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { id: "24h", label: "24 Jam", desc: "Cooling period" },
              { id: "7d", label: "7 Hari", desc: "Mini break" },
              { id: "30d", label: "30 Hari", desc: "Long break" },
              { id: "perm", label: "Permanen", desc: "1 tahun" },
            ].map(d => (
              <button
                key={d.id}
                onClick={() => setExcludeDuration(d.id as any)}
                className={`p-3 rounded-xl border-2 transition ${
                  excludeDuration === d.id ? "border-red-500 bg-red-500/10" : "border-slate-800 bg-slate-950 hover:border-slate-700"
                }`}
              >
                <p className="text-white font-bold text-sm">{d.label}</p>
                <p className="text-xs text-slate-500">{d.desc}</p>
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              if (window.confirm(`Yakin self-exclude akun selama ${excludeDuration}? Anda tidak bisa membatalkan!`)) {
                applySelfExclusion();
              }
            }}
            className="w-full bg-red-500 hover:bg-red-400 text-white font-bold py-3 rounded-xl"
          >
            🚫 Aktifkan Self-Exclusion {excludeDuration.toUpperCase()}
          </button>
        </div>

        {/* Reality Check Settings */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
          <h3 className="text-white font-bold mb-3">⏰ Reality Check & Notifications</h3>
          <div className="space-y-3">
            {[
              { id: "rc30", label: "Reality check setiap 30 menit", on: true },
              { id: "lossnotif", label: "Notifikasi saat loss limit 80%", on: true },
              { id: "weekly", label: "Weekly activity report via email", on: false },
              { id: "session", label: "Auto-logout setelah 2 jam session", on: false },
            ].map(s => (
              <div key={s.id} className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-lg p-3">
                <p className="text-sm text-white">{s.label}</p>
                <button className={`w-12 h-6 rounded-full transition ${s.on ? "bg-emerald-500" : "bg-slate-700"} relative`}>
                  <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition ${s.on ? "left-6" : "left-0.5"}`}></div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Support */}
        <div className="bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 border border-cyan-500/30 rounded-2xl p-6 text-center">
          <p className="text-2xl mb-2">🆘 Butuh Bantuan?</p>
          <p className="text-slate-300 text-sm mb-4">
            Konselor profesional kami siap 24/7 dengan kerahasiaan terjamin
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:18001234567" className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-5 py-2.5 rounded-xl text-sm">
              📞 Hotline 0800-1234-567
            </a>
            <button className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold px-5 py-2.5 rounded-xl text-sm">
              💬 Live Chat Konselor
            </button>
            <a href="mailto:safety@parlaypro.id" className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm">
              📧 Email Confidential
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
