export default function MonitorPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Monitor</h1>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-sm text-text-muted mb-1">GPU Memory</div>
          <div className="bg-surface border border-border-input rounded-md p-3">
            <div className="text-2xl font-bold text-accent">8.2 GB</div>
            <div className="text-xs text-text-muted">/ 24 GB</div>
          </div>
        </div>
        <div>
          <div className="text-sm text-text-muted mb-1">CPU Usage</div>
          <div className="bg-surface border border-border-input rounded-md p-3">
            <div className="text-2xl font-bold">45%</div>
            <div className="text-xs text-text-muted">of 16 cores</div>
          </div>
        </div>
        <div>
          <div className="text-sm text-text-muted mb-1">Active Threads</div>
          <div className="bg-surface border border-border-input rounded-md p-3">
            <div className="text-2xl font-bold">12</div>
            <div className="text-xs text-text-muted">concurrent</div>
          </div>
        </div>
        <div>
          <div className="text-sm text-text-muted mb-1">Requests/sec</div>
          <div className="bg-surface border border-border-input rounded-md p-3">
            <div className="text-2xl font-bold">2.3k</div>
            <div className="text-xs text-text-muted">per second</div>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-lg font-bold mb-3">System Stats</div>
        <div className="grid grid-cols-3">
          <div>
            <div className="text-3xl font-bold mb-1">99.9%</div>
            <div className="text-xs text-text-muted">Uptime</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-1">1.2s</div>
            <div className="text-xs text-text-muted">Avg latency</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-1">94%</div>
            <div className="text-xs text-text-muted">Cache hit</div>
          </div>
        </div>
      </div>
    </div>
  );
}
TS
echo "monitor written"
