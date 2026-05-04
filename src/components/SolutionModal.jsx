import React, { useEffect } from 'react'
import SolutionPreview from './SolutionPreview'

const categoryLabels = {
  productivo: 'En Producción',
  demo: 'Demo',
  concepto: 'Concepto',
}

export default function SolutionModal({ solution, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.classList.add('modal-open')
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick} role="presentation">
      <section
        className="solution-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="solution-modal-title"
        style={{ '--accent': solution.accentColor, '--status': solution.statusColor }}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Cerrar modal">
          ×
        </button>

        <div className="modal-header">
          <SolutionPreview solution={solution} compact />
          <div>
            <span className="status-badge modal-status">{solution.status}</span>
            <h2 id="solution-modal-title">{solution.name}</h2>
            <p>{solution.tagline}</p>
          </div>
        </div>

        <p className="modal-description">{solution.description}</p>

        <div className="modal-feature-grid">
          {solution.features.map((feature) => (
            <div key={feature} className="modal-feature">
              <span>✓</span>
              {feature}
            </div>
          ))}
        </div>

        <div className="modal-meta">
          <div>
            <span>Industria</span>
            <strong>{solution.industry}</strong>
          </div>
          <div>
            <span>Categoría</span>
            <strong>{categoryLabels[solution.category]}</strong>
          </div>
          <div>
            <span>Clientes</span>
            <strong>{solution.clients}</strong>
          </div>
        </div>

        <div className="modal-actions">
          {solution.url && (
            <a className="button button-primary" href={solution.url} target="_blank" rel="noreferrer">
              Abrir Solución
            </a>
          )}
          <a
            className="button button-outline"
            href={`mailto:boss@npr.cl?subject=Inter%C3%A9s%20${encodeURIComponent(solution.name)}`}
            target="_blank"
            rel="noreferrer"
          >
            Conversar con NPR
          </a>
        </div>
      </section>
    </div>
  )
}
