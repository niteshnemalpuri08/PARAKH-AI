import { useRef, useState } from 'react'
import { FileSpreadsheet, UploadCloud } from 'lucide-react'

/**
 * Drag-and-drop CSV/Excel upload surface ready for Module 2 integration.
 */
export default function FileDropzone({
  onFileSelect,
  accept = '.csv,.xlsx,.xls',
  maxSizeMb = 50,
}) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [selectedName, setSelectedName] = useState('')
  const [error, setError] = useState('')

  const handleFile = (file) => {
    if (!file) return
    const ext = file.name.split('.').pop()?.toLowerCase()
    if (!['csv', 'xlsx', 'xls'].includes(ext)) {
      setError('Unsupported file format. Please upload a .csv, .xlsx, or .xls file.')
      return
    }
    if (file.size > maxSizeMb * 1024 * 1024) {
      setError(`File exceeds ${maxSizeMb} MB limit.`)
      return
    }
    setError('')
    setSelectedName(file.name)
    onFileSelect?.(file)
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleFile(e.dataTransfer.files?.[0])
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click()
      }}
      className={`bracket-frame cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition ${
        dragging
          ? 'border-gold-400 bg-gold-500/10'
          : 'border-white/15 bg-obsidian-900/70 hover:border-electric-500/60 hover:bg-obsidian-800/70'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-sun-500/30 bg-sun-500/10 text-sun-500">
        {selectedName ? <FileSpreadsheet className="h-7 w-7" /> : <UploadCloud className="h-7 w-7" />}
      </div>
      <p className="mt-4 font-display text-lg font-bold text-white">
        {selectedName || 'Drop your CSV or Excel dataset here'}
      </p>
      <p className="mt-1 text-sm text-slate-400">
        Supports <span className="font-mono text-gold-400">.csv, .xlsx, .xls</span> up to {maxSizeMb} MB
      </p>
      {error && <p className="mt-3 text-xs font-medium text-sun-500">{error}</p>}
    </div>
  )
}
