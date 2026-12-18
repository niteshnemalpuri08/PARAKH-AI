import { useEffect, useState } from 'react'
import {
  Activity,
  ArrowRight,
  Bot,
  Brain,
  FileText,
  Sparkles,
  UploadCloud,
  Wand2,
  Zap,
} from 'lucide-react'
import SunTerrainCanvas from '../components/SunTerrainCanvas'
import NetworkMeshCanvas from '../components/NetworkMeshCanvas'
import SeaShipCanvas from '../components/SeaShipCanvas'
import SpotlightCard from '../components/SpotlightCard'
import { NinjaLink } from '../components/NinjaWipe'

const TYPEWRITER_PHRASES = [
  'Automated Data Cleaning',
  'SciPy Statistical EDA',
  'Leak-Free AutoML Pipelines',
  'SHAP Explainable AI',
  'Grounded Dataset Q&A',
]

const ENGINES = [
  {
    code: '01 // INTELLIGENCE',
    title: 'Data Cleaning & EDA',
    desc: 'Detect missing values, duplicates, type mismatches, and outliers with a Before/After review before applying changes.',
    tags: 'Pandas · NumPy · SciPy',
    color: '#ff3c00',
    icon: Wand2,
  },
  {
    code: '02 // VISUALS',
    title: 'Interactive Plotly Studio',
    desc: 'Auto-recommended histograms, scatter plots, box plots, and correlation heatmaps tailored to your schema.',
    tags: 'Plotly · Dynamic Columns',
    color: '#2e9be6',
    icon: Activity,
  },
  {
    code: '03 // AUTOML + XAI',
    title: 'Predictive ML & SHAP',
    desc: 'Cross-validated Classification and Regression pipelines with XGBoost, LightGBM, and per-row SHAP explanations.',
    tags: 'Scikit-learn · XGBoost · SHAP',
    color: '#f0ba34',
    icon: Brain,
  },
  {
    code: '04 // ASSISTANT',
    title: 'AI Analyst & PDF Reports',
    desc: 'Ask natural-language questions backed by real Pandas computations and export stakeholder-ready PDF summaries.',
    tags: 'LLM API · ReportLab',
    color: '#5ab4f2',
    icon: Bot,
  },
]

const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Upload CSV / Excel',
    detail: 'Validate size, infer column schema, and preview records instantaneously.',
    icon: UploadCloud,
  },
  {
    step: '02',
    title: 'Clean & Explore',
    detail: 'Confirm cleaning diffs, inspect SciPy correlations, and explore Plotly charts.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Train & Explain',
    detail: 'Benchmark leak-free pipelines and inspect SHAP drivers & What-If scenarios.',
    icon: Brain,
  },
  {
    step: '04',
    title: 'Ask & Export PDF',
    detail: 'Chat with verified dataset context and download an executive ReportLab PDF.',
    icon: FileText,
  },
]

const SPEC_FACTS = [
  { label: 'Input Formats', value: '.csv, .xlsx, .xls (domain-agnostic tabular data)' },
  { label: 'ML Architecture', value: 'Leak-free sklearn Pipeline + ColumnTransformer + K-Fold CV' },
  { label: 'Explainability', value: 'Global feature importance, local SHAP drivers, What-If simulation' },
  { label: 'Persistence', value: 'PostgreSQL JSONB experiment logs + Alembic migrations' },
  { label: 'Reporting', value: 'Automated ReportLab PDF with embedded Kaleido charts' },
]

