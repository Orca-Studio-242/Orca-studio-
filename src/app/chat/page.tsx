"use client";
import { useEffect, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

export default function ChatPage() {
  const [models, setModels] = useState<string[]>([]);
  const [model, setModel] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/chat").then(async (r) => {
      if (!r.ok) return setError(await r.text());
      const list: string[] = await r.json();
      setModels(list);
      setModel(list[0] ?? "");
      if (!list.length) setError("No models in Ollama yet. Add one first.");
    });
  }, []);

  async function send() {
    if (!input.trim() || !model || busy) return;
    const history: Msg[] = [...msgs, { role: "user", content: input }];
    setMsgs(history);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, messages: history }),
      });
      if (!res.ok || !res.body) throw new Error(await res.text());
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";
      let reply = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const lines = (buffer + value).split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line) continue;
          const part = JSON.parse(line);
          if (part.error) throw new Error(part.error);
          reply += part.message?.content ?? "";
          setMsgs([...history, { role: "assistant", content: reply }]);
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex h-screen flex-col mx-auto max-w-3xl p-4 gap-3">
      <select aria-label="Model" value={model} onChange={(e) => setModel(e.target.value)} className="self-start bg-surface border border-border-input rounded-lg px-3 py-2 text-sm">
        {models.map((m) => <option key={m}>{m}</option>)}
      </select>
      <div className="flex-1 overflow-y-auto space-y-3">
        {!msgs.length && <h1 className="mt-24 text-center text-2xl font-semibold">What can I help with?</h1>}
        {msgs.map((m, i) => (
          <div key={i} className={`whitespace-pre-wrap rounded-2xl px-4 py-2 w-fit max-w-[85%] ${m.role === "user" ? "ml-auto bg-accent text-on-accent" : "bg-surface"}`}>{m.content}</div>
        ))}
        {error && <p role="alert" className="text-sm text-warning">{error}</p>}
      </div>
      <div className="flex gap-2 rounded-2xl border border-border-input bg-surface p-2">
        <input aria-label="Message" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Message..." className="flex-1 bg-transparent px-3 outline-none text-sm" />
        <button onClick={send} disabled={busy || !model} className="rounded-xl bg-accent text-on-accent px-4 py-2 text-sm font-semibold disabled:opacity-50">Send</button>
      </div>
    </div>
  );
}
