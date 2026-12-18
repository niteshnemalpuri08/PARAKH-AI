import { useState } from 'react'

/**
 * Interactive 3D tilt + radial spotlight card inspired by the cyber-glass reference UI.
 */
export default function SpotlightCard({
  children,
  accentColor = '#f0ba34',
  className = '',
}) {
  const [style, setStyle] = useState({
    rx: '0deg',
    ry: '0deg',
    mx: '50%',
    my: '0%',
    hovered: false,
  })

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setStyle({
      rx: `${(0.5 - y) * 10}deg`,
      ry: `${(x - 0.5) * 10}deg`,
      mx: `${x * 100}%`,
      my: `${y * 100}%`,
      hovered: true,
    })
  }

  const handlePointerLeave = () => {
    setStyle((prev) => ({ ...prev, rx: '0deg', ry: '0deg', hovered: false }))
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `perspective(850px) rotateX(${style.rx}) rotateY(${style.ry})`,
        borderColor: style.hovered ? accentColor : undefined,
      }}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian-900/75 p-6 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: style.hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${style.mx} ${style.my}, ${accentColor}30, transparent 70%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
