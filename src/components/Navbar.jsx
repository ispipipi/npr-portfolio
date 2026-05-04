import React, { useEffect, useState } from 'react'

export default function Navbar({ theme, onThemeToggle, onManageSolutions }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Navegación principal">
      <a className="brand" href="#top" aria-label="NPR inicio">
        <span className="brand-dot" />
        <span>NPR</span>
      </a>
      <div className="nav-links">
        <a href="#soluciones">Soluciones</a>
        <a href="#demos">Demos</a>
      </div>
      <div className="nav-actions">
        <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label="Cambiar modo día y noche">
          <span />
          {theme === 'dark' ? 'Día' : 'Noche'}
        </button>
        <button className="nav-manage" type="button" onClick={onManageSolutions}>
          Gestionar
        </button>
      </div>
    </nav>
  )
}
