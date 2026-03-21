import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Map,
  Plane,
  Cloud,
  Settings,
  Zap,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/logbook', icon: BookOpen, label: 'Logbook' },
  { to: '/routes', icon: Map, label: 'Routes' },
  { to: '/aircraft', icon: Plane, label: 'Aircraft' },
  { to: '/weather', icon: Cloud, label: 'Weather' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 flex flex-col h-screen sticky top-0 border-r border-sky-900/40 bg-gradient-to-b from-[#060d1f] to-[#0c1a3a]">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-sky-900/40">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-lg shadow-sky-500/20">
          <Zap size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-wide">VFSturbo</h1>
          <p className="text-[10px] text-sky-400 uppercase tracking-widest">Virtual Flight Sim</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-sky-600/20 text-sky-300 border border-sky-600/30'
                  : 'text-slate-400 hover:text-sky-300 hover:bg-sky-900/30'
              }`
            }
          >
            <Icon size={18} className="flex-shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-sky-900/40">
        <p className="text-xs text-slate-600">VFSturbo v1.0.0</p>
        <p className="text-xs text-slate-700">© 2026 flencrypto</p>
      </div>
    </aside>
  );
}
