import { useState } from 'react'
import { Columns, Database, FileSpreadsheet, HardDrive, Trash2 } from 'lucide-react'
import DataTable from '../components/DataTable'
import FileDropzone from '../components/FileDropzone'
import MetricCard from '../components/MetricCard'

function parseCsvPreview(text, maxRows = 12) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0)
  if (!lines.length) return { columns: [], rows: [], totalRows: 0 }

  const splitLine = (line) => {
    const out = []
    let cur = ''
    let inQuotes = false
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i]
      if (ch === '"') {
        inQuotes = !inQuotes
      } else if (ch === ',' && !inQuotes) {
        out.push(cur.trim())
        cur = ''
      } else {
        cur += ch
      }
    }
    out.push(cur.trim())
    return out
  }

  const columns = splitLine(lines[0])
  const rows = lines.slice(1, maxRows + 1).map((line) => {
    const values = splitLine(line)
    const obj = {}
    columns.forEach((col, idx) => {
      obj[col] = values[idx] ?? ''
    })
    return obj
  })

  return { columns, rows, totalRows: Math.max(0, lines.length - 1) }
}

export default function UploadDataset() {
  const [fileInfo, setFileInfo] = useState(null)
  const [preview, setPreview] = useState({ columns: [], rows: [], totalRows: 0 })
  const [notice, setNotice] = useState('')

  const handleFileSelect = (file) => {
    const sizeKb = (file.size / 1024).toFixed(1)
    setFileInfo({ name: file.name, sizeLabel: `${sizeKb} KB` })

    if (file.name.toLowerCase().endsWith('.csv')) {
      const reader = new FileReader()
      reader.onload = (ev) => {
        const parsed = parseCsvPreview(String(ev.target?.result || ''))
        setPreview(parsed)
        setNotice('CSV preview parsed locally. Backend persistence will connect in Phase 3.')
      }
      reader.readAsText(file.slice(0, 256 * 1024))
    } else {
      setPreview({ columns: [], rows: [], totalRows: 0 })
      setNotice('Excel file selected. Full .xlsx/.xls parsing connects via FastAPI + OpenPyXL in Phase 3.')
    }
  }

  const clearSelection = () => {
    setFileInfo(null)
    setPreview({ columns: [], rows: [], totalRows: 0 })
    setNotice('')
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sun-500">
            02 // DATA WORKSPACE
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-white">Upload Dataset</h1>
          <p className="mt-1 text-sm text-slate-400">
            Drop any CSV or Excel file from <code className="text-gold-400">sample_datasets/</code>{' '}
            to inspect its schema and initial records.
          </p>
        </div>

        {fileInfo && (
          <button
            type="button"
            onClick={clearSelection}
            className="inline-flex items-center gap-2 rounded-lg border border-sun-500/40 bg-sun-500/10 px-4 py-2 font-mono text-xs text-sun-500 transition hover:bg-sun-500/20"
          >
            <Trash2 className="h-4 w-4" />
            <span>Remove Dataset</span>
          </button>
        )}
      </div>

      <FileDropzone onFileSelect={handleFileSelect} />

      {notice && (
        <div className="rounded-xl border border-electric-500/30 bg-electric-500/10 px-4 py-3 font-mono text-xs text-electric-400">
          {notice}
        </div>
      )}

      {fileInfo && (
        <>
          <div className="grid gap-4 sm:grid-cols-4">
            <MetricCard
              label="File Name"
              value={fileInfo.name.length > 16 ? `${fileInfo.name.slice(0, 14)}…` : fileInfo.name}
              hint={fileInfo.name}
              icon={FileSpreadsheet}
              accent="gold"
            />
            <MetricCard
              label="Sampled Rows"
              value={preview.totalRows || '—'}
              hint="First 256 KB previewed"
              icon={Database}
              accent="blue"
            />
            <MetricCard
              label="Columns"
              value={preview.columns.length || '—'}
              hint="Detected header fields"
              icon={Columns}
              accent="sun"
            />
            <MetricCard
              label="File Size"
              value={fileInfo.sizeLabel}
              hint="Validated under 50 MB limit"
              icon={HardDrive}
              accent="gold"
            />
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-white">Dataset Preview</h2>
            <DataTable
              columns={preview.columns}
              rows={preview.rows}
              emptyMessage="Drop a CSV file above to inspect column headers and sample rows."
            />
          </div>
        </>
      )}
    </div>
  )
}
