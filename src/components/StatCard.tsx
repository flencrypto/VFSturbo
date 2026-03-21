interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: React.ReactNode;
  color?: string;
  change?: string;
}

export default function StatCard({ label, value, unit, icon, color = 'sky', change }: StatCardProps) {
  const colorMap: Record<string, string> = {
    sky: 'from-sky-500/20 to-sky-600/5 border-sky-500/20 text-sky-400',
    amber: 'from-amber-500/20 to-amber-600/5 border-amber-500/20 text-amber-400',
    emerald: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/20 text-emerald-400',
    violet: 'from-violet-500/20 to-violet-600/5 border-violet-500/20 text-violet-400',
    rose: 'from-rose-500/20 to-rose-600/5 border-rose-500/20 text-rose-400',
  };
  const colorClass = colorMap[color] || colorMap.sky;

  return (
    <div className={`bg-gradient-to-br ${colorClass} border rounded-2xl p-5`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-2">{label}</p>
          <p className="text-2xl font-bold text-white">
            {value}
            {unit && <span className="text-sm font-normal text-slate-400 ml-1">{unit}</span>}
          </p>
          {change && <p className="text-xs text-emerald-400 mt-1">{change}</p>}
        </div>
        <div className={`w-10 h-10 rounded-xl bg-current/10 flex items-center justify-center opacity-80`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
