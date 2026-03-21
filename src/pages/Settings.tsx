import { useState } from 'react';
import { Settings as SettingsIcon, User, Palette, Database, Trash2, Download, Upload, Check } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { storage } from '../lib/storage';

const THEMES = [
  { id: 'blue', label: 'Midnight Blue', color: '#3b82f6' },
  { id: 'purple', label: 'Aurora Purple', color: '#8b5cf6' },
  { id: 'emerald', label: 'Radar Green', color: '#10b981' },
  { id: 'amber', label: 'Runway Amber', color: '#f59e0b' },
];

const CALLSIGN_KEY = 'vfsturbo_callsign';
const UNITS_KEY = 'vfsturbo_units';

export default function Settings() {
  const [callsign, setCallsign] = useState(() => localStorage.getItem(CALLSIGN_KEY) || '');
  const [units, setUnits] = useState<'metric' | 'imperial'>(() => (localStorage.getItem(UNITS_KEY) as 'metric' | 'imperial') || 'imperial');
  const [saved, setSaved] = useState(false);
  const [cleared, setCleared] = useState(false);

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem(CALLSIGN_KEY, callsign);
    localStorage.setItem(UNITS_KEY, units);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleExport() {
    const logs = storage.getFlightLogs();
    const routes = storage.getRoutes();
    const data = { logs, routes, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vfsturbo-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (data.logs) storage.saveFlightLogs(data.logs);
        if (data.routes) storage.saveRoutes(data.routes);
        alert('Data imported successfully! Refresh the page to see changes.');
      } catch {
        alert('Invalid backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function handleClearData() {
    if (confirm('Are you sure you want to delete ALL flight logs and routes? This cannot be undone.')) {
      localStorage.removeItem('vfsturbo_flight_logs');
      localStorage.removeItem('vfsturbo_routes');
      setCleared(true);
      setTimeout(() => setCleared(false), 3000);
    }
  }

  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Customise your VFSturbo experience"
      />

      <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
        {/* Profile */}
        <Card>
          <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-5">
            <User size={16} className="text-sky-400" />
            Pilot Profile
          </h3>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Default Callsign</label>
              <input
                type="text"
                placeholder="e.g. VFS001"
                value={callsign}
                onChange={e => setCallsign(e.target.value.toUpperCase())}
                maxLength={8}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-2">Units</label>
              <div className="flex gap-2">
                {(['imperial', 'metric'] as const).map(u => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnits(u)}
                    className={`flex-1 py-2 rounded-xl text-sm border transition-all ${
                      units === u
                        ? 'bg-sky-600/20 border-sky-500/40 text-sky-300'
                        : 'bg-sky-950/40 border-sky-900/30 text-slate-400 hover:text-slate-300'
                    }`}
                  >
                    {u === 'imperial' ? 'Imperial (kts, ft, nm)' : 'Metric (km/h, m, km)'}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="submit"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                saved
                  ? 'bg-emerald-600/20 border border-emerald-600/30 text-emerald-400'
                  : 'bg-sky-600 hover:bg-sky-500 text-white'
              }`}
            >
              {saved ? <><Check size={14} /> Saved!</> : <><SettingsIcon size={14} /> Save Settings</>}
            </button>
          </form>
        </Card>

        {/* Appearance */}
        <Card>
          <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-5">
            <Palette size={16} className="text-sky-400" />
            Appearance
          </h3>
          <p className="text-xs text-slate-400 mb-3">Accent Color</p>
          <div className="grid grid-cols-2 gap-2">
            {THEMES.map(theme => (
              <div
                key={theme.id}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-sky-900/30 bg-sky-950/30 cursor-default"
              >
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: theme.color }}
                />
                <span className="text-xs text-slate-300">{theme.label}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-600 mt-3">Theme customisation coming soon</p>
        </Card>

        {/* Data Management */}
        <Card className="md:col-span-2">
          <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-5">
            <Database size={16} className="text-sky-400" />
            Data Management
          </h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-sky-950/60 hover:bg-sky-900/40 text-slate-300 rounded-xl text-sm border border-sky-900/30 transition-colors"
            >
              <Download size={14} />
              Export Backup
            </button>
            <label className="flex items-center gap-2 px-4 py-2 bg-sky-950/60 hover:bg-sky-900/40 text-slate-300 rounded-xl text-sm border border-sky-900/30 transition-colors cursor-pointer">
              <Upload size={14} />
              Import Backup
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
            <button
              onClick={handleClearData}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm border transition-colors ${
                cleared
                  ? 'bg-emerald-900/20 border-emerald-900/30 text-emerald-400'
                  : 'bg-red-950/20 hover:bg-red-900/20 text-red-400 border-red-900/20'
              }`}
            >
              {cleared ? <><Check size={14} /> Cleared!</> : <><Trash2 size={14} /> Clear All Data</>}
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-3">
            All data is stored locally in your browser. Export regularly to keep a backup.
          </p>
        </Card>
      </div>
    </div>
  );
}
