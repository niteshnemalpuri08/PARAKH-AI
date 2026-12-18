import { NavLink, Outlet } from 'react-router-dom'
import { NinjaLink } from '../components/NinjaWipe'
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  Brain,
  Database,
  FileText,
  History,
  Home,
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
    items: [{ to: '/app', label: 'Overview', icon: LayoutDashboard, end: true }],
  },
  {
    label: 'WORKSPACE',
    items: [
      { to: '/app/upload', label: 'Upload Dataset', icon: Upload },
      { to: '/app/datasets', label: 'My Datasets', icon: Database },
    ],
  },
  {
    label: 'ANALYSIS',
    items: [
      { to: '/app/cleaning', label: 'Data Cleaning', icon: Wand2 },
      { to: '/app/eda', label: 'Exploratory Analysis', icon: Activity },
      { to: '/app/visualizations', label: 'Visualizations', icon: BarChart3 },
      { to: '/app/insights', label: 'AI Insights', icon: Lightbulb },
    ],
  },
  {
    label: 'INTELLIGENCE',
    items: [
      { to: '/app/automl', label: 'AutoML Studio', icon: Brain },
      { to: '/app/xai', label: 'Explainable AI', icon: Sparkles },
      { to: '/app/anomalies', label: 'Anomaly Detection', icon: AlertTriangle },
      { to: '/app/assistant', label: 'AI Assistant', icon: Bot },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { to: '/app/reports', label: 'Reports', icon: FileText },
      { to: '/app/history', label: 'History', icon: History },
      { to: '/app/settings', label: 'Settings', icon: Settings },
    ],
  },
]

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-obsidian-950 text-slate-100">
      <aside className="flex w-64 shrink-0 flex-col border-r border-white/10 bg-obsidian-900/95 px-4 py-6">
        <NinjaLink to="/" wipeLabel="HOME" className="mb-8 flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sun-500/50 bg-gradient-to-br from-sun-500 to-gold-500 font-display text-base font-extrabold text-obsidian-950 shadow-lg shadow-sun-500/20">
            P
          </div>
          <div>
            <p className="font-display text-base font-extrabold tracking-wider text-white">
              PARAKH AI
            </p>
            <p className="font-mono text-[10px] tracking-widest text-gold-400">ANALYST STUDIO</p>
          </div>
        </NinjaLink>

        <nav className="flex-1 space-y-5">
          {navGroups.map((group, idx) => (
            <div key={group.label || `group-${idx}`}>
              {group.label && (
                <p className="mb-2 px-3 font-mono text-[10px] font-semibold tracking-[0.2em] text-slate-500">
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
                          ? 'border border-gold-500/40 bg-gradient-to-r from-sun-500/15 via-gold-500/10 to-transparent text-white'
                          : 'text-slate-400 hover:bg-obsidian-800 hover:text-slate-100'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0 text-electric-400" />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-6 space-y-1 border-t border-white/10 pt-4">
          <NinjaLink
            to="/login"
            wipeLabel="LOGIN"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-xs text-slate-400 transition hover:bg-obsidian-800 hover:text-electric-400"
          >
            <span>Switch Account / Login</span>
          </NinjaLink>
          <NinjaLink
            to="/"
            wipeLabel="HOME"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-xs text-slate-400 transition hover:bg-obsidian-800 hover:text-gold-400"
          >
            <Home className="h-4 w-4" />
            <span>Landing Page</span>
          </NinjaLink>
        </div>
      </aside>

      <main className="tactical-grid flex-1 overflow-y-auto px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
