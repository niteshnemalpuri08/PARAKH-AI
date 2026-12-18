/**
 * Corner-bracket KPI telemetry card for workspace dashboards.
 */
export default function MetricCard({ label, value, hint, icon: Icon, accent = 'gold' }) {
  const accentStyles = {
    gold: 'text-gold-400 bg-gold-500/10 border-gold-500/30',
    sun: 'text-sun-500 bg-sun-500/10 border-sun-500/30',
    blue: 'text-electric-400 bg-electric-500/10 border-electric-500/30',
  }

  return (
    <div className="bracket-frame rounded-xl border border-white/10 bg-obsidian-900/80 p-5 backdrop-blur-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold text-white">{value}</p>
        </div>
        {Icon && (
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-lg border ${accentStyles[accent] || accentStyles.gold}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      {hint && <p className="mt-2 text-xs text-slate-400">{hint}</p>}
    </div>
  )
}
