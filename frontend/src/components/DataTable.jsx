/**
 * Reusable dark-themed tabular data preview component.
 */
export default function DataTable({ columns = [], rows = [], emptyMessage = 'No records to display.' }) {
  if (!columns.length || !rows.length) {
    return (
      <div className="rounded-xl border border-white/10 bg-obsidian-900/60 p-8 text-center text-sm text-slate-400">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10 bg-obsidian-900/80">
      <table className="min-w-full divide-y divide-white/10 text-left text-sm">
        <thead className="bg-obsidian-850/90 font-mono text-xs uppercase tracking-wider text-gold-400">
          <tr>
            {columns.map((col) => (
              <th key={col} className="whitespace-nowrap px-4 py-3 font-medium">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 text-slate-300">
          {rows.map((row, rowIdx) => (
            <tr key={rowIdx} className="transition-colors hover:bg-white/[0.03]">
              {columns.map((col) => (
                <td key={col} className="whitespace-nowrap px-4 py-2.5 font-mono text-xs">
                  {row[col] === null || row[col] === undefined || row[col] === '' ? (
                    <span className="rounded bg-sun-500/15 px-1.5 py-0.5 text-[10px] text-sun-500">
                      NULL
                    </span>
                  ) : (
                    String(row[col])
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
