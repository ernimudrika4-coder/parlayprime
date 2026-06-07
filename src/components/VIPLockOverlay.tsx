import { useApp } from "../context/AppContext";

interface Props {
  title?: string;
  subtitle?: string;
  source?: string;
  compact?: boolean;
}

export default function VIPLockOverlay({ title = "Konten VIP", subtitle = "Join channel Telegram untuk unlock", source, compact = false }: Props) {
  const { openVipModal } = useApp();

  if (compact) {
    return (
      <button
        onClick={() => openVipModal(source)}
        className="w-full flex items-center justify-between gap-2 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl px-3 py-2 hover:from-yellow-500/20 hover:to-orange-500/20 transition group"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">🔒</span>
          <div className="text-left">
            <p className="text-yellow-400 text-xs font-bold">{title}</p>
            <p className="text-slate-400 text-[10px]">{subtitle}</p>
          </div>
        </div>
        <span className="text-yellow-400 text-xs font-bold group-hover:translate-x-1 transition">Unlock →</span>
      </button>
    );
  }

  return (
    <div className="absolute inset-0 z-10 bg-slate-950/85 backdrop-blur-md rounded-2xl flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        <div className="relative inline-block mb-4">
          <div className="absolute inset-0 bg-yellow-400 rounded-full blur-2xl opacity-50"></div>
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-3xl shadow-2xl">
            🔒
          </div>
        </div>
        <p className="text-yellow-400 text-xs font-bold tracking-widest uppercase mb-2">VIP Exclusive</p>
        <h3 className="text-2xl font-black text-white mb-2">{title}</h3>
        <p className="text-slate-400 text-sm mb-5">{subtitle}</p>
        <button
          onClick={() => openVipModal(source)}
          className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold px-6 py-3 rounded-xl shadow-xl shadow-cyan-500/30 transition flex items-center gap-2 mx-auto"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.13-.05-.18s-.14-.04-.21-.02c-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
          </svg>
          Join Telegram — Gratis
        </button>
        <p className="text-[10px] text-slate-500 mt-3">Aktivasi instan • Tanpa daftar</p>
      </div>
    </div>
  );
}
