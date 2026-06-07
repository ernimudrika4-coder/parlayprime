import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Profile() {
  const { user, addNotification, openVipModal } = useApp();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "", email: user?.email || "" });
  const [saved, setSaved] = useState(false);

  if (!user) return <div className="min-h-screen pt-32 text-center text-slate-400">Silakan login</div>;

  const handleSave = () => {
    addNotification({ title: "Profil disimpan", message: "Perubahan profil berhasil disimpan", type: "success" });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6">⚙️ Pengaturan Akun</h1>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-3xl font-black text-white">
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <p className="text-white font-bold text-xl">{user.name}</p>
              <p className="text-slate-400 text-sm">{user.email}</p>
              <p className="text-yellow-400 text-xs mt-1">⭐ Member {user.vipTier}</p>
            </div>
          </div>

          <h3 className="text-white font-bold mb-4">Informasi Pribadi</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Nama Lengkap</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Email</label>
              <input
                value={form.email}
                disabled
                className="w-full bg-slate-950/50 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-500 text-sm cursor-not-allowed"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">No. HP</label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
            <button
              onClick={handleSave}
              className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-6 py-2.5 rounded-lg"
            >
              {saved ? "✓ Tersimpan" : "Simpan Perubahan"}
            </button>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
          <h3 className="text-white font-bold mb-4">Upgrade Membership</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { tier: "Free", price: "Gratis", color: "slate", features: ["Akses parlay builder", "5 analisis/hari", "Email support"] },
              { tier: "Premium", price: "99k/bln", color: "cyan", features: ["Unlimited analisis", "Pakar tips harian", "Priority support"] },
              { tier: "VIP", price: "299k/bln", color: "yellow", features: ["Semua fitur Premium", "1-on-1 konsultasi", "Cashback 10%"] },
            ].map((p) => (
              <div
                key={p.tier}
                className={`rounded-xl p-4 border ${
                  user.vipTier === p.tier ? "bg-emerald-500/10 border-emerald-500" : "bg-slate-950 border-slate-800"
                }`}
              >
                <p className="text-white font-bold">{p.tier}</p>
                <p className="text-emerald-400 font-black text-xl">{p.price}</p>
                <ul className="text-xs text-slate-400 mt-3 space-y-1">
                  {p.features.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>
                {user.vipTier === p.tier ? (
                  <p className="mt-3 text-xs text-emerald-400 font-bold">● Paket Aktif</p>
                ) : (
                  <button
                    onClick={() => openVipModal("profile-upgrade")}
                    className="mt-3 w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white text-xs font-bold py-2 rounded-lg transition"
                  >
                    👑 Upgrade via Telegram
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-white font-bold mb-2">Keamanan & Privasi</h3>
          <p className="text-xs text-slate-500 mb-4">Lindungi akun Anda dengan fitur keamanan tambahan</p>
          <div className="space-y-3">
            <button className="w-full text-left bg-slate-950 border border-slate-800 hover:border-emerald-500/40 rounded-lg p-3 flex justify-between items-center">
              <div>
                <p className="text-white text-sm font-semibold">🔐 Ubah Password</p>
                <p className="text-xs text-slate-500">Terakhir diubah: tidak pernah</p>
              </div>
              <span className="text-slate-500">→</span>
            </button>
            <button className="w-full text-left bg-slate-950 border border-slate-800 hover:border-emerald-500/40 rounded-lg p-3 flex justify-between items-center">
              <div>
                <p className="text-white text-sm font-semibold">📱 2-Factor Authentication</p>
                <p className="text-xs text-slate-500">Belum aktif</p>
              </div>
              <span className="text-slate-500">→</span>
            </button>
            <button className="w-full text-left bg-slate-950 border border-slate-800 hover:border-red-500/40 rounded-lg p-3 flex justify-between items-center">
              <div>
                <p className="text-red-400 text-sm font-semibold">⚠️ Hapus Akun</p>
                <p className="text-xs text-slate-500">Tindakan permanen</p>
              </div>
              <span className="text-slate-500">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
