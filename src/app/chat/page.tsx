"use client";
import { useState } from "react";
import { data } from "@/lib/data/api";

export default function ChatPage() {
  const threads = data.threads.list();
  const [active, setActive] = useState(threads[0]?.id ?? null);
  const msgs = active ? data.messages.list(active) : [];
  const [input, setInput] = useState("");
  const [list, setList] = useState(msgs);

  function send() {
    if (!input.trim() || !active) return;
    const m = data.messages.add({ threadId: active, role: "user", content: input });
    setList((l) => [...l, m]);
    const reply = data.messages.add({ threadId: active, role: "assistant", content: "Echo: " + input });
    setList((l) => [...l, reply]);
    setInput("");
  }

  return (
    <div className="flex h-screen">
      <div className="w-60 border-r border-border bg-surface p-3 overflow-y-auto">
        <div className="text-xs text-text-muted mb-2 uppercase">Threads</div>
        {threads.map((t) => (
          <button
            key={t.id}
            onClick={() => { setActive(t.id); setList(data.messages.list(t.id)); }}
            className={`block w-full text-left px-3 py-2 rounded-md text-sm mb-1 ${active === t.id ? "bg-surface-2" : "hover:bg-surface-2"}`}
          >
            {t.title}
          </button>
        ))}
        {threads.length === 0 && <div className="text-text-muted text-sm">No threads yet.</div>}
      </div>
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {list.length === 0 && <div className="text-text-muted">No messages yet. Send one to begin.</div>}
          {list.map((m) => (
            <div key={m.id} className={`max-w-2xl ${m.role === "user" ? "ml-auto" : ""}`}>
              <div className={`rounded-lg px-4 py-2 ${m.role === "user" ? "bg-accent text-on-accent" : "bg-surface"}`}>
                {m.content}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-border p-4 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Message..."
            aria-label="Message"
            className="flex-1 bg-surface border border-border-input rounded-md px-3 py-2 text-sm"
          />
          <button onClick={send} className="px-4 py-2 rounded-md bg-accent text-on-accent text-sm font-semibold">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
