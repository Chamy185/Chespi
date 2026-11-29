import { useEffect, useState } from 'react'
import {
  ArrowLeftRight,
  Cable,
  Home,
  Menu,
  ScanSearch,
  Wrench,
  X,
} from 'lucide-react'

const NAV = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'lineas', label: 'Transmisión en líneas', icon: ArrowLeftRight },
  { id: 'medios', label: 'Medios guiados', icon: Cable },
  { id: 'deteccion', label: 'Detección de errores', icon: ScanSearch },
  { id: 'correccion', label: 'Corrección de errores', icon: Wrench },
]

export default function Layout({ route, children }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [route])

  return (
    <div className="layout">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <button
          type="button"
          className="icon-btn sidebar-close"
          onClick={() => setOpen(false)}
          aria-label="Cerrar menú"
        >
          <X size={18} />
        </button>
        <a className="brand" href="#/inicio" aria-label="NetLab, ir al inicio">
          <span className="brand-mark">NL</span>
          <span>
            <span className="brand-name">NetLab</span>
            <span className="brand-sub">Transmisión de datos</span>
          </span>
        </a>

        <nav className="nav" aria-label="Módulos del laboratorio">
          <span className="nav-label">Módulos</span>
          {NAV.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              className={`nav-item ${route === id ? 'active' : ''}`}
              href={`#/${id}`}
              aria-current={route === id ? 'page' : undefined}
            >
              <Icon size={17} />
              {label}
            </a>
          ))}
        </nav>

        <div className="sidebar-foot">
          <strong>Unidad 2</strong>
          <br />
          Medios de transmisión y sus características
          <br />
          <span className="sidebar-tag">Proyecto académico</span>
        </div>
      </aside>

      {open && <div className="backdrop" onClick={() => setOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setOpen(true)}
            aria-label="Abrir menú de módulos"
          >
            <Menu size={20} />
          </button>
          <span className="topbar-title">NetLab</span>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  )
}
