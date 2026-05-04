import React from 'react'
import SolutionPreview from './SolutionPreview'

export default function Hero({ solutions }) {
  const heroSolutions = solutions.slice(0, 4)
  const productionCount = solutions.filter((solution) => solution.category === 'productivo').length
  const industryCount = new Set(solutions.map((solution) => solution.industry.split('/')[0].trim())).size

  return (
    <header id="top" className="hero gradient-mesh">
      <div className="hero-content">
        <span className="eyebrow hero-eyebrow">SOLUCIONES DIGITALES NPR</span>
        <h1>
          Soluciones que transforman datos en decisiones inteligentes.
        </h1>
        <p>
          Aplicaciones, demos y productos NPR para automatizar procesos, optimizar operaciones
          y mostrar valor en minutos frente a un cliente.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#soluciones">
            Ver Soluciones
          </a>
        </div>
        <div className="hero-showcase" aria-label="Vista previa de soluciones NPR">
          {heroSolutions.map((solution) => (
            <article key={solution.id} style={{ '--accent': solution.accentColor }}>
              <SolutionPreview solution={solution} compact />
              <div>
                <span>{solution.industry}</span>
                <strong>{solution.name}</strong>
              </div>
            </article>
          ))}
        </div>
        <div className="hero-stats" aria-label="Resumen de NPR">
          <div>
            <strong>{solutions.length}+</strong>
            <span>Soluciones</span>
          </div>
          <div>
            <strong>{productionCount}</strong>
            <span>En producción</span>
          </div>
          <div>
            <strong>{industryCount}</strong>
            <span>Industrias</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>IA-Powered</span>
          </div>
        </div>
      </div>
      <a className="scroll-indicator" href="#nosotros" aria-label="Bajar a contenido">
        <span />
      </a>
    </header>
  )
}
