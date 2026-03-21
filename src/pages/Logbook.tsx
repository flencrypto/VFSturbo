import { useState } from 'react';
import { Plus, Trash2, Star, Search, Plane, Clock, Navigation } from 'lucide-react';
import type { FlightLog } from '../types';
import { storage } from '../lib/storage';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { AIRCRAFT_DB } from '../data/aircraft';

const EMPTY_FORM: Omit<FlightLog, 'id'> = {
  date: new Date().toISOString().split('T')[0],
  aircraft: '',
  callsign: '',
  origin: '',
  destination: '',
  duration: 0,
  distance: 0,
  maxAltitude: 0,
  maxSpeed: 0,
  notes: '',
  rating: 5,
};

function formatDuration(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export default function Logbook() {
  const [logs, setLogs] = useState<FlightLog[]>(() => storage.getFlightLogs());
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [search, setSearch] = useState('');

  const filtered = logs.filter(l =>
    search === '' ||
    l.origin.toLowerCase().includes(search.toLowerCase()) ||
    l.destination.toLowerCase().includes(search.toLowerCase()) ||
    l.aircraft.toLowerCase().includes(search.toLowerCase()) ||
    l.callsign.toLowerCase().includes(search.toLowerCase())
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newLog: FlightLog = {
      ...form,
      id: `log-${Date.now()}`,
    };
    storage.addFlightLog(newLog);
    setLogs(storage.getFlightLogs());
    setForm({ ...EMPTY_FORM });
    setShowForm(false);
  }

  function handleDelete(id: string) {
    storage.deleteFlightLog(id);
    setLogs(storage.getFlightLogs());
  }

  return (
    <div>
      <PageHeader
        title="Flight Logbook"
        subtitle={`${logs.length} flights recorded`}
        actions={
          <button
            onClick={() => setShowForm(v => !v)}
            className="flex items-center gap-2 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-sm font-medium transition-colors"
          >
            <Plus size={15} />
            Log Flight
          </button>
        }
      />

      {/* Add Flight Form */}
      {showForm && (
        <Card className="mb-6 border-sky-600/30">
          <h3 className="text-base font-semibold text-white mb-5 flex items-center gap-2">
            <Plane size={16} className="text-sky-400" />
            New Flight Entry
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Date</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Aircraft</label>
              <select
                required
                value={form.aircraft}
                onChange={e => setForm(f => ({ ...f, aircraft: e.target.value }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
              >
                <option value="">Select aircraft</option>
                {AIRCRAFT_DB.map(a => (
                  <option key={a.id} value={a.name}>{a.name}</option>
                ))}
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Callsign</label>
              <input
                type="text"
                required
                placeholder="e.g. BAW123"
                value={form.callsign}
                onChange={e => setForm(f => ({ ...f, callsign: e.target.value.toUpperCase() }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Origin (ICAO)</label>
              <input
                type="text"
                required
                placeholder="e.g. EGLL"
                maxLength={4}
                value={form.origin}
                onChange={e => setForm(f => ({ ...f, origin: e.target.value.toUpperCase() }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Destination (ICAO)</label>
              <input
                type="text"
                required
                placeholder="e.g. LFPG"
                maxLength={4}
                value={form.destination}
                onChange={e => setForm(f => ({ ...f, destination: e.target.value.toUpperCase() }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Duration (minutes)</label>
              <input
                type="number"
                required
                min={1}
                placeholder="e.g. 90"
                value={form.duration || ''}
                onChange={e => setForm(f => ({ ...f, duration: Number(e.target.value) }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Distance (nm)</label>
              <input
                type="number"
                required
                min={1}
                placeholder="e.g. 212"
                value={form.distance || ''}
                onChange={e => setForm(f => ({ ...f, distance: Number(e.target.value) }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Max Altitude (ft)</label>
              <input
                type="number"
                required
                min={0}
                placeholder="e.g. 35000"
                value={form.maxAltitude || ''}
                onChange={e => setForm(f => ({ ...f, maxAltitude: Number(e.target.value) }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Max Speed (kts)</label>
              <input
                type="number"
                required
                min={0}
                placeholder="e.g. 452"
                value={form.maxSpeed || ''}
                onChange={e => setForm(f => ({ ...f, maxSpeed: Number(e.target.value) }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
            </div>
            <div className="col-span-2 md:col-span-3">
              <label className="text-xs text-slate-400 block mb-1">Notes</label>
              <textarea
                rows={2}
                placeholder="Flight notes..."
                value={form.notes}
                onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600 resize-none"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Rating</label>
              <div className="flex gap-1 pt-1">
                {[1, 2, 3, 4, 5].map(n => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, rating: n }))}
                  >
                    <Star
                      size={20}
                      className={n <= form.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700 hover:text-slate-500'}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="col-span-2 md:col-span-3 flex gap-3 pt-2">
              <button
                type="submit"
                className="px-5 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-sm font-medium transition-colors"
              >
                Save Flight
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2 bg-sky-950/60 hover:bg-sky-900/40 text-slate-400 rounded-xl text-sm font-medium transition-colors border border-sky-900/40"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* Search */}
      <div className="relative mb-6">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Search by airport, aircraft, callsign..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-sky-950/40 border border-sky-900/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
        />
      </div>

      {/* Flights Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-slate-500 uppercase tracking-wide border-b border-sky-900/30">
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Route</th>
                <th className="pb-3 pr-4">Aircraft</th>
                <th className="pb-3 pr-4">
                  <Clock size={12} className="inline mr-1" />Duration
                </th>
                <th className="pb-3 pr-4">
                  <Navigation size={12} className="inline mr-1" />Distance
                </th>
                <th className="pb-3 pr-4">Altitude</th>
                <th className="pb-3 pr-4">Rating</th>
                <th className="pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(log => (
                <tr key={log.id} className="border-b border-sky-900/20 last:border-0 hover:bg-sky-900/10 transition-colors">
                  <td className="py-3 pr-4 text-sm text-slate-400">{log.date}</td>
                  <td className="py-3 pr-4">
                    <p className="text-sm font-medium text-white">{log.origin} → {log.destination}</p>
                    <p className="text-xs text-slate-500">{log.callsign}</p>
                  </td>
                  <td className="py-3 pr-4 text-sm text-slate-300">{log.aircraft}</td>
                  <td className="py-3 pr-4 text-sm text-slate-300">{formatDuration(log.duration)}</td>
                  <td className="py-3 pr-4 text-sm text-slate-300">{log.distance} nm</td>
                  <td className="py-3 pr-4 text-sm text-slate-300">{log.maxAltitude.toLocaleString()} ft</td>
                  <td className="py-3 pr-4">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={11} className={i < log.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'} />
                      ))}
                    </div>
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() => handleDelete(log.id)}
                      className="p-1.5 text-slate-600 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
                      title="Delete flight"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500 text-sm">
                    {search ? 'No flights match your search.' : 'No flights logged yet. Click "Log Flight" to add your first entry.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
