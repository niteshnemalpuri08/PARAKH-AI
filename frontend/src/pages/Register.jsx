import { useState } from 'react'
import { ArrowRight, Lock, Mail, User } from 'lucide-react'
import NetworkMeshCanvas from '../components/NetworkMeshCanvas'
import SeaShipCanvas from '../components/SeaShipCanvas'
import { NinjaLink, useNinjaNavigate } from '../components/NinjaWipe'

export default function Register() {
  const navigateWithWipe = useNinjaNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [blastKey, setBlastKey] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email || password.length < 6) {
      setNotice('Enter your name, valid email, and a password (min 6 characters).')
      return
    }
    setNotice('')
    setBlastKey((k) => k + 1)
    // Phase 3 will connect this form to POST /api/v1/auth/register
    setTimeout(() => {
      navigateWithWipe('/app', 'BOARDED')
    }, 320)
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-obsidian-950 px-6">
      <div className="absolute inset-0 z-0 opacity-85">
        <SeaShipCanvas blastKey={blastKey} />
      </div>
      <div className="absolute inset-0 z-0 opacity-60">
        <NetworkMeshCanvas />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-obsidian-950/75 via-obsidian-950/40 to-obsidian-950/85"
      />

      <div className="bracket-frame panel-bevel relative z-10 w-full max-w-md border border-white/15 bg-obsidian-900/85 p-8 backdrop-blur-xl">
        <NinjaLink
          to="/"
          wipeLabel="HOME"
          className="inline-flex items-center gap-2 font-mono text-xs text-gold-400 hover:text-sun-500"
        >
          ← Back to PARAKH AI
        </NinjaLink>

        <h1 className="mt-4 font-display text-3xl font-extrabold text-white">Create account</h1>
        <p className="mt-1 text-sm text-slate-400">
          Start analyzing datasets with AutoML, SHAP, and grounded AI insights.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block font-mono text-xs uppercase tracking-wider text-slate-400">
              Full Name
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nitesh Kumar"
                className="w-full rounded-xl border border-white/10 bg-obsidian-950/90 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-electric-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-wider text-slate-400">
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="analyst@parakhai.dev"
                className="w-full rounded-xl border border-white/10 bg-obsidian-950/90 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-electric-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-wider text-slate-400">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-xl border border-white/10 bg-obsidian-950/90 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-electric-500 focus:outline-none"
              />
            </div>
          </div>

          {notice && <p className="text-xs text-sun-500">{notice}</p>}

          <button
            type="submit"
            className="btn-bevel btn-metallic-sweep mt-2 flex w-full items-center justify-center gap-2 bg-gradient-to-b from-gold-400 to-gold-500 py-3 font-mono text-xs font-bold uppercase tracking-wider text-obsidian-950"
          >
            <span>Create Workspace</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          Already registered?{' '}
          <NinjaLink
            to="/login"
            wipeLabel="LOGIN"
            className="font-semibold text-electric-400 hover:text-gold-400"
          >
            Sign in
          </NinjaLink>
        </p>
      </div>
    </div>
  )
}
