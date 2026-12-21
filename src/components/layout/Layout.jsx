import { NavLink, Outlet } from 'react-router'
import './Layout.css'

const links = [
  { to: '/', label: 'Bolsa de trabajo', end: true },
  { to: '/tablero', label: 'Tablero de técnicos' },
  { to: '/trabajador', label: 'Vista de trabajador' },
]

function Layout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <span className="layout__brand">WorkFlow</span>
        <nav className="layout__nav">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? 'layout__link layout__link--active' : 'layout__link'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
