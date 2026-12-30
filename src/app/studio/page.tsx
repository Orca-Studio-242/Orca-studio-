"use client";
import { useState } from "react";

export default function StudioPage() {
  const [file, setFile] = useState<File | null>(null);
  const [log, setLog] = useState("");
  const [running, setRunning] = useState(false);
  const done = log.match(/QUANTA_DONE ([0-9a-f-]{36})/)?.[1];

  async function start() {
    if (!file) return;
    setRunning(true);
    setLog("Starting...\n");
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/train", { method: "POST", body });
      if (!res.ok || !res.body) {
        setLog("Error: " + (await res.text()));
        return;
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        setLog((l) => (l + value).slice(-20000));
      }
    } catch (e) {
      setLog((l) => l + "\nConnection lost: " + String(e));
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="p-8 max-w-4xl space-y-4">
      <h1 className="text-2xl font-bold">Training</h1>
      <p className="text-sm text-text-muted">LoRA on Gemma 3 270M. Needs an NVIDIA GPU. Keep this page open.</p>
      <label className="block text-sm">
        Dataset (.jsonl)
        <input type="file" accept=".jsonl" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="block mt-1" />
      </label>
      <button onClick={start} disabled={!file || running} className="px-4 py-2 rounded-md bg-accent text-on-accent text-sm font-semibold disabled:opacity-50">
        {running ? "Training..." : "Start training"}
      </button>
      {log && <pre className="bg-surface rounded-md p-3 text-xs whitespace-pre-wrap max-h-96 overflow-auto">{log}</pre>}
      {done && <a href={`/api/train?id=${done}`} className="underline">Download GGUF</a>}
    </div>
  );
}
