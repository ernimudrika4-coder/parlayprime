import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function VIPFloatingButton() {
  const { openVipModal, vipModalOpen, chatOpen } = useApp();
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setExpanded(true), 5000);
    const t2 = setTimeout(() => setExpanded(false), 12000);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, []);

  if (vipModalOpen || dismissed) return null;

  return (
    <div className={`fixed left-5 bottom-5 z-40 transition-all ${chatOpen ? "scale-90 opacity-70" : ""}`}>
      {expanded && (
        <div className="absolute bottom-full left-0 mb-2 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl shadow-2xl shadow-yellow-500/40 p-3 w-64 animate-slide-up">
          <button
            onClick={(e) => { e.stopPropagation(); setExpanded(false); setDismissed(true); }}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-900 text-white text-xs hover:bg-slate-800"
          >✕</button>
          <p className="text-white font-bold text-sm mb-1">🔥 5 Picks Hari Ini!</p>
          <p className="text-yellow-100 text-xs">Join channel VIP gratis untuk akses langsung. Tanpa daftar!</p>
        </div>
      )}

      <button
        onClick={() => openVipModal("floating")}
        onMouseEnter={() => setExpanded(true)}
        className="group relative flex items-center gap-2 bg-gradient-to-br from-yellow-500 via-orange-500 to-pink-500 hover:from-yellow-400 hover:to-orange-400 text-white font-bold px-4 py-3 rounded-full shadow-2xl shadow-yellow-500/40 transition hover:scale-105"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-yellow-500 opacity-75 animate-ping"></span>
        <span className="relative text-xl">👑</span>
        <span className="relative text-sm font-black tracking-wide">VIP</span>
        <span className="relative bg-white/20 backdrop-blur text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">FREE</span>
      </button>
    </div>
  );
}
