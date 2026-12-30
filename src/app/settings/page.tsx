export default function SettingsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-text-muted mb-1">API Base URL</label>
          <input type="text" className="w-full bg-surface border border-border-input rounded-md px-3 py-2 text-sm" placeholder="http://localhost:8000" />
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Model Registry</label>
          <select className="w-full bg-surface border border-border-input rounded-md px-3 py-2 text-sm">
            <option value="local">Local cache</option>
            <option value="hub">Hub</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Email Notifications</label>
          <select className="w-full bg-surface border border-border-input rounded-md px-3 py-2 text-sm">
            <option value="always">Always</option>
            <option value="never">Never</option>
            <option value="errors-only">Errors only</option>
          </select>
        </div>
        <button className="px-4 py-3 rounded-md bg-accent text-on-accent text-sm font-semibold">
          Save settings
        </button>
      </div>
    </div>
  );
}
TS
echo "settings written"
