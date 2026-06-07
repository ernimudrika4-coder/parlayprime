import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";

export default function Chatbot() {
  const { chatOpen, setChatOpen, chatMessages, sendChatMessage, clearChat, user } = useApp();
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight, behavior: "smooth" });
  }, [chatMessages, typing]);

  useEffect(() => {
    if (chatMessages.length > 0 && chatMessages[chatMessages.length - 1].role === "user") {
      setTyping(true);
      const t = setTimeout(() => setTyping(false), 1600);
      return () => clearTimeout(t);
    }
  }, [chatMessages]);

  const handleSend = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    sendChatMessage(msg);
    setInput("");
  };

  const quickPrompts = ["Tips hari ini", "Buatkan parlay", "Analisa Real Madrid", "Kelly Calculator"];

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl shadow-purple-500/40 flex items-center justify-center text-2xl hover:scale-110 transition"
      >
        {chatOpen ? "✕" : "🤖"}
        {!chatOpen && (
          <span className="absolute top-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-950 animate-pulse"></span>
        )}
      </button>

      {/* Chat Window */}
      {chatOpen && (
        <div className="fixed bottom-24 right-5 z-40 w-[calc(100vw-2.5rem)] sm:w-96 h-[500px] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">🤖</div>
              <div>
                <p className="text-white font-bold text-sm">ParlayBot AI</p>
                <p className="text-purple-100 text-[10px] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                  Online • Powered by AI
                </p>
              </div>
            </div>
            <button onClick={clearChat} className="text-white/70 hover:text-white text-xs" title="Clear chat">🗑️</button>
          </div>

          {/* Messages */}
          <div ref={messagesRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950">
            {chatMessages.length === 0 && (
              <div className="text-center py-8">
                <p className="text-5xl mb-3">🤖</p>
                <p className="text-white font-bold text-sm mb-1">Halo {user?.name || "Bettor"}!</p>
                <p className="text-slate-400 text-xs mb-4">Saya ParlayBot. Tanya apa saja tentang betting!</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {quickPrompts.map(p => (
                    <button
                      key={p}
                      onClick={() => handleSend(p)}
                      className="text-xs bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 border border-purple-500/30 px-3 py-1.5 rounded-full"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {chatMessages.map(m => (
              <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl p-3 ${
                  m.role === "user"
                    ? "bg-gradient-to-br from-emerald-500 to-cyan-500 text-white rounded-br-sm"
                    : "bg-slate-800 text-slate-100 rounded-bl-sm"
                }`}>
                  <p className="text-xs whitespace-pre-line">{m.text}</p>
                  {m.suggestions && m.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {m.suggestions.map(s => (
                        <button
                          key={s}
                          onClick={() => handleSend(s)}
                          className="text-[10px] bg-slate-900/60 hover:bg-slate-700 text-cyan-300 px-2 py-1 rounded-full"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-slate-800 rounded-2xl rounded-bl-sm p-3 flex gap-1">
                  <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></span>
                  <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-800 bg-slate-900">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Tanya apa saja..."
                className="flex-1 bg-slate-800 border border-slate-700 rounded-full px-4 py-2 text-white text-sm focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center disabled:opacity-50"
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
