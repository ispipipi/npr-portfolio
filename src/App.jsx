import React, { useEffect, useMemo, useState } from 'react'
import { solutions, categories, industries } from './data/solutions'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import CategoryFilter from './components/CategoryFilter'
import SolutionCard from './components/SolutionCard'
import SolutionModal from './components/SolutionModal'
import SolutionManager from './components/SolutionManager'
import Footer from './components/Footer'

const STORAGE_KEY = 'npr-solutions'

function loadSolutions() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return solutions

    const storedSolutions = JSON.parse(stored)
    const storedById = new Map(storedSolutions.map((solution) => [solution.id, solution]))
    const merged = solutions.map((solution) => storedById.get(solution.id) || solution)
    const customSolutions = storedSolutions.filter(
      (solution) => !solutions.some((baseSolution) => baseSolution.id === solution.id),
    )

    return [...merged, ...customSolutions]
  } catch {
    return solutions
  }
}

export default function App() {
  const [solutionList, setSolutionList] = useState(loadSolutions)
  const [theme, setTheme] = useState(() => window.localStorage.getItem('npr-theme') || 'light')
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeIndustry, setActiveIndustry] = useState('Todas')
  const [selectedSolution, setSelectedSolution] = useState(null)
  const [managerOpen, setManagerOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('npr-theme', theme)
  }, [theme])

  const availableIndustries = useMemo(() => {
    const industrySet = new Set(industries)
    solutionList.forEach((solution) => industrySet.add(solution.industry))
    return Array.from(industrySet)
  }, [solutionList])

  const saveSolutions = (nextSolutions) => {
    setSolutionList(nextSolutions)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSolutions))
  }

  const upsertSolution = (solution) => {
    const exists = solutionList.some((item) => item.id === solution.id)
    const nextSolutions = exists
      ? solutionList.map((item) => (item.id === solution.id ? solution : item))
      : [...solutionList, solution]

    saveSolutions(nextSolutions)
  }

  const filtered = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return solutionList.filter((solution) => {
      const catMatch = activeCategory === 'all' || solution.category === activeCategory
      const indMatch = activeIndustry === 'Todas' || solution.industry === activeIndustry
      const searchMatch =
        !normalizedQuery ||
        solution.name.toLowerCase().includes(normalizedQuery) ||
        solution.tagline.toLowerCase().includes(normalizedQuery) ||
        solution.description.toLowerCase().includes(normalizedQuery) ||
        solution.industry.toLowerCase().includes(normalizedQuery)

      return catMatch && indMatch && searchMatch
    })
  }, [activeCategory, activeIndustry, searchQuery, solutionList])

  return (
    <div className="app">
      <Navbar
        theme={theme}
        onThemeToggle={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        onManageSolutions={() => setManagerOpen(true)}
      />
      <Hero solutions={solutionList} />
      <StatsBar solutions={solutionList} />

      <section id="soluciones" className="solutions-section">
        <div id="demos" className="anchor-target" aria-hidden="true" />
        <div className="section-header">
          <span className="eyebrow">Portafolio NPR</span>
          <h2>Nuestras Soluciones</h2>
          <p>Desde conceptos hasta sistemas en producción.</p>
          <label className="search-shell" htmlFor="solution-search">
            <span>Buscar</span>
            <input
              id="solution-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Busca por nombre, industria o capacidad"
              autoComplete="off"
            />
          </label>
        </div>

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          industries={availableIndustries}
          activeIndustry={activeIndustry}
          onIndustryChange={setActiveIndustry}
        />

        <div className="results-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'solución encontrada' : 'soluciones encontradas'}
        </div>

        <div className="solutions-grid">
          {filtered.map((solution, index) => (
            <SolutionCard
              key={solution.id}
              solution={solution}
              index={index}
              onClick={() => setSelectedSolution(solution)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="no-results">No se encontraron soluciones para ese filtro.</div>
        )}
      </section>

      <Footer />

      {selectedSolution && (
        <SolutionModal solution={selectedSolution} onClose={() => setSelectedSolution(null)} />
      )}

      {managerOpen && (
        <SolutionManager
          solutions={solutionList}
          categories={categories.filter((category) => category.id !== 'all')}
          industries={availableIndustries.filter((industry) => industry !== 'Todas')}
          onSave={upsertSolution}
          onClose={() => setManagerOpen(false)}
        />
      )}
    </div>
  )
}
