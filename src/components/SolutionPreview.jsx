import React from 'react'

function previewType(solution) {
  const text = `${solution.name} ${solution.industry}`.toLowerCase()

  if (text.includes('bolet') || text.includes('contratos') || text.includes('finiquit')) return 'documents'
  if (text.includes('pooler') || text.includes('hr flow')) return 'people'
  if (text.includes('qualitator') || text.includes('supervision')) return 'quality'
  if (text.includes('tranki') || text.includes('informes') || text.includes('bi')) return 'dashboard'
  if (text.includes('flotika') || text.includes('packing') || text.includes('salmonator')) return 'operations'
  if (text.includes('payroll')) return 'payroll'
  if (text.includes('ceribro') || text.includes('ia')) return 'ai'
  if (text.includes('sparx')) return 'procurement'
  return 'dashboard'
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

export default function SolutionPreview({ solution, compact = false }) {
  const type = previewType(solution)

  return (
    <div className={`solution-preview solution-preview--${type} ${compact ? 'solution-preview--compact' : ''}`}>
      <div className="preview-chrome">
        <span />
        <span />
        <span />
      </div>
      <div className="preview-app-badge">{initials(solution.name)}</div>

      {type === 'documents' && (
        <div className="runtime runtime-documents">
          <div className="doc-sheet">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="scan-line" />
          <div className="done-chip">Validado</div>
        </div>
      )}

      {type === 'people' && (
        <div className="runtime runtime-people">
          <div className="person-row row-a"><span /><i /></div>
          <div className="person-row row-b"><span /><i /></div>
          <div className="person-row row-c"><span /><i /></div>
          <div className="approval-path"><b /><b /><b /></div>
        </div>
      )}

      {type === 'quality' && (
        <div className="runtime runtime-quality">
          <div className="quality-frame">
            <span className="target target-a" />
            <span className="target target-b" />
            <span className="target target-c" />
          </div>
          <div className="quality-meter"><span /></div>
        </div>
      )}

      {type === 'dashboard' && (
        <div className="runtime runtime-dashboard">
          <div className="metric metric-a"><span /></div>
          <div className="metric metric-b"><span /></div>
          <div className="metric metric-c"><span /></div>
          <div className="chart-line" />
        </div>
      )}

      {type === 'operations' && (
        <div className="runtime runtime-operations">
          <div className="route-map">
            <span className="node node-a" />
            <span className="node node-b" />
            <span className="node node-c" />
            <i />
          </div>
          <div className="load-bars"><span /><span /><span /></div>
        </div>
      )}

      {type === 'payroll' && (
        <div className="runtime runtime-payroll">
          <div className="payroll-total">$</div>
          <div className="payroll-lines"><span /><span /><span /></div>
          <div className="payroll-progress"><span /></div>
        </div>
      )}

      {type === 'ai' && (
        <div className="runtime runtime-ai">
          <div className="orb-core" />
          <div className="chat-line chat-a" />
          <div className="chat-line chat-b" />
          <div className="chat-line chat-c" />
        </div>
      )}

      {type === 'procurement' && (
        <div className="runtime runtime-procurement">
          <div className="score-table">
            <span /><span /><span />
            <span /><span /><span />
            <span /><span /><span />
          </div>
          <div className="ranking-pill">Score</div>
        </div>
      )}
    </div>
  )
}
