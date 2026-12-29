import { data } from "@/lib/data/api";

export default function HubPage() {
  const models = data.models.list();
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Models</h1>
      {models.length === 0 && <p className="text-text-muted">No models yet.</p>}
      <div className="grid gap-3">
        {models.map((m) => (
          <div key={m.id} className="border border-border rounded-lg p-4 bg-surface">
            <div className="font-semibold">{m.repoId}</div>
            <div className="text-sm text-text-muted">{m.quant ?? "—"} · {m.sizeBytes ? (m.sizeBytes / 1e9).toFixed(1) + " GB" : "unknown"}</div>
            <div className="text-xs text-text-muted mt-1">{m.downloadedAt ? "Downloaded" : "Not downloaded"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
