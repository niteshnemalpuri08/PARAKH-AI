import { useState } from 'react'
import { BarChart3 } from 'lucide-react'
import PlotlyChart from '../components/PlotlyChart'

const CHART_OPTIONS = [
  { id: 'bar', label: 'Bar Chart' },
  { id: 'scatter', label: 'Scatter Plot' },
  { id: 'histogram', label: 'Histogram' },
  { id: 'box', label: 'Box Plot' },
]

export default function VisualizationStudio() {
  const [chartType, setChartType] = useState('bar')

  const getChartData = () => {
    if (chartType === 'scatter') {
      return [
        {
          x: [42, 55, 68, 76, 85, 92, 95],
          y: [35, 48, 66, 74, 78, 88, 94],
          mode: 'markers',
          type: 'scatter',
          marker: { color: '#ff3c00', size: 10 },
          name: 'Sample Points',
        },
      ]
    }
    if (chartType === 'histogram') {
      return [
        {
          x: [35, 48, 52, 61, 68, 72, 74, 78, 81, 85, 88, 92, 94],
          type: 'histogram',
          marker: { color: '#2e9be6' },
          name: 'Distribution',
        },
      ]
    }
    if (chartType === 'box') {
      return [
        {
          y: [35, 48, 58, 68, 74, 78, 85, 88, 94],
          type: 'box',
          marker: { color: '#f0ba34' },
          name: 'Spread',
        },
      ]
    }
    return [
      {
        x: ['Cluster A', 'Cluster B', 'Cluster C', 'Cluster D'],
        y: [64, 78, 85, 92],
        type: 'bar',
        marker: { color: ['#ff3c00', '#2e9be6', '#f0ba34', '#5ab4f2'] },
        name: 'Metric',
      },
    ]
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-400">
            05 // VISUALIZATION STUDIO
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
            Interactive Plotly Studio
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            UI preview using dark-themed Plotly.js. Live dataset column bindings connect in Phase 4.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CHART_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setChartType(opt.id)}
              className={`rounded-lg border px-3.5 py-2 font-mono text-xs transition ${
                chartType === opt.id
                  ? 'border-gold-400 bg-gold-500/15 text-gold-400'
                  : 'border-white/10 bg-obsidian-900 text-slate-400 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bracket-frame rounded-2xl border border-white/10 bg-obsidian-900/60 p-4">
        <div className="mb-2 flex items-center gap-2 px-2 font-mono text-xs text-slate-400">
          <BarChart3 className="h-4 w-4 text-gold-400" />
          <span>Interactive Chart Preview ({chartType.toUpperCase()})</span>
        </div>
        <PlotlyChart
          data={getChartData()}
          layout={{ title: { text: `Sample ${chartType.toUpperCase()} View`, font: { color: '#f3f4fa' } } }}
          className="h-[420px] border-0 bg-transparent p-0"
        />
      </div>
    </div>
  )
}
