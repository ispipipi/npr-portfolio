import React, { useEffect, useRef, useState } from 'react'
import SolutionPreview from './SolutionPreview'

export default function SolutionCard({ solution, index, onClick }) {
  const cardRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const visibleFeatures = solution.features.slice(0, 3)
  const extraFeatures = solution.features.length - visibleFeatures.length

  useEffect(() => {
    const node = cardRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const handleLinkClick = (event) => {
    event.stopPropagation()
  }

  return (
    <article
      ref={cardRef}
      className={`solution-card glass-card hover-lift ${visible ? 'visible' : ''}`}
      style={{
        '--accent': solution.accentColor,
        '--status': solution.statusColor,
        animationDelay: `${index * 0.05}s`,
      }}
      onClick={onClick}
      tabIndex="0"
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onClick()
        }
      }}
    >
      <div className="card-visual">
        <SolutionPreview solution={solution} />
        <span className="status-badge">{solution.status}</span>
      </div>
      <div className="card-body">
        <span className="industry-label">{solution.industry}</span>
        <h3>{solution.name}</h3>
        <p>{solution.tagline}</p>
        <div className="feature-chips">
          {visibleFeatures.map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
          {extraFeatures > 0 && <span>+{extraFeatures} más</span>}
        </div>
      </div>
      <div className="card-footer">
        {solution.url ? (
          <a href={solution.url} target="_blank" rel="noreferrer" onClick={handleLinkClick}>
            Ver solución →
          </a>
        ) : (
          <span>Demo privada</span>
        )}
        <button type="button" onClick={onClick}>
          Ver detalles
        </button>
      </div>
    </article>
  )
}
