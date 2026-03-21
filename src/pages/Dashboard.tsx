import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plane, Clock, MapPin, Star, TrendingUp, Activity,
  ArrowRight, Calendar, Navigation
} from 'lucide-react';
import { storage } from '../lib/storage';
import type { FlightLog, Stats } from '../types';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import Card from '../components/Card';

function formatDuration(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export default function Dashboard() {
  const [stats] = useState<Stats>(() => {
    const logs = storage.getFlightLogs();
    return storage.computeStats(logs);
  });
  const [recentFlights] = useState<FlightLog[]>(() =>
    storage.getFlightLogs().slice(0, 5)
  );

  return (
    <div>
      <PageHeader
        title="Flight Dashboard"
        subtitle="Your virtual flight statistics at a glance"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Flights"
          value={stats.totalFlights}
          icon={<Plane size={20} className="text-sky-400" />}
          color="sky"
          change={stats.totalFlights > 0 ? `${stats.totalFlights} logged` : undefined}
        />
        <StatCard
          label="Flight Hours"
          value={stats.totalHours}
          unit="hrs"
          icon={<Clock size={20} className="text-amber-400" />}
          color="amber"
        />
        <StatCard
          label="Total Distance"
          value={stats.totalDistance.toLocaleString()}
          unit="nm"
          icon={<Navigation size={20} className="text-emerald-400" />}
          color="emerald"
        />
        <StatCard
          label="Avg Rating"
          value={stats.avgRating}
          unit="/ 5"
          icon={<Star size={20} className="text-violet-400" />}
          color="violet"
        />
      </div>

      {/* Middle section */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Recent flights */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <Activity size={16} className="text-sky-400" />
                Recent Flights
              </h3>
              <Link
                to="/logbook"
                className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 transition-colors"
              >
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div className="space-y-3">
              {recentFlights.map(flight => (
                <div
                  key={flight.id}
                  className="flex items-center justify-between py-3 border-b border-sky-900/30 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-sky-900/50 flex items-center justify-center flex-shrink-0">
                      <Plane size={15} className="text-sky-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {flight.origin} → {flight.destination}
                      </p>
                      <p className="text-xs text-slate-500">{flight.aircraft} · {flight.callsign}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-300">{formatDuration(flight.duration)}</p>
                    <div className="flex items-center gap-0.5 justify-end mt-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={10}
                          className={i < flight.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              {recentFlights.length === 0 && (
                <p className="text-slate-500 text-sm text-center py-8">
                  No flights logged yet. <Link to="/logbook" className="text-sky-400 hover:underline">Log your first flight</Link>
                </p>
              )}
            </div>
          </Card>
        </div>

        {/* Highlights */}
        <div className="space-y-4">
          <Card>
            <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-4">
              <TrendingUp size={16} className="text-sky-400" />
              Highlights
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Favourite Aircraft</p>
                <p className="text-sm font-medium text-white">{stats.favoriteAircraft}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Favourite Route</p>
                <p className="text-sm font-medium text-white">{stats.favoriteRoute}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Longest Flight</p>
                <p className="text-sm font-medium text-white">{formatDuration(stats.longestFlight)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Highest Altitude</p>
                <p className="text-sm font-medium text-white">{stats.highestAltitude.toLocaleString()} ft</p>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-4">
              <Calendar size={16} className="text-sky-400" />
              Quick Actions
            </h3>
            <div className="space-y-2">
              <Link
                to="/logbook"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-600/20 hover:bg-sky-600/30 border border-sky-600/20 text-sky-300 text-sm transition-all duration-200"
              >
                <Plane size={14} />
                Log New Flight
              </Link>
              <Link
                to="/routes"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-900/30 hover:bg-sky-900/50 border border-sky-900/30 text-slate-300 text-sm transition-all duration-200"
              >
                <MapPin size={14} />
                Plan a Route
              </Link>
              <Link
                to="/weather"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-900/30 hover:bg-sky-900/50 border border-sky-900/30 text-slate-300 text-sm transition-all duration-200"
              >
                <Activity size={14} />
                Check Weather
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
