import type { FlightLog, Route, Stats } from '../types';

const LOGS_KEY = 'vfsturbo_flight_logs';
const ROUTES_KEY = 'vfsturbo_routes';

export const storage = {
  getFlightLogs(): FlightLog[] {
    try {
      const data = localStorage.getItem(LOGS_KEY);
      return data ? JSON.parse(data) : getSampleLogs();
    } catch {
      return getSampleLogs();
    }
  },

  saveFlightLogs(logs: FlightLog[]): void {
    localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
  },

  addFlightLog(log: FlightLog): void {
    const logs = this.getFlightLogs();
    logs.unshift(log);
    this.saveFlightLogs(logs);
  },

  deleteFlightLog(id: string): void {
    const logs = this.getFlightLogs().filter(l => l.id !== id);
    this.saveFlightLogs(logs);
  },

  getRoutes(): Route[] {
    try {
      const data = localStorage.getItem(ROUTES_KEY);
      return data ? JSON.parse(data) : getSampleRoutes();
    } catch {
      return getSampleRoutes();
    }
  },

  saveRoutes(routes: Route[]): void {
    localStorage.setItem(ROUTES_KEY, JSON.stringify(routes));
  },

  addRoute(route: Route): void {
    const routes = this.getRoutes();
    routes.unshift(route);
    this.saveRoutes(routes);
  },

  deleteRoute(id: string): void {
    const routes = this.getRoutes().filter(r => r.id !== id);
    this.saveRoutes(routes);
  },

  computeStats(logs: FlightLog[]): Stats {
    if (logs.length === 0) {
      return {
        totalFlights: 0,
        totalHours: 0,
        totalDistance: 0,
        avgRating: 0,
        favoriteAircraft: '—',
        favoriteRoute: '—',
        longestFlight: 0,
        highestAltitude: 0,
      };
    }
    const totalFlights = logs.length;
    const totalHours = Math.round((logs.reduce((s, l) => s + l.duration, 0) / 60) * 10) / 10;
    const totalDistance = logs.reduce((s, l) => s + l.distance, 0);
    const avgRating = Math.round((logs.reduce((s, l) => s + l.rating, 0) / logs.length) * 10) / 10;

    const aircraftCount: Record<string, number> = {};
    logs.forEach(l => { aircraftCount[l.aircraft] = (aircraftCount[l.aircraft] || 0) + 1; });
    const favoriteAircraft = Object.entries(aircraftCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';

    const routeCount: Record<string, number> = {};
    logs.forEach(l => {
      const key = `${l.origin} → ${l.destination}`;
      routeCount[key] = (routeCount[key] || 0) + 1;
    });
    const favoriteRoute = Object.entries(routeCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';

    const longestFlight = Math.max(...logs.map(l => l.duration));
    const highestAltitude = Math.max(...logs.map(l => l.maxAltitude));

    return { totalFlights, totalHours, totalDistance, avgRating, favoriteAircraft, favoriteRoute, longestFlight, highestAltitude };
  },
};

function getSampleLogs(): FlightLog[] {
  return [
    {
      id: 'log-1',
      date: '2026-03-18',
      aircraft: 'Boeing 737-800',
      callsign: 'VFS001',
      origin: 'EGLL',
      destination: 'LFPG',
      duration: 90,
      distance: 212,
      maxAltitude: 35000,
      maxSpeed: 452,
      notes: 'Smooth flight over the channel, excellent visibility.',
      rating: 5,
    },
    {
      id: 'log-2',
      date: '2026-03-15',
      aircraft: 'Airbus A320',
      callsign: 'VFS002',
      origin: 'EGCC',
      destination: 'LEMD',
      duration: 165,
      distance: 943,
      maxAltitude: 38000,
      maxSpeed: 461,
      notes: 'Slight turbulence over the Pyrenees.',
      rating: 4,
    },
    {
      id: 'log-3',
      date: '2026-03-10',
      aircraft: 'Boeing 777-300ER',
      callsign: 'VFS003',
      origin: 'EGLL',
      destination: 'OMDB',
      duration: 415,
      distance: 3405,
      maxAltitude: 41000,
      maxSpeed: 489,
      notes: 'Long haul to Dubai, beautiful sunset approach.',
      rating: 5,
    },
    {
      id: 'log-4',
      date: '2026-03-05',
      aircraft: 'Cessna 172',
      callsign: 'G-VFST',
      origin: 'EGBJ',
      destination: 'EGTE',
      duration: 55,
      distance: 97,
      maxAltitude: 5500,
      maxSpeed: 122,
      notes: 'VFR cross-country, practiced pattern work at destination.',
      rating: 4,
    },
    {
      id: 'log-5',
      date: '2026-02-28',
      aircraft: 'Airbus A380',
      callsign: 'VFS005',
      origin: 'EGLL',
      destination: 'WSSS',
      duration: 765,
      distance: 6756,
      maxAltitude: 43000,
      maxSpeed: 495,
      notes: 'Ultra long-haul to Singapore, incredible flight.',
      rating: 5,
    },
  ];
}

function getSampleRoutes(): Route[] {
  return [
    {
      id: 'route-1',
      name: 'London to Paris',
      origin: 'EGLL',
      destination: 'LFPG',
      distance: 212,
      waypoints: ['EGLL', 'DVR', 'LFPG'],
      createdAt: '2026-03-01',
    },
    {
      id: 'route-2',
      name: 'Manchester to Madrid',
      origin: 'EGCC',
      destination: 'LEMD',
      distance: 943,
      waypoints: ['EGCC', 'STN', 'LEMD'],
      createdAt: '2026-03-05',
    },
  ];
}
