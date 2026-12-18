export default function ModulePlaceholder({ title, phase, description }) {
  return (
    <div className="bracket-frame mx-auto max-w-4xl rounded-2xl border border-white/10 bg-obsidian-900/80 p-8 backdrop-blur-md">
      <span className="inline-block rounded-full border border-sun-500/40 bg-sun-500/10 px-3 py-1 font-mono text-xs font-semibold text-gold-400">
        {phase}
      </span>
      <h1 className="mt-4 font-display text-2xl font-extrabold text-white">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </div>
  )
}
