import { NavLink, Outlet } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  Brain,
  Database,
  FileText,
  History,
  LayoutDashboard,
  Lightbulb,
  Settings,
  Sparkles,
  Upload,
  Wand2,
} from 'lucide-react'

const navGroups = [
  {
    label: null,
    items: [{ to: '/', label: 'Overview', icon: LayoutDashboard, end: true }],
  },
  {
    label: 'WORKSPACE',
    items: [
      { to: '/upload', label: 'Upload Dataset', icon: Upload },
      { to: '/datasets', label: 'My Datasets', icon: Database },
    ],
  },
  {
    label: 'ANALYSIS',
    items: [
      { to: '/cleaning', label: 'Data Cleaning', icon: Wand2 },
      { to: '/eda', label: 'Exploratory Analysis', icon: Activity },
      { to: '/visualizations', label: 'Visualizations', icon: BarChart3 },
      { to: '/insights', label: 'AI Insights', icon: Lightbulb },
    ],
  },
  {
    label: 'INTELLIGENCE',
    items: [
      { to: '/automl', label: 'AutoML Studio', icon: Brain },
      { to: '/xai', label: 'Explainable AI', icon: Sparkles },
      { to: '/anomalies', label: 'Anomaly Detection', icon: AlertTriangle },
      { to: '/assistant', label: 'AI Assistant', icon: Bot },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { to: '/reports', label: 'Reports', icon: FileText },
      { to: '/history', label: 'History', icon: History },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
]

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-navy-950 text-slate-100">
      <aside className="w-64 shrink-0 border-r border-slate-800/80 bg-navy-900/90 px-4 py-6">
        <div className="mb-8 flex items-center gap-2.5 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue font-bold text-white shadow-lg shadow-purple-500/20">
            P
          </div>
          <div>
            <p className="text-base font-bold tracking-wide text-white">PARAKH AI</p>
            <p className="text-[11px] text-slate-400">Data Intelligence</p>
          </div>
        </div>

        <nav className="space-y-6">
          {navGroups.map((group, idx) => (
            <div key={group.label || `group-${idx}`}>
              {group.label && (
                <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-500">
                  {group.label}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-accent-purple/25 to-accent-blue/15 text-white ring-1 ring-purple-500/40'
                          : 'text-slate-400 hover:bg-navy-800 hover:text-slate-200'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
