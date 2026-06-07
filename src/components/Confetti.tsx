import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

interface Particle {
  id: number;
  x: number;
  delay: number;
  duration: number;
  color: string;
  shape: "square" | "circle" | "triangle";
  size: number;
  rotate: number;
}

const colors = ["#10b981", "#06b6d4", "#a855f7", "#f59e0b", "#ec4899", "#ef4444", "#ffffff"];

export default function Confetti() {
  const { confetti } = useApp();
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (confetti) {
      const newParticles = Array.from({ length: 100 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        delay: Math.random() * 500,
        duration: 2000 + Math.random() * 2000,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: ["square", "circle", "triangle"][Math.floor(Math.random() * 3)] as Particle["shape"],
        size: 6 + Math.random() * 8,
        rotate: Math.random() * 720,
      }));
      setParticles(newParticles);
      const t = setTimeout(() => setParticles([]), 4500);
      return () => clearTimeout(t);
    }
  }, [confetti]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute confetti-piece"
          style={{
            left: `${p.x}%`,
            top: "-20px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.shape === "triangle" ? "transparent" : p.color,
            borderRadius: p.shape === "circle" ? "50%" : "0",
            animation: `confetti-fall ${p.duration}ms cubic-bezier(0.4, 0, 0.6, 1) ${p.delay}ms forwards`,
            transform: `rotate(${p.rotate}deg)`,
            borderLeft: p.shape === "triangle" ? `${p.size / 2}px solid transparent` : undefined,
            borderRight: p.shape === "triangle" ? `${p.size / 2}px solid transparent` : undefined,
            borderBottom: p.shape === "triangle" ? `${p.size}px solid ${p.color}` : undefined,
          }}
        />
      ))}
    </div>
  );
}
