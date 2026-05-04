import React, { useEffect, useMemo, useState } from 'react'

const emptyForm = {
  name: '',
  tagline: '',
  description: '',
  category: 'demo',
  industry: '',
  icon: '✨',
  accentColor: '#0071e3',
  url: '',
  featuresText: '',
  status: 'Demo',
  statusColor: '#ff9f0a',
  clients: 'Disponible para demo',
}

const statusOptions = [
  { label: 'En Producción', color: '#30d158' },
  { label: 'Demo', color: '#ff9f0a' },
  { label: 'Prototipo', color: '#ff9f0a' },
  { label: 'Concepto / Demo', color: '#ff453a' },
]

function toForm(solution) {
  if (!solution) return emptyForm

  return {
    ...solution,
    url: solution.url || '',
    featuresText: solution.features.join('\n'),
  }
}

function fromForm(form, nextId) {
  const status = statusOptions.find((option) => option.label === form.status)

  return {
    id: form.id || nextId,
    name: form.name.trim(),
    tagline: form.tagline.trim(),
    description: form.description.trim(),
    category: form.category,
    industry: form.industry.trim(),
    icon: form.icon.trim() || '✨',
    accentColor: form.accentColor,
    url: form.url.trim() || null,
    features: form.featuresText
      .split(/\n|,/)
      .map((feature) => feature.trim())
      .filter(Boolean),
    status: form.status,
    statusColor: status?.color || form.statusColor,
    clients: form.clients.trim(),
  }
}

export default function SolutionManager({ solutions, categories, industries, onSave, onClose }) {
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const nextId = useMemo(() => Math.max(...solutions.map((solution) => solution.id), 0) + 1, [solutions])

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

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const startCreate = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  const startEdit = (solution) => {
    setEditingId(solution.id)
    setForm(toForm(solution))
  }

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  const handleStatusChange = (statusLabel) => {
    const status = statusOptions.find((option) => option.label === statusLabel)
    setForm((current) => ({
      ...current,
      status: statusLabel,
      statusColor: status?.color || current.statusColor,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const solution = fromForm(form, nextId)

    onSave(solution)
    startEdit(solution)
  }

  const canSave =
    form.name.trim() &&
    form.tagline.trim() &&
    form.description.trim() &&
    form.industry.trim() &&
    form.featuresText.trim()

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick} role="presentation">
      <section className="manager-modal" role="dialog" aria-modal="true" aria-labelledby="manager-title">
        <div className="manager-header">
          <div>
            <span className="eyebrow">Menú de soluciones</span>
            <h2 id="manager-title">Agregar y editar soluciones</h2>
          </div>
          <button className="modal-close manager-close" type="button" onClick={onClose} aria-label="Cerrar gestor">
            ×
          </button>
        </div>

        <div className="manager-layout">
          <aside className="manager-list" aria-label="Soluciones existentes">
            <button className={`manager-new ${editingId === null ? 'active' : ''}`} type="button" onClick={startCreate}>
              + Nueva solución
            </button>
            <div className="manager-items">
              {solutions.map((solution) => (
                <button
                  key={solution.id}
                  type="button"
                  className={editingId === solution.id ? 'active' : ''}
                  onClick={() => startEdit(solution)}
                >
                  <span className="manager-item-icon">{solution.name.slice(0, 2).toUpperCase()}</span>
                  <strong>{solution.name}</strong>
                  <small>{solution.industry}</small>
                </button>
              ))}
            </div>
          </aside>

          <form className="manager-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Nombre
                <input value={form.name} onChange={(event) => updateForm('name', event.target.value)} />
              </label>
              <label>
                Tagline
                <input value={form.tagline} onChange={(event) => updateForm('tagline', event.target.value)} />
              </label>
              <label className="span-2">
                Descripción
                <textarea value={form.description} onChange={(event) => updateForm('description', event.target.value)} rows="4" />
              </label>
              <label>
                Categoría
                <select value={form.category} onChange={(event) => updateForm('category', event.target.value)}>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Tipo de industria
                <input
                  value={form.industry}
                  onChange={(event) => updateForm('industry', event.target.value)}
                  list="industry-options"
                  placeholder="Ej: RRHH / Nóminas"
                />
                <datalist id="industry-options">
                  {industries.map((industry) => (
                    <option key={industry} value={industry} />
                  ))}
                </datalist>
              </label>
              <label>
                Estado
                <select value={form.status} onChange={(event) => handleStatusChange(event.target.value)}>
                  {statusOptions.map((status) => (
                    <option key={status.label} value={status.label}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Icono
                <input value={form.icon} onChange={(event) => updateForm('icon', event.target.value)} maxLength="4" />
              </label>
              <label>
                Color acento
                <input type="color" value={form.accentColor} onChange={(event) => updateForm('accentColor', event.target.value)} />
              </label>
              <label>
                URL externa
                <input value={form.url} onChange={(event) => updateForm('url', event.target.value)} placeholder="https://..." />
              </label>
              <label>
                Clientes
                <input value={form.clients} onChange={(event) => updateForm('clients', event.target.value)} />
              </label>
              <label className="span-2">
                Features
                <textarea
                  value={form.featuresText}
                  onChange={(event) => updateForm('featuresText', event.target.value)}
                  rows="4"
                  placeholder="Una feature por línea"
                />
              </label>
            </div>

            <div className="manager-actions">
              <button className="button button-outline" type="button" onClick={startCreate}>
                Limpiar
              </button>
              <button className="button button-primary" type="submit" disabled={!canSave}>
                {editingId ? 'Guardar cambios' : 'Agregar solución'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
