import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, authMode, setAuthMode, login, register } = useApp();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const result =
        authMode === "login"
          ? login(form.email, form.password)
          : register(form);

      if (result.success) {
        setAuthModalOpen(false);
        setForm({ name: "", email: "", phone: "", password: "" });
      } else {
        setError(result.message);
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={() => setAuthModalOpen(false)}
    >
      <div
        className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl"
        >
          ✕
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-2xl mb-3">
            ⚽
          </div>
          <h2 className="text-2xl font-black text-white">
            {authMode === "login" ? "Masuk ke Akun" : "Daftar Akun Baru"}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {authMode === "login"
              ? "Selamat datang kembali di ParlayPro"
              : "Dapatkan bonus IDR 100,000 saat mendaftar 🎉"}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 p-1 bg-slate-800 rounded-xl">
          <button
            onClick={() => { setAuthMode("login"); setError(""); }}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
              authMode === "login" ? "bg-emerald-500 text-white" : "text-slate-400"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => { setAuthMode("register"); setError(""); }}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
              authMode === "register" ? "bg-emerald-500 text-white" : "text-slate-400"
            }`}
          >
            Daftar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {authMode === "register" && (
            <>
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Nama Lengkap</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Nomor HP</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500"
                  placeholder="081234567890"
                />
              </div>
            </>
          )}

          <div>
            <label className="text-xs text-slate-400 block mb-1.5">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1.5">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-xs">
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 text-white font-bold py-3 rounded-lg shadow-lg shadow-emerald-500/30 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Memproses..." : authMode === "login" ? "Masuk" : "Daftar Sekarang"}
          </button>

          {authMode === "login" && (
            <p className="text-xs text-slate-500 text-center">
              💡 Tip: gunakan email apa saja + password 4+ karakter untuk demo mode
            </p>
          )}
        </form>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">
            Dengan {authMode === "login" ? "login" : "mendaftar"}, Anda menyetujui{" "}
            <a href="#" className="text-emerald-400 hover:underline">Syarat & Ketentuan</a>
          </p>
        </div>
      </div>
    </div>
  );
}
