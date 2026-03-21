import { useState } from 'react';
import { Cloud, Search, Wind, Eye, Thermometer, AlertTriangle, CheckCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import type { WeatherData } from '../types';

// Sample weather data for popular virtual flight airports
const SAMPLE_WEATHER: Record<string, WeatherData> = {
  EGLL: {
    station: 'EGLL - London Heathrow',
    metar: 'EGLL 210920Z 27015KT 9999 FEW035 SCT080 14/08 Q1012 NOSIG',
    temp: 14,
    dewpoint: 8,
    wind: { direction: 270, speed: 15 },
    visibility: 9999,
    ceiling: 3500,
    conditions: 'Few clouds at 3500ft, Scattered at 8000ft',
    flightCategory: 'VFR',
    updatedAt: '09:20 UTC',
  },
  LFPG: {
    station: 'LFPG - Paris Charles de Gaulle',
    metar: 'LFPG 210930Z 31010KT 6000 BKN012 OVC025 09/07 Q1015',
    temp: 9,
    dewpoint: 7,
    wind: { direction: 310, speed: 10 },
    visibility: 6000,
    ceiling: 1200,
    conditions: 'Broken at 1200ft, Overcast at 2500ft',
    flightCategory: 'IFR',
    updatedAt: '09:30 UTC',
  },
  KJFK: {
    station: 'KJFK - New York JFK',
    metar: 'KJFK 210854Z 04008KT 10SM CLR 07/M03 A2998',
    temp: 7,
    dewpoint: -3,
    wind: { direction: 40, speed: 8 },
    visibility: 10,
    conditions: 'Clear skies',
    flightCategory: 'VFR',
    updatedAt: '08:54 UTC',
  },
  OMDB: {
    station: 'OMDB - Dubai International',
    metar: 'OMDB 210900Z 34012KT CAVOK 28/14 Q1012 NOSIG',
    temp: 28,
    dewpoint: 14,
    wind: { direction: 340, speed: 12 },
    visibility: 9999,
    conditions: 'CAVOK',
    flightCategory: 'VFR',
    updatedAt: '09:00 UTC',
  },
  WSSS: {
    station: 'WSSS - Singapore Changi',
    metar: 'WSSS 210900Z 12008KT 9999 FEW015 SCT060 30/25 Q1009',
    temp: 30,
    dewpoint: 25,
    wind: { direction: 120, speed: 8 },
    visibility: 9999,
    ceiling: 1500,
    conditions: 'Few clouds at 1500ft, Scattered at 6000ft',
    flightCategory: 'VFR',
    updatedAt: '09:00 UTC',
  },
  LEMD: {
    station: 'LEMD - Madrid Barajas',
    metar: 'LEMD 210900Z 35005KT 10KM CAVOK 18/04 Q1018 NOSIG',
    temp: 18,
    dewpoint: 4,
    wind: { direction: 350, speed: 5 },
    visibility: 9999,
    conditions: 'CAVOK',
    flightCategory: 'VFR',
    updatedAt: '09:00 UTC',
  },
};

const CATEGORY_COLORS: Record<WeatherData['flightCategory'], string> = {
  VFR: 'bg-emerald-600/20 text-emerald-400 border-emerald-600/30',
  MVFR: 'bg-sky-600/20 text-sky-400 border-sky-600/30',
  IFR: 'bg-red-600/20 text-red-400 border-red-600/30',
  LIFR: 'bg-rose-800/20 text-rose-400 border-rose-800/30',
};

const CATEGORY_ICONS: Record<WeatherData['flightCategory'], React.ReactNode> = {
  VFR: <CheckCircle size={14} />,
  MVFR: <Cloud size={14} />,
  IFR: <AlertTriangle size={14} />,
  LIFR: <AlertTriangle size={14} />,
};

function windDirection(degrees: number): string {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(degrees / 22.5) % 16];
}

