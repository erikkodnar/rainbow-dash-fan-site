import { useEffect, useState } from 'react'

export function Hero() {
  const [sparkles] = useState(() => [
    { x: 12, y: 18, size: 6, delay: 0 },
    { x: 32, y: 45, size: 9, delay: 1.2 },
    { x: 55, y: 25, size: 7, delay: 2.4 },
    { x: 78, y: 60, size: 8, delay: 0.8 },
    { x: 90, y: 12, size: 6, delay: 3.1 },
    { x: 20, y: 78, size: 7, delay: 1.9 },
    { x: 65, y: 88, size: 5, delay: 2.7 },
  ])

  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-gradient" />
        <div className="hero-shimmer" />
      </div>
      <div className="sparkles">
        {sparkles.map((s, i) => (
          <span key={i} className="sparkle" style={{ left: `${s.x}%`, top: `${s.y}%`, size: s.size, animationDelay: `${s.delay}s` }} />
        ))}
      </div>
      <div className="hero-content">
        <h1 className="hero-title">Rainbow Dash</h1>
        <p className="hero-tagline">A My Little Pony fan celebration — facts, images, and a little bit of magic</p>
        <span className="hero-badge">★ Fan Site ★</span>
      </div>
    </section>
  )
}
