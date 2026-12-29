import { data } from "@/lib/data/api";

export default function ExportPage() {
  const runs = data.runs.list();
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Export</h1>
      {runs.length === 0 && <p className="text-text-muted">No training runs to export yet.</p>}
      <div className="space-y-3">
        {runs.map((r) => (
          <div key={r.id} className="border border-border rounded-lg p-4 bg-surface flex items-center justify-between">
            <div>
              <div className="font-semibold">Run {r.id}</div>
              <div className="text-sm text-text-muted">{r.method} · {r.status}</div>
            </div>
            <button className="px-3 py-1.5 rounded-md bg-accent text-on-accent text-sm font-semibold">
              Export to GGUF
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
