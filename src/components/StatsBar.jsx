import React, { useEffect, useMemo, useRef, useState } from 'react'
export default function StatsBar({ solutions }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const parsedStats = useMemo(() => {
    const production = solutions.filter((solution) => solution.category === 'productivo').length
    const industries = new Set(solutions.map((solution) => solution.industry.split('/')[0].trim())).size

    return [
      { numeric: solutions.length, suffix: '+', label: 'Soluciones' },
      { numeric: production, suffix: '', label: 'En Producción' },
      { numeric: industries, suffix: '', label: 'Industrias' },
      { numeric: 100, suffix: '%', label: 'IA-Powered' },
    ]
  }, [solutions])
  const [counts, setCounts] = useState(() => parsedStats.map(() => 0))

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return undefined

    let frameId
    const startedAt = performance.now()
    const duration = 1100

    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setCounts(parsedStats.map((stat) => Math.round(stat.numeric * eased)))

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [parsedStats, visible])

  return (
    <section id="nosotros" ref={ref} className={`stats-bar ${visible ? 'visible' : ''}`}>
      {parsedStats.map((stat, index) => {
        return (
          <div key={stat.label} className="stat-item">
            <strong>{counts[index]}{stat.suffix}</strong>
            <span>{stat.label}</span>
          </div>
        )
      })}
    </section>
  )
}
