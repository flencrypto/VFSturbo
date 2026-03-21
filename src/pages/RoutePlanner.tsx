import { useState } from 'react';
import { Plus, Trash2, Map, Navigation, Calendar } from 'lucide-react';
import type { Route } from '../types';
import { storage } from '../lib/storage';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';

const EMPTY_FORM = {
  name: '',
  origin: '',
  destination: '',
  distance: 0,
  waypoints: '',
};

export default function Routes() {
  const [routes, setRoutes] = useState<Route[]>(() => storage.getRoutes());
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...EMPTY_FORM });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const waypoints = form.waypoints
      .split(/[\s,]+/)
      .map(w => w.trim().toUpperCase())
      .filter(Boolean);
    const newRoute: Route = {
      id: `route-${Date.now()}`,
      name: form.name,
      origin: form.origin.toUpperCase(),
      destination: form.destination.toUpperCase(),
      distance: form.distance,
      waypoints,
      createdAt: new Date().toISOString().split('T')[0],
    };
    storage.addRoute(newRoute);
    setRoutes(storage.getRoutes());
    setForm({ ...EMPTY_FORM });
    setShowForm(false);
  }

  function handleDelete(id: string) {
    storage.deleteRoute(id);
    setRoutes(storage.getRoutes());
  }

  return (
    <div>
      <PageHeader
        title="Route Planner"
        subtitle="Save and manage your favourite flight routes"
        actions={
          <button
            onClick={() => setShowForm(v => !v)}
            className="flex items-center gap-2 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-sm font-medium transition-colors"
          >
            <Plus size={15} />
            New Route
          </button>
        }
      />

      {showForm && (
        <Card className="mb-6 border-sky-600/30">
          <h3 className="text-base font-semibold text-white mb-5 flex items-center gap-2">
            <Map size={16} className="text-sky-400" />
            Create Route
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="col-span-2 md:col-span-3">
              <label className="text-xs text-slate-400 block mb-1">Route Name</label>
              <input
                type="text"
                required
                placeholder="e.g. London to Paris"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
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
                onChange={e => setForm(f => ({ ...f, origin: e.target.value }))}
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
                onChange={e => setForm(f => ({ ...f, destination: e.target.value }))}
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
            <div className="col-span-2 md:col-span-3">
              <label className="text-xs text-slate-400 block mb-1">Waypoints (space or comma separated ICAO codes)</label>
              <input
                type="text"
                placeholder="e.g. EGLL DVR LFPG"
                value={form.waypoints}
                onChange={e => setForm(f => ({ ...f, waypoints: e.target.value }))}
                className="w-full bg-sky-950/60 border border-sky-900/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
            </div>
            <div className="col-span-2 md:col-span-3 flex gap-3 pt-2">
              <button
                type="submit"
                className="px-5 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-sm font-medium transition-colors"
              >
                Save Route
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

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {routes.map(route => (
          <Card key={route.id} hover>
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-sky-600/20 border border-sky-600/20 flex items-center justify-center">
                <Map size={18} className="text-sky-400" />
              </div>
              <button
                onClick={() => handleDelete(route.id)}
                className="p-1.5 text-slate-600 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
              >
                <Trash2 size={13} />
              </button>
            </div>
            <h3 className="text-base font-semibold text-white mb-1">{route.name}</h3>
            <p className="text-lg font-bold text-sky-400 mb-3">
              {route.origin} → {route.destination}
            </p>
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2 text-slate-400">
                <Navigation size={13} />
                <span>{route.distance} nm</span>
              </div>
              {route.waypoints.length > 0 && (
                <div className="flex items-start gap-2 text-slate-400">
                  <Map size={13} className="mt-0.5 flex-shrink-0" />
                  <span className="text-xs">{route.waypoints.join(' → ')}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-slate-500">
                <Calendar size={13} />
                <span className="text-xs">{route.createdAt}</span>
              </div>
            </div>
          </Card>
        ))}
        {routes.length === 0 && (
          <div className="col-span-3">
            <Card>
              <p className="text-center text-slate-500 py-12 text-sm">
                No routes saved yet. Click "New Route" to plan your first route.
              </p>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