export default function Landing() {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [blastKey, setBlastKey] = useState(0)

  useEffect(() => {
    const current = TYPEWRITER_PHRASES[phraseIdx]
    const delay = !deleting && charIdx === current.length ? 1500 : deleting ? 32 : 65
    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1)
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true)
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1)
      } else {
        setDeleting(false)
        setPhraseIdx((i) => (i + 1) % TYPEWRITER_PHRASES.length)
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [charIdx, deleting, phraseIdx])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-obsidian-950 text-slate-100">
      {/* Top scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[3px] w-full origin-left bg-gradient-to-r from-sun-500 via-gold-500 to-electric-500"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Sticky glass navbar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-obsidian-950/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <NinjaLink to="/" wipeLabel="PARAKH AI" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sun-500/50 bg-gradient-to-br from-sun-500 to-gold-500 font-display text-base font-extrabold text-obsidian-950 shadow-lg shadow-sun-500/25">
              P
            </div>
            <div>
              <span className="font-display text-base font-extrabold tracking-wider text-white">
                PARAKH AI
              </span>
              <span className="ml-2 hidden rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-gold-400 sm:inline-block">
                DATA INTELLIGENCE
              </span>
            </div>
          </NinjaLink>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#engines" className="transition hover:text-gold-400">
              Engines
            </a>
            <a href="#pipeline" className="transition hover:text-gold-400">
              Voyage
            </a>
            <a href="#specs" className="transition hover:text-gold-400">
              Architecture
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <NinjaLink
              to="/login"
              wipeLabel="LOGIN"
              className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-200 transition hover:border-electric-500 hover:text-white"
            >
              Login
            </NinjaLink>
            <NinjaLink
              to="/register"
              wipeLabel="JOIN"
              className="hidden rounded-lg border border-gold-500/40 bg-gold-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-400 transition hover:bg-gold-500/20 sm:inline-block"
            >
              Register
            </NinjaLink>
            <NinjaLink
              to="/app"
              wipeLabel="WORKSPACE"
              className="btn-bevel btn-metallic-sweep bg-gradient-to-b from-gold-400 to-gold-500 px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-obsidian-950 shadow-lg shadow-gold-500/20"
            >
              Workspace
            </NinjaLink>
          </div>
        </div>
      </header>

      {/* Hero with WebGL Sun-Orange Wireframe Terrain + Interactive Particle Network */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24 pb-20">
        <div className="absolute inset-0 z-0">
          <SunTerrainCanvas />
        </div>
        <div className="absolute inset-0 z-10 opacity-85">
          <NetworkMeshCanvas />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-obsidian-950/60 via-obsidian-950/25 to-obsidian-950"
        />

        <div className="relative z-20 mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sun-500/40 bg-obsidian-950/75 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-gold-400 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-sun-500 shadow-[0_0_10px_#ff3c00]" />
            Automated Data Intelligence & Predictive Platform
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="block">Raw Spreadsheets to</span>
            <span className="mt-1 block bg-gradient-to-r from-sun-500 via-gold-400 to-electric-400 bg-clip-text text-transparent">
              Explainable Intelligence.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
            Upload any CSV or Excel dataset. PARAKH AI runs{' '}
            <span className="font-mono font-medium text-gold-400">
              {TYPEWRITER_PHRASES[phraseIdx].slice(0, charIdx)}
              <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-sun-500 align-middle" />
            </span>{' '}
            with zero code required.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <NinjaLink
              to="/app"
              wipeLabel="WORKSPACE"
              className="btn-bevel btn-metallic-sweep inline-flex items-center gap-2.5 bg-gradient-to-b from-gold-400 to-gold-500 px-8 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-obsidian-950 shadow-[0_12px_35px_rgba(255,60,0,0.28)] transition hover:brightness-110"
            >
              <span>Launch Workspace</span>
              <ArrowRight className="h-4 w-4" />
            </NinjaLink>
            <NinjaLink
              to="/login"
              wipeLabel="LOGIN"
              className="btn-bevel inline-flex items-center gap-2 border border-electric-500/60 bg-obsidian-950/75 px-7 py-3.5 font-mono text-sm font-semibold uppercase tracking-wider text-slate-100 backdrop-blur-md transition hover:border-gold-400 hover:text-gold-400"
            >
              Sign In
            </NinjaLink>
          </div>
        </div>
      </section>

      {/* Marquee strip */}
      <div className="overflow-hidden border-y border-white/10 bg-obsidian-900/90 py-4">
        <div className="animate-marquee font-display text-lg font-extrabold tracking-widest text-slate-500">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              <span>AUTOMATED CLEANING</span>
              <span className="text-sun-500">◆</span>
              <span className="text-gold-400">SCIPY EDA</span>
              <span className="text-electric-500">◆</span>
              <span>INTERACTIVE PLOTLY</span>
              <span className="text-sun-500">◆</span>
              <span className="text-electric-400">LEAK-FREE AUTOML</span>
              <span className="text-gold-400">◆</span>
              <span>SHAP EXPLAINABILITY</span>
              <span className="text-sun-500">◆</span>
              <span className="text-gold-400">GROUNDED AI ASSISTANT</span>
              <span className="text-electric-500">◆</span>
              <span>REPORTLAB PDF</span>
              <span className="text-sun-500">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tactical grid wrapper for lower sections */}
      <div className="tactical-grid">
        {/* Core Engines Section */}
        <section id="engines" className="mx-auto max-w-7xl px-6 py-24">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-sun-500">
            01 — Core Architecture
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Three engines. Twelve modules.
          </h2>
          <p className="mt-4 max-w-2xl text-slate-400">
            Every insight, chart, and model explanation is backed by deterministic statistics and
            cross-validated Scikit-learn pipelines—never guessed.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINES.map(({ code, title, desc, tags, color, icon: Icon }) => (
              <SpotlightCard key={code} accentColor={color}>
                <div
                  className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-obsidian-950/90"
                  style={{ color }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <p className="font-mono text-[11px] tracking-widest text-slate-400">{code}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
                <p className="mt-5 font-mono text-xs" style={{ color }}>
                  {tags}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Sea & Ship Voyage Pipeline + Triggerable Energy Blast */}
        <section id="pipeline" className="relative overflow-hidden border-y border-white/10 py-20">
          <div className="absolute inset-0 z-0 opacity-90">
            <SeaShipCanvas blastKey={blastKey} />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-obsidian-950/90 via-obsidian-950/55 to-obsidian-950/75"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">
                  02 — Data Voyage & Blast Pipeline
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                  Four steps from raw CSV to PDF report.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setBlastKey((k) => k + 1)}
                className="btn-bevel btn-metallic-sweep inline-flex items-center gap-2 border border-sun-500/60 bg-obsidian-900/90 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-gold-400 transition hover:border-gold-400"
              >
                <Zap className="h-4 w-4 text-sun-500" />
                <span>Ignite Blast</span>
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
              {PIPELINE_STEPS.map(({ step, title, detail, icon: Icon }) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => setBlastKey((k) => k + 1)}
                  className="bracket-frame rounded-2xl border border-white/15 bg-obsidian-900/75 p-6 text-left backdrop-blur-md transition hover:-translate-y-1 hover:border-gold-400/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-sun-500">STEP {step}</span>
                    <Icon className="h-5 w-5 text-electric-400" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{detail}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Specifications (dt/dd style from Reference 3) */}
        <section id="specs" className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-electric-400">
                03 — Engineering Rigor
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Built like a production Data Science platform.
              </h2>
              <p className="mt-4 text-slate-400">
                Designed for B.Tech CSE evaluation and Data Scientist portfolio strength—featuring
                PostgreSQL JSONB experiment logging, Alembic migrations, and leak-free ML pipelines.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <NinjaLink
                  to="/register"
                  wipeLabel="REGISTER"
                  className="btn-bevel btn-metallic-sweep bg-gradient-to-b from-gold-400 to-gold-500 px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-obsidian-950"
                >
                  Create Account
                </NinjaLink>
                <NinjaLink
                  to="/app"
                  wipeLabel="WORKSPACE"
                  className="btn-bevel border border-white/15 bg-obsidian-900 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-200 transition hover:border-gold-400"
                >
                  Preview Dashboard
                </NinjaLink>
              </div>
            </div>

            <dl className="divide-y divide-white/10 border-y border-white/10 bg-obsidian-900/60 px-6 backdrop-blur-md">
              {SPEC_FACTS.map((item) => (
                <div key={item.label} className="grid gap-2 py-4 sm:grid-cols-[160px_1fr]">
                  <dt className="font-mono text-xs uppercase tracking-wider text-sun-500">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-slate-200">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-obsidian-900/90 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <p className="font-mono">PARAKH AI · Automated Data Intelligence & Predictive Analytics</p>
          <div className="flex items-center gap-6">
            <NinjaLink to="/login" wipeLabel="LOGIN" className="hover:text-gold-400">
              Login
            </NinjaLink>
            <NinjaLink to="/register" wipeLabel="REGISTER" className="hover:text-gold-400">
              Register
            </NinjaLink>
            <NinjaLink to="/app" wipeLabel="WORKSPACE" className="hover:text-gold-400">
              Workspace
            </NinjaLink>
          </div>
        </div>
      </footer>
    </div>
  )
}