export default function Weather() {
  const [query, setQuery] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [notFound, setNotFound] = useState(false);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const icao = query.trim().toUpperCase();
    if (SAMPLE_WEATHER[icao]) {
      setWeather(SAMPLE_WEATHER[icao]);
      setNotFound(false);
    } else {
      setWeather(null);
      setNotFound(true);
    }
  }

  const popularStations = Object.keys(SAMPLE_WEATHER);

  return (
    <div>
      <PageHeader
        title="Weather Viewer"
        subtitle="METAR & flight category for virtual airports"
      />

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Cloud size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Enter ICAO code (e.g. EGLL)"
            value={query}
            onChange={e => setQuery(e.target.value.toUpperCase())}
            maxLength={4}
            className="w-full bg-sky-950/40 border border-sky-900/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
          />
        </div>
        <button
          type="submit"
          className="flex items-center gap-2 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-sm font-medium transition-colors"
        >
          <Search size={14} />
          Search
        </button>
      </form>

      {/* Result */}
      {weather && (
        <Card className="mb-8 border-sky-600/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white">{weather.station}</h3>
              <p className="text-xs text-slate-500 mt-0.5">Updated: {weather.updatedAt}</p>
            </div>
            <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-sm font-bold ${CATEGORY_COLORS[weather.flightCategory]}`}>
              {CATEGORY_ICONS[weather.flightCategory]}
              {weather.flightCategory}
            </span>
          </div>

          {/* METAR raw */}
          <div className="bg-sky-950/60 rounded-xl px-4 py-3 mb-5 font-mono text-xs text-sky-300 overflow-x-auto">
            {weather.metar}
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-sky-950/40 rounded-xl p-3">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
                <Thermometer size={13} />
                Temperature
              </div>
              <p className="text-xl font-bold text-white">{weather.temp}°C</p>
              <p className="text-xs text-slate-500">Dewpoint: {weather.dewpoint}°C</p>
            </div>
            <div className="bg-sky-950/40 rounded-xl p-3">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
                <Wind size={13} />
                Wind
              </div>
              <p className="text-xl font-bold text-white">{weather.wind.speed} kts</p>
              <p className="text-xs text-slate-500">{windDirection(weather.wind.direction)} ({weather.wind.direction}°)</p>
              {weather.wind.gust && <p className="text-xs text-amber-400">Gusts {weather.wind.gust} kts</p>}
            </div>
            <div className="bg-sky-950/40 rounded-xl p-3">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
                <Eye size={13} />
                Visibility
              </div>
              <p className="text-xl font-bold text-white">
                {weather.visibility >= 9999 ? '10+' : weather.visibility >= 1000 ? `${(weather.visibility / 1000).toFixed(1)}` : weather.visibility}
                <span className="text-sm font-normal text-slate-400 ml-1">
                  {weather.visibility < 1000 ? 'm' : 'km'}
                </span>
              </p>
            </div>
            <div className="bg-sky-950/40 rounded-xl p-3">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
                <Cloud size={13} />
                Ceiling
              </div>
              <p className="text-xl font-bold text-white">
                {weather.ceiling ? `${weather.ceiling.toLocaleString()} ft` : 'CAVOK'}
              </p>
              <p className="text-xs text-slate-500">{weather.conditions}</p>
            </div>
          </div>
        </Card>
      )}

      {notFound && (
        <Card className="mb-8 border-red-900/30">
          <p className="text-red-400 text-sm">
            No weather data found for <span className="font-mono font-bold">{query}</span>.
            Try one of the popular airports below.
          </p>
        </Card>
      )}

      {/* Popular airports */}
      <div>
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">Popular Airports</h3>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {popularStations.map(icao => {
            const w = SAMPLE_WEATHER[icao];
            return (
              <button
                key={icao}
                onClick={() => { setWeather(w); setNotFound(false); setQuery(icao); }}
                className="text-left"
              >
                <Card hover>
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-mono text-lg font-bold text-white">{icao}</span>
                    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-lg border text-xs font-bold ${CATEGORY_COLORS[w.flightCategory]}`}>
                      {w.flightCategory}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">{w.station.split(' - ')[1]}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Thermometer size={11} />{w.temp}°C</span>
                    <span className="flex items-center gap-1"><Wind size={11} />{w.wind.speed} kts {windDirection(w.wind.direction)}</span>
                  </div>
                </Card>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
