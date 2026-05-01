import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ShellLayout({ title, subtitle, children }) {
  const location = useLocation()
  const { tenant, user, logout } = useAuth()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow text-on-dark">MediPulse OS</p>
          <h1>Clinic SaaS Dashboard</h1>
          <p className="sidebar-copy">
            Multi-tenant operations, subscription insights, and usage analytics
            for hospitals and clinics.
          </p>
        </div>

        <nav className="nav">
          <Link className={location.pathname === '/' ? 'active' : ''} to="/">
            Overview
          </Link>
          <Link className={location.pathname === '/patients' ? 'active' : ''} to="/patients">
            Patients
          </Link>
          <Link
            className={location.pathname === '/appointments' ? 'active' : ''}
            to="/appointments"
          >
            Appointments
          </Link>
          <Link className={location.pathname === '/reports' ? 'active' : ''} to="/reports">
            Reports
          </Link>
          <Link
            className={location.pathname.startsWith('/billing') ? 'active' : ''}
            to="/billing"
          >
            Billing
          </Link>
        </nav>

        <div className="tenant-card">
          <span className="status-dot" />
          <div>
            <strong>{tenant?.name || 'Clinic Tenant'}</strong>
            <p>
              {tenant?.plan || 'starter'} plan - {user?.role || 'admin'}
            </p>
          </div>
        </div>

        <button type="button" className="logout-button" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="content">
        <section className="hero-panel">
          <div>
            <p className="eyebrow">{title}</p>
            <h2>{subtitle}</h2>
          </div>
          <div className="user-summary">
            <span>{user?.fullName}</span>
            <span>{user?.email}</span>
          </div>
        </section>

        {children}
      </main>
    </div>
  )
}

export default ShellLayout
