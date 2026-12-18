import { Lightbulb, ShieldCheck, TrendingUp } from 'lucide-react'
import SpotlightCard from '../components/SpotlightCard'

const SAMPLE_INSIGHTS = [
  {
    code: 'PATTERN // CORRELATION',
    title: 'Grounded Statistical Driver',
    detail:
      'In Phase 4/5, SciPy Pearson/Spearman tests identify statistically significant drivers (p < 0.05) before passing verified metrics to the LLM.',
    color: '#ff3c00',
    icon: TrendingUp,
  },
  {
    code: 'GUARDRAIL // NO GUESSING',
    title: 'Deterministic Computation First',
    detail:
      'Every observation displayed here originates from Pandas aggregations and hypothesis tests—never invented by the language model.',
    color: '#2e9be6',
    icon: ShieldCheck,
  },
  {
    code: 'ACTION // RECOMMENDATIONS',
    title: 'Executive Takeaways',
    detail:
      'Summarizes top segments, outliers, and actionable feature levers ready to export directly into your ReportLab PDF report.',
    color: '#f0ba34',
    icon: Lightbulb,
  },
]

export default function AiInsights() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">
          06 // GROUNDED INTELLIGENCE
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white">AI Data Insights</h1>
        <p className="mt-1 text-sm text-slate-400">
          Phase 2 UI shell for automated pattern explanations grounded in SciPy & Pandas metrics.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {SAMPLE_INSIGHTS.map(({ code, title, detail, color, icon: Icon }) => (
          <SpotlightCard key={code} accentColor={color}>
            <div
              className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-obsidian-950"
              style={{ color }}
            >
              <Icon className="h-5 w-5" />
            </div>
            <p className="font-mono text-[11px] tracking-widest text-slate-400">{code}</p>
            <h2 className="mt-2 font-display text-xl font-bold text-white">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{detail}</p>
          </SpotlightCard>
        ))}
      </div>
    </div>
  )
}
