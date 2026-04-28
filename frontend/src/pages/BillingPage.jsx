import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ShellLayout from '../components/ShellLayout'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

function BillingPage() {
  const { token } = useAuth()
  const navigate = useNavigate()
  const [data, setData] = useState({
    plan: null,
    usage: [],
    invoices: [],
  })
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await api.get('/billing/summary', {
          headers: { Authorization: `Bearer ${token}` },
        })
        setData(response.data)
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Failed to load billing')
      }
    }

    fetchSummary()
  }, [token])

  return (
    <ShellLayout
      title="Subscription Control"
      subtitle="Manage plans, invoices, and usage limits per tenant."
    >
      {error ? <p className="form-error">{error}</p> : null}

      <section className="billing-grid">
        <article className="panel">
          <p className="eyebrow">Current Plan</p>
          <h3>{data.plan?.name || 'Plan details'}</h3>
          <p className="muted-copy">{data.plan?.description}</p>
          <strong className="price-copy">{data.plan?.price}</strong>
          <button
            type="button"
            className="primary-button"
            onClick={() => navigate('/billing/upgrade')}
          >
            Upgrade Plan
          </button>
        </article>

        <article className="panel">
          <p className="eyebrow">Usage This Month</p>
          <div className="usage-stack">
            {data.usage.map((item) => (
              <div key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel table-panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Invoice History</p>
            <h3>Recent tenant invoices</h3>
          </div>
        </div>
        <div className="tenant-table">
          <div className="table-row table-head billing-row">
            <span>Month</span>
            <span>Amount</span>
            <span>Status</span>
          </div>
          {data.invoices.map((invoice) => (
            <div key={invoice.month} className="table-row billing-row">
              <span>{invoice.month}</span>
              <span>{invoice.amount}</span>
              <span className="tag success">{invoice.status}</span>
            </div>
          ))}
        </div>
      </section>
    </ShellLayout>
  )
}

export default BillingPage
