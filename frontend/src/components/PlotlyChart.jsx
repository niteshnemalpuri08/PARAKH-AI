import Plot from 'react-plotly.js'

/**
 * Dark-themed responsive Plotly chart wrapper.
 */
export default function PlotlyChart({ data = [], layout = {}, config = {}, className = '' }) {
  const mergedLayout = {
    paper_bgcolor: 'rgba(12, 14, 26, 0)',
    plot_bgcolor: 'rgba(13, 21, 25, 0.55)',
    font: { family: 'Inter, system-ui, sans-serif', color: '#cbd5e1', size: 12 },
    margin: { t: 44, r: 24, b: 48, l: 52 },
    xaxis: { gridcolor: 'rgba(255,255,255,0.06)', zerolinecolor: 'rgba(255,255,255,0.1)' },
    yaxis: { gridcolor: 'rgba(255,255,255,0.06)', zerolinecolor: 'rgba(255,255,255,0.1)' },
    autosize: true,
    ...layout,
  }

  return (
    <div className={`w-full rounded-2xl border border-white/10 bg-obsidian-900/75 p-4 ${className}`}>
      <Plot
        data={data}
        layout={mergedLayout}
        config={{ responsive: true, displaylogo: false, ...config }}
        style={{ width: '100%', height: '100%' }}
        useResizeHandler
      />
    </div>
  )
}
