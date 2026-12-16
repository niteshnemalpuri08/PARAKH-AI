import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Brain, Database, FileSpreadsheet, Sparkles } from 'lucide-react'
import { fetchHealth } from '../services/api'

const workflowSteps = [
  {
    title: '1. Upload & Inspect',
    desc: 'Ingest CSV or Excel files with schema profiling and preview.',
    to: '/upload',
    icon: FileSpreadsheet,
  },
  {
    title: '2. Clean & Explore',
    desc: 'Review missing values, duplicates, SciPy stats, and Plotly charts.',
    to: '/cleaning',
    icon: Database,
  },
  {
    title: '3. AutoML & SHAP',
    desc: 'Train leak-free Scikit-learn/XGBoost pipelines and inspect SHAP drivers.',
    to: '/automl',
    icon: Brain,
  },
  {
    title: '4. Ask AI & Export',
    desc: 'Query your dataset in natural language and download PDF reports.',
    to: '/assistant',
    icon: Sparkles,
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
          <h1 className="text-2xl font-bold text-white">Welcome to PARAKH AI</h1>
          <p className="mt-1 text-sm text-slate-400">
            Automated Data Intelligence, Leak-Free AutoML, and Explainable Analytics.
          </p>
        </div>
        <span className="rounded-full border border-slate-700 bg-navy-800 px-3.5 py-1.5 text-xs font-medium text-slate-300">
          {apiStatus}
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {workflowSteps.map(({ title, desc, to, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="group rounded-2xl border border-slate-800 bg-navy-900/80 p-6 transition hover:border-purple-500/50 hover:bg-navy-800/80"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold text-white">{title}</h2>
            <p className="mt-1.5 text-sm text-slate-400">{desc}</p>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue-400 group-hover:text-blue-300">
              <span>Open module</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
