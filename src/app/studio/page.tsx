"use client";
import { useState } from "react";
import { data } from "@/lib/data/api";

const TRAINING_METHODS = [
  { value: "lora", label: "LoRA", desc: "Low-Rank Adaptation — fast, lightweight" },
  { value: "qlora", label: "QLoRA", desc: "4-bit quantized LoRA — minimal VRAM" },
  { value: "full", label: "Full Fine-Tune", desc: "Full parameter training — highest quality, most VRAM" },
  { value: "pretraining", label: "Pre-training", desc: "Train from scratch on a corpus" },
  { value: "rl", label: "Reinforcement Learning", desc: "RL training with reward functions" },
  { value: "grpo", label: "GRPO", desc: "Group Relative Policy Optimization" },
  { value: "dpo", label: "DPO", desc: "Direct Preference Optimization" },
  { value: "fp8", label: "FP8 Training", desc: "Mixed precision FP8 training" },
  { value: "nvfp4", label: "NVFP4", desc: "NVIDIA FP4 quantized training" },
];

export default function StudioPage() {
  const datasets = data.datasets.list();
  const models = data.models.list();
  const [baseModel, setBaseModel] = useState(models[0]?.id ?? "");
  const [dataset, setDataset] = useState(datasets[0]?.id ?? "");
  const [method, setMethod] = useState("qlora");
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const methodInfo = TRAINING_METHODS.find((m) => m.value === method);

  function start() {
    if (!baseModel || !dataset) return;
    setSubmitting(true);
    setStatus(`Run queued: ${methodInfo?.label}`);
    setTimeout(() => {
      setSubmitting(false);
    }, 1500);
  }

  return (
    <div className="p-8 max-w-4xl">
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
          <label className="block text-sm text-text-muted mb-1">Training method</label>
          <select value={method} onChange={(e) => setMethod(e.target.value as any)} className="w-full bg-surface border border-border-input rounded-md px-3 py-2 text-sm">
            {TRAINING_METHODS.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
          <p className="text-xs text-text-muted mt-1">{methodInfo?.desc}</p>
        </div>
        <button onClick={start} disabled={submitting} className="px-4 py-2 rounded-md bg-accent text-on-accent text-sm font-semibold disabled:opacity-50">
          {submitting ? "Starting..." : "Start training"}
        </button>
        {status && <div className="text-sm text-text-muted mt-4">{status}</div>}
      </div>
    </div>
  );
}
TS
echo "studio updated"
