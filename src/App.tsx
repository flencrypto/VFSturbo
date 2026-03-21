import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Logbook from './pages/Logbook';
import RoutePlanner from './pages/RoutePlanner';
import AircraftPage from './pages/Aircraft';
import Weather from './pages/Weather';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/logbook" element={<Logbook />} />
              <Route path="/routes" element={<RoutePlanner />} />
              <Route path="/aircraft" element={<AircraftPage />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
