import { useNavigate } from 'react-router-dom'
import ShellLayout from '../components/ShellLayout'
import { useAuth } from '../context/AuthContext'

const plans = [
  {
    name: 'Starter',
    price: '$399 / month',
    description: 'Best for small clinics starting with core analytics and role-based access.',
    features: [
      'Up to 25 admin users',
      'Up to 2,000 appointments per month',
      '10 GB storage',
      'Basic dashboard analytics',
      'Patient registry',
      'Email support',
    ],
  },
  {
    name: 'Pro',
    price: '$799 / month',
    description: 'For growing clinics that need stronger operational visibility and higher limits.',
    features: [
      'Up to 75 admin users',
      'Up to 10,000 appointments per month',
      '100 GB storage',
      'Advanced appointment reporting',
      'Department insights',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    price: '$1,499 / month',
    description: 'For hospital groups needing scale, custom onboarding, and deeper control.',
    features: [
      'Unlimited users',
      'Unlimited appointments',
      '500 GB+ storage',
      'Dedicated success manager',
      'Custom integrations',
      'Multi-location reporting',
    ],
  },
]

function UpgradeDetailsPage() {
  const navigate = useNavigate()
  const { tenant } = useAuth()
  const currentPlan = (tenant?.plan || 'starter').toLowerCase()

  return (
    <ShellLayout
      title="Upgrade Details"
      subtitle="Compare available plans and choose the right subscription for your clinic."
    >
      <section className="content-grid">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`panel ${currentPlan === plan.name.toLowerCase() ? 'active-plan-card' : ''}`}
          >
            <p className="eyebrow">{plan.name} Plan</p>
            <h3>{plan.name}</h3>
            <p className="muted-copy">{plan.description}</p>
            <strong className="price-copy">{plan.price}</strong>
            <div className="feature-list">
              {plan.features.map((feature) => (
                <span key={feature} className="feature-pill">
                  {feature}
                </span>
              ))}
            </div>
            <button
              type="button"
              className={currentPlan === plan.name.toLowerCase() ? 'secondary-button' : 'primary-button'}
            >
              {currentPlan === plan.name.toLowerCase() ? 'Current Plan' : `Choose ${plan.name}`}
            </button>
          </article>
        ))}
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Need Help?</p>
            <h3>How plan differences work</h3>
          </div>
        </div>
        <p className="muted-copy">
          Starter is meant for single-location clinics, Pro is for growing organizations, and
          Enterprise is for hospital groups that need higher limits, better support, and
          organization-level controls.
        </p>
        <p className="muted-copy">
          In a production version, plan selection would connect to checkout and update the
          subscription in the backend. In this demo, the page shows a realistic SaaS pricing and
          feature matrix.
        </p>
        <button type="button" className="secondary-button" onClick={() => navigate('/billing')}>
          Back to Billing
        </button>
      </section>
    </ShellLayout>
  )
}

export default UpgradeDetailsPage
