export default function ModulePlaceholder({ title, phase, description }) {
  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-slate-800 bg-navy-900/80 p-8">
      <span className="inline-block rounded-full bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-300">
        {phase}
      </span>
      <h1 className="mt-4 text-2xl font-bold text-white">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </div>
  )
}
