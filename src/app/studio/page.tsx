"use client";
import { useState } from "react";
import { data } from "@/lib/data/api";

export default function StudioPage() {
  const datasets = data.datasets.list();
  const models = data.models.list();
  const [baseModel, setBaseModel] = useState(models[0]?.id ?? "");
  const [dataset, setDataset] = useState(datasets[0]?.id ?? "");
  const [method, setMethod] = useState<"lora" | "qlora" | "full">("qlora");
  const [status, setStatus] = useState<string | null>(null);

  function start() {
    if (!baseModel || !dataset) return;
    const run = data.runs.list().length + 1;
    setStatus(`Run #${run} queued (${method})`);
  }

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Training</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-text-muted mb-1">Base model</label>
          <select value={baseModel} onChange={(e) => setBaseModel(e.target.value)} className="w-full bg-surface border border-border-input rounded-md px-3 py-2 text-sm">
            {models.map((m) => <option key={m.id} value={m.id}>{m.repoId}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Dataset</label>
          <select value={dataset} onChange={(e) => setDataset(e.target.value)} className="w-full bg-surface border border-border-input rounded-md px-3 py-2 text-sm">
            {datasets.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Method</label>
          <select value={method} onChange={(e) => setMethod(e.target.value as any)} className="w-full bg-surface border border-border-input rounded-md px-3 py-2 text-sm">
            <option value="lora">LoRA</option>
            <option value="qlora">QLoRA</option>
            <option value="full">Full fine-tune</option>
          </select>
        </div>
        <button onClick={start} className="px-4 py-2 rounded-md bg-accent text-on-accent text-sm font-semibold">
          Start training
        </button>
        {status && <div className="text-sm text-text-muted mt-4">{status}</div>}
      </div>
    </div>
  );
}
