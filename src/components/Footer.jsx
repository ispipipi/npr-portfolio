import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <a className="brand" href="#top" aria-label="NPR inicio">
          <span className="brand-dot" />
          <span>NPR</span>
        </a>
        <p>Software de automatización, IA y gestión operacional para empresas chilenas.</p>
      </div>
      <div className="footer-links">
        <a href="#soluciones">Soluciones</a>
        <a href="#demos">Demos</a>
      </div>
      <div className="footer-legal">
        <span>© 2025 NPR SpA · RUT 77.961.857-9 · Santiago, Chile</span>
        <span>Hecho con ❤️ en Chile</span>
      </div>
    </footer>
  )
}
