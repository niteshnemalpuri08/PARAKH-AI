import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Brain, Database, FileSpreadsheet, Sparkles } from 'lucide-react'
import MetricCard from '../components/MetricCard'
import SpotlightCard from '../components/SpotlightCard'
import { fetchHealth } from '../services/api'

const workflowSteps = [
  {
    code: 'STEP 01',
    title: 'Upload & Inspect',
    desc: 'Ingest CSV or Excel files with schema profiling and instant data preview.',
    to: '/app/upload',
    icon: FileSpreadsheet,
    color: '#ff3c00',
  },
  {
    code: 'STEP 02',
    title: 'Clean & Explore',
    desc: 'Review missing values, duplicates, SciPy stats, and interactive Plotly charts.',
    to: '/app/cleaning',
    icon: Database,
    color: '#2e9be6',
  },
  {
    code: 'STEP 03',
    title: 'AutoML & SHAP',
    desc: 'Train leak-free Scikit-learn/XGBoost pipelines and inspect SHAP feature drivers.',
    to: '/app/automl',
    icon: Brain,
    color: '#f0ba34',
  },
  {
    code: 'STEP 04',
    title: 'Ask AI & Export',
    desc: 'Query your dataset in natural language and download ReportLab PDF reports.',
    to: '/app/assistant',
    icon: Sparkles,
    color: '#5ab4f2',
  },
]

export default function Overview() {
  const [apiStatus, setApiStatus] = useState('Checking backend...')

  useEffect(() => {
    fetchHealth()
      .then((data) => setApiStatus(`${data.app} API: ${data.status}`))
      .catch(() => setApiStatus('Backend offline (start FastAPI on :8000)'))
  }, [])

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sun-500">
            00 // COMMAND CENTER
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
            Analytics Workspace
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Automated Data Intelligence, Leak-Free AutoML, and Explainable Analytics.
          </p>
        </div>
        <span className="rounded-full border border-white/15 bg-obsidian-900/90 px-4 py-1.5 font-mono text-xs text-gold-400">
          {apiStatus}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Active Datasets"
          value="0"
          hint="Upload a CSV or Excel file to begin"
          icon={Database}
          accent="blue"
        />
        <MetricCard
          label="AutoML Models"
          value="6"
          hint="LogReg/LinReg, DT, RF, KNN, XGBoost, LightGBM"
          icon={Brain}
          accent="gold"
        />
        <MetricCard
          label="Backend Engine"
          value="Ready"
          hint="PostgreSQL JSONB + FastAPI + SciPy"
          icon={Sparkles}
          accent="sun"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {workflowSteps.map(({ code, title, desc, to, icon: Icon, color }) => (
          <Link key={to} to={to} className="block">
            <SpotlightCard accentColor={color} className="h-full">
              <div className="flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-obsidian-950"
                  style={{ color }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[11px] tracking-widest text-slate-400">{code}</span>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white">{title}</h2>
              <p className="mt-1.5 text-sm text-slate-400">{desc}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-gold-400">
                <span>Open module</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </SpotlightCard>
          </Link>
        ))}
      </div>
    </div>
  )
}
