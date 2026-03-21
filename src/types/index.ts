export interface FlightLog {
  id: string;
  date: string;
  aircraft: string;
  callsign: string;
  origin: string;
  destination: string;
  duration: number; // minutes
  distance: number; // nautical miles
  maxAltitude: number; // feet
  maxSpeed: number; // knots
  notes: string;
  rating: number; // 1-5
}

export interface Aircraft {
  id: string;
  name: string;
  icao: string;
  type: 'commercial' | 'general' | 'military' | 'cargo';
  manufacturer: string;
  maxSpeed: number; // knots
  cruiseAltitude: number; // feet
  range: number; // nm
  engines: number;
  description: string;
  imageUrl?: string;
}

export interface Waypoint {
  id: string;
  icao: string;
  name: string;
  lat: number;
  lon: number;
  type: 'airport' | 'vor' | 'ndb' | 'fix';
}

export interface Route {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distance: number;
  waypoints: string[];
  createdAt: string;
}

export interface WeatherData {
  station: string;
  metar: string;
  temp: number;
  dewpoint: number;
  wind: {
    direction: number;
    speed: number;
    gust?: number;
  };
  visibility: number;
  ceiling?: number;
  conditions: string;
  flightCategory: 'VFR' | 'MVFR' | 'IFR' | 'LIFR';
  updatedAt: string;
}

export interface Stats {
  totalFlights: number;
  totalHours: number;
  totalDistance: number;
  avgRating: number;
  favoriteAircraft: string;
  favoriteRoute: string;
  longestFlight: number; // minutes
  highestAltitude: number;
}
