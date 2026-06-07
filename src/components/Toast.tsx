import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

export default function Toast() {
  const { notifications, markNotificationRead } = useApp();
  const [visible, setVisible] = useState<string[]>([]);

  useEffect(() => {
    const unread = notifications.filter((n) => !n.read).slice(0, 3);
    unread.forEach((n) => {
      if (!visible.includes(n.id)) {
        setVisible((prev) => [...prev, n.id]);
        setTimeout(() => {
          markNotificationRead(n.id);
          setVisible((prev) => prev.filter((id) => id !== n.id));
        }, 5000);
      }
    });
  }, [notifications, visible, markNotificationRead]);

  const active = notifications.filter((n) => visible.includes(n.id));

  const colorMap: Record<string, string> = {
    success: "from-emerald-600 to-green-700 border-emerald-400",
    error: "from-red-600 to-rose-700 border-red-400",
    warning: "from-yellow-600 to-orange-700 border-yellow-400",
    info: "from-cyan-600 to-blue-700 border-cyan-400",
    achievement: "from-yellow-500 via-orange-500 to-pink-600 border-yellow-300",
  };

  return (
    <div className="fixed top-20 right-4 z-[100] space-y-3 max-w-sm">
      {active.map((n) => (
        <div
          key={n.id}
          className={`bg-gradient-to-br ${colorMap[n.type]} border rounded-xl shadow-2xl p-4 animate-slide-in cursor-pointer`}
          onClick={() => {
            markNotificationRead(n.id);
            setVisible((prev) => prev.filter((id) => id !== n.id));
          }}
        >
          <p className="font-bold text-white text-sm">{n.title}</p>
          <p className="text-white/90 text-xs mt-1">{n.message}</p>
        </div>
      ))}
    </div>
  );
}
