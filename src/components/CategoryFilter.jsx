import React from 'react'

export default function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
  industries,
  activeIndustry,
  onIndustryChange,
}) {
  return (
    <div className="filter-wrap">
      <div className="category-row" role="group" aria-label="Filtrar por categoría">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`pill ${activeCategory === category.id ? 'pill--active' : ''}`}
            onClick={() => onCategoryChange(category.id)}
          >
            <span className="pill-mark" aria-hidden="true" />
            {category.label}
          </button>
        ))}
      </div>
      <label className="industry-row" htmlFor="industry-filter">
        <span>Industria</span>
        <select
          id="industry-filter"
          value={activeIndustry}
          onChange={(event) => onIndustryChange(event.target.value)}
        >
          {industries.map((industry) => (
            <option key={industry} value={industry}>
              {industry}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
