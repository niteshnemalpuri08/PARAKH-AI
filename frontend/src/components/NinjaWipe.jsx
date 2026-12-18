import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const NinjaTransitionContext = createContext({
  navigateWithWipe: () => {},
})

export function useNinjaNavigate() {
  return useContext(NinjaTransitionContext).navigateWithWipe
}

/**
 * Provides a skewed ninja-slash page wipe overlay on route transitions.
 */
export function NinjaTransitionProvider({ children }) {
  const navigate = useNavigate()
  const [active, setActive] = useState(false)
  const [label, setLabel] = useState('PARAKH')
  const timerRef = useRef(null)

  const navigateWithWipe = useCallback(
    (to, customLabel = 'PARAKH // AI') => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        navigate(to)
        return
      }

      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }

      setLabel(customLabel)
      setActive(false)
      requestAnimationFrame(() => {
        setActive(true)
      })

      setTimeout(() => {
        navigate(to)
      }, 360)

      timerRef.current = setTimeout(() => {
        setActive(false)
      }, 820)
    },
    [navigate],
  )

  return (
    <NinjaTransitionContext.Provider value={{ navigateWithWipe }}>
      {children}
      <div
        aria-hidden="true"
        className={`ninja-wipe-panel pointer-events-none fixed inset-y-[-10%] inset-x-[-30%] z-[95] grid place-items-center ${
          active ? 'ninja-wipe-active' : ''
        }`}
      >
        <b className="ninja-wipe-text select-none text-5xl tracking-wider text-gold-400 sm:text-7xl md:text-8xl">
          {label}
        </b>
      </div>
    </NinjaTransitionContext.Provider>
  )
}

/**
 * Drop-in Link replacement that fires the ninja wipe transition before routing.
 */
export function NinjaLink({ to, wipeLabel, onClick, children, ...rest }) {
  const navigateWithWipe = useNinjaNavigate()

  const handleClick = (e) => {
    onClick?.(e)
    if (e.defaultPrevented) return
    e.preventDefault()
    navigateWithWipe(to, wipeLabel)
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
