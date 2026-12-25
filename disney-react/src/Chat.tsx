import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";

// A server can be enabled with VITE_CHAT_SERVER_URL.  Without it the widget
// remains usable as a local chat instead of continually trying to reach localhost.
const chatServerUrl = import.meta.env.VITE_CHAT_SERVER_URL;
const socket = chatServerUrl ? io(chatServerUrl, { autoConnect: false }) : null;

interface Message {
  user: string;
  message: string;
  time: string;
}

interface ChatProps {
  user: { username: string };
}

export default function Chat({ user }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const room = "general";
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!socket) return;
    socket.connect();
    socket.emit("join_room", room);
    socket.on("receive_message", (data: Message) => {
      setMessages(prev => [...prev, data]);
    });
    return () => {
      socket.off("receive_message");
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const message = input.trim();
    if (socket) {
      socket.emit("send_message", { room, user: user.username, message });
    } else {
      setMessages(prev => [...prev, { user: user.username, message, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
    }
    setInput("");
  };

  return (
    <>
      <button onClick={() => setOpen(v => !v)}
        style={{ position: "fixed", bottom: 24, right: 24, width: 56, height: 56, borderRadius: "50%", background: "var(--accent)", border: "none", fontSize: 24, cursor: "pointer", boxShadow: "0 4px 20px var(--accent-glow)", zIndex: 1000 }}>
        💬
      </button>
      {open && (
        <div style={{ position: "fixed", bottom: 90, right: 24, width: 320, height: 420, background: "var(--bg-surface)", border: "1px solid var(--border-glass)", borderRadius: 20, display: "flex", flexDirection: "column", zIndex: 1000, boxShadow: "var(--shadow-card)" }}>
          <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border-glass)", color: "var(--accent)", fontWeight: 700, fontSize: 15 }}>
            💬 Umumiy chat {!socket && "(mahalliy)"}
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
            {messages.length === 0 && (
              <p style={{ color: "var(--text-muted)", textAlign: "center", marginTop: 40, fontSize: 13 }}>Hali xabar yo'q. Birinchi bo'ling! 👋</p>
            )}
            {messages.map((msg, i) => (
              <div key={i} style={{ background: "var(--accent-dim)", borderRadius: 12, padding: "8px 12px" }}>
                <span style={{ color: "var(--accent)", fontWeight: 600, fontSize: 12 }}>{msg.user}</span>
                <span style={{ color: "var(--text-muted)", fontSize: 11, marginLeft: 8 }}>{msg.time}</span>
                <p style={{ color: "var(--text-primary)", fontSize: 13, marginTop: 4 }}>{msg.message}</p>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div style={{ padding: "10px 14px", borderTop: "1px solid var(--border-glass)", display: "flex", gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Xabar yozing..." 
              style={{ flex: 1, padding: "8px 12px", borderRadius: 10, border: "1px solid var(--border-glass)", background: "var(--bg-glass)", color: "var(--text-primary)", fontSize: 13, outline: "none" }} />
            <button onClick={sendMessage}
              style={{ padding: "8px 14px", background: "var(--accent)", color: "#00121b", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
