import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ShellLayout from '../components/ShellLayout'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

function DashboardPage() {
  const navigate = useNavigate()
  const { token, tenant } = useAuth()
  const [data, setData] = useState({
    metrics: [],
    monthlyVisits: [],
    departmentUsage: [],
    recentTenants: [],
  })
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const response = await api.get('/dashboard/overview', {
          headers: { Authorization: `Bearer ${token}` },
        })
        setData(response.data)
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Failed to load dashboard')
      }
    }

    fetchOverview()
  }, [token])

  const currentPlan = (tenant?.plan || 'starter').toLowerCase()
  const hasProAccess = currentPlan === 'pro' || currentPlan === 'enterprise'
  const hasEnterpriseAccess = currentPlan === 'enterprise'

  const premiumCards = useMemo(
    () => [
      {
        title: 'Advanced Analytics Report',
        description:
          'Track patient flow, growth trends, and operational performance in detail.',
        badge: hasProAccess ? 'Included' : 'Pro Feature',
        buttonLabel: hasProAccess ? 'View Report' : 'Upgrade to Pro',
        enabled: hasProAccess,
        action: hasProAccess ? '/reports' : '/billing/upgrade',
      },
      {
        title: 'Department Insights',
        description:
          'Compare performance across Cardiology, Radiology, Pediatrics, and Orthopedics.',
        badge: hasProAccess ? 'Included' : 'Pro Feature',
        buttonLabel: hasProAccess ? 'View Insights' : 'Upgrade to Pro',
        enabled: hasProAccess,
        action: hasProAccess ? '/reports' : '/billing/upgrade',
      },
      {
        title: 'Multi-Branch Performance',
        description:
          'View performance across multiple clinic or hospital branches with location rollups.',
        badge: hasEnterpriseAccess ? 'Included' : 'Enterprise Only',
        buttonLabel: hasEnterpriseAccess ? 'Open Overview' : 'Upgrade to Enterprise',
        enabled: hasEnterpriseAccess,
        action: hasEnterpriseAccess ? '/reports' : '/billing/upgrade',
      },
    ],
    [hasEnterpriseAccess, hasProAccess],
  )

  return (
    <ShellLayout
      title="Operations Snapshot"
      subtitle="Monitor clinic health, revenue, premium analytics, and upgrade opportunities in one place."
    >
      {error ? <p className="form-error">{error}</p> : null}

      <section className="metrics-grid">
        {data.metrics.map((metric) => (
          <article key={metric.label} className="metric-card">
            <p>{metric.label}</p>
            <strong>{metric.value}</strong>
            <span>{metric.change} from last month</span>
          </article>
        ))}
      </section>

      <section className="charts-grid">
        <article className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Usage Trend</p>
              <h3>Monthly patient visits</h3>
            </div>
          </div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.monthlyVisits}>
                <defs>
                  <linearGradient id="visitFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0b8f78" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0b8f78" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="visits"
                  stroke="#0b8f78"
                  strokeWidth={3}
                  fill="url(#visitFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Department Activity</p>
              <h3>Patient flow by service line</h3>
            </div>
          </div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.departmentUsage}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="patients" fill="#ff7a59" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="reports-grid premium-grid">
        {premiumCards.map((card) => (
          <article
            key={card.title}
            className={`panel premium-card ${card.enabled ? 'premium-open' : 'premium-locked'}`}
          >
            <div className="panel-head">
              <div>
                <p className="eyebrow">Premium Insight</p>
                <h3>{card.title}</h3>
              </div>
              <span className={`feature-badge ${card.enabled ? 'included-badge' : 'locked-badge'}`}>
                {card.badge}
              </span>
            </div>
            <p className="muted-copy">{card.description}</p>
            <button
              type="button"
              className={card.enabled ? 'secondary-button' : 'primary-button'}
              onClick={() => navigate(card.action)}
            >
              {card.buttonLabel}
            </button>
          </article>
        ))}
      </section>

      <section className="panel table-panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Tenant Summary</p>
            <h3>Recent clinic accounts</h3>
          </div>
        </div>
        <div className="tenant-table">
          <div className="table-row table-head">
            <span>Clinic</span>
            <span>Region</span>
            <span>Plan</span>
            <span>Status</span>
          </div>
          {data.recentTenants.map((item) => (
            <div key={`${item.clinic}-${item.region}`} className="table-row">
              <span>{item.clinic}</span>
              <span>{item.region}</span>
              <span>{item.plan}</span>
              <span className={`tag ${item.status === 'Trial' ? 'warning' : 'success'}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel table-panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Appointment Feed</p>
            <h3>Latest patient visits</h3>
          </div>
        </div>
        <div className="tenant-table">
          <div className="table-row table-head appointments-row">
            <span>Patient</span>
            <span>Doctor</span>
            <span>Status</span>
            <span>Scheduled</span>
          </div>
          {(data.recentAppointments || []).map((appointment) => (
            <div key={appointment.id} className="table-row appointments-row">
              <span>{appointment.patient?.fullName || 'Patient'}</span>
              <span>{appointment.doctorName}</span>
              <span className={`tag ${appointment.status === 'completed' ? 'success' : 'warning'}`}>
                {appointment.status}
              </span>
              <span>{new Date(appointment.scheduledFor).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </section>
    </ShellLayout>
  )
}

export default DashboardPage
