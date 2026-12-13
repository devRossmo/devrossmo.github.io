import { useEffect, useState, type ReactNode } from 'react'

// Size of the Figma frames.
const W = 1728
const H = 1117

// Largest scale that fits the whole design inside the window.
const fit = () => Math.min(window.innerWidth / W, window.innerHeight / H)

// Background fills the window; the design is centred and scaled to fit.
export default function Screen({ background, children }: { background: string; children: ReactNode }) {
  const [scale, setScale] = useState(fit)

  useEffect(() => {
    const resize = () => setScale(fit())
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ backgroundImage: background }}>
      <div className="dotted absolute inset-0 blur-[2px]" />
      <div
        className="absolute left-1/2 top-1/2 leading-[1.13]"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}
