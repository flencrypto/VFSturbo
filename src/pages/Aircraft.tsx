import { useState } from 'react';
import { Plane, Search, Zap, TrendingUp, Wind } from 'lucide-react';
import { AIRCRAFT_DB } from '../data/aircraft';
import type { Aircraft } from '../types';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';

const TYPE_LABELS: Record<Aircraft['type'], string> = {
  commercial: 'Commercial',
  general: 'General Aviation',
  military: 'Military',
  cargo: 'Cargo',
};

const TYPE_COLORS: Record<Aircraft['type'], string> = {
  commercial: 'bg-sky-600/20 text-sky-400 border-sky-600/20',
  general: 'bg-emerald-600/20 text-emerald-400 border-emerald-600/20',
  military: 'bg-red-600/20 text-red-400 border-red-600/20',
  cargo: 'bg-amber-600/20 text-amber-400 border-amber-600/20',
};

export default function AircraftPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<Aircraft['type'] | 'all'>('all');
  const [selected, setSelected] = useState<Aircraft | null>(null);

  const filtered = AIRCRAFT_DB.filter(a => {
    const matchesSearch =
      search === '' ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.icao.toLowerCase().includes(search.toLowerCase()) ||
      a.manufacturer.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || a.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div>
      <PageHeader
        title="Aircraft Encyclopedia"
        subtitle={`${AIRCRAFT_DB.length} aircraft in database`}
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search aircraft..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-sky-950/40 border border-sky-900/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'commercial', 'general', 'military', 'cargo'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                typeFilter === t
                  ? 'bg-sky-600/30 border-sky-500/40 text-sky-300'
                  : 'bg-sky-950/30 border-sky-900/30 text-slate-400 hover:text-slate-300'
              }`}
            >
              {t === 'all' ? 'All' : TYPE_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(aircraft => (
          <Card
            key={aircraft.id}
            hover
            className={selected?.id === aircraft.id ? 'border-sky-500/50' : ''}
          >
            <div
              onClick={() => setSelected(selected?.id === aircraft.id ? null : aircraft)}
              className="cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-sky-900/60 flex items-center justify-center">
                  <Plane size={18} className="text-sky-400" />
                </div>
                <span className={`text-xs px-2 py-1 rounded-lg border font-medium ${TYPE_COLORS[aircraft.type]}`}>
                  {TYPE_LABELS[aircraft.type]}
                </span>
              </div>

              <h3 className="text-base font-semibold text-white mb-0.5">{aircraft.name}</h3>
              <p className="text-xs text-slate-500 mb-3">{aircraft.manufacturer} · ICAO: <span className="text-sky-400 font-mono">{aircraft.icao}</span></p>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-sky-950/50 rounded-xl p-2 text-center">
                  <Zap size={12} className="text-amber-400 mx-auto mb-1" />
                  <p className="text-xs font-bold text-white">{aircraft.maxSpeed}</p>
                  <p className="text-[10px] text-slate-500">kts</p>
                </div>
                <div className="bg-sky-950/50 rounded-xl p-2 text-center">
                  <TrendingUp size={12} className="text-sky-400 mx-auto mb-1" />
                  <p className="text-xs font-bold text-white">{(aircraft.cruiseAltitude / 1000).toFixed(0)}k</p>
                  <p className="text-[10px] text-slate-500">ft FL</p>
                </div>
                <div className="bg-sky-950/50 rounded-xl p-2 text-center">
                  <Wind size={12} className="text-emerald-400 mx-auto mb-1" />
                  <p className="text-xs font-bold text-white">{aircraft.range.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-500">nm</p>
                </div>
              </div>

              {selected?.id === aircraft.id && (
                <div className="mt-4 pt-4 border-t border-sky-900/30">
                  <p className="text-sm text-slate-300 leading-relaxed">{aircraft.description}</p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
                    <span>Engines: <span className="text-white">{aircraft.engines}</span></span>
                    <span>Type: <span className="text-white">{TYPE_LABELS[aircraft.type]}</span></span>
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-3">
            <Card>
              <p className="text-center text-slate-500 py-12 text-sm">
                No aircraft found matching your search.
              </p>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
