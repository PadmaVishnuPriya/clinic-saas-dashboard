import { useNavigate } from 'react-router-dom'
import ShellLayout from '../components/ShellLayout'

const plans = [
  {
    name: 'Starter',
    price: '$399 / month',
    description: 'Best for small clinics starting with core analytics and role-based access.',
    features: ['Up to 25 admin users', 'Tenant dashboard', 'Billing summary', 'Patient registry'],
  },
  {
    name: 'Pro',
    price: '$799 / month',
    description: 'For growing clinics that need stronger operational visibility and higher limits.',
    features: ['Up to 75 admin users', 'Advanced appointment reporting', 'Priority support', 'Department insights'],
  },
  {
    name: 'Enterprise',
    price: '$1,499 / month',
    description: 'For hospital groups needing scale, custom onboarding, and deeper control.',
    features: ['Unlimited users', 'Dedicated success manager', 'Custom integrations', 'Multi-location reporting'],
  },
]

function UpgradeDetailsPage() {
  const navigate = useNavigate()

  return (
    <ShellLayout
      title="Upgrade Details"
      subtitle="Compare available plans and choose the right subscription for your clinic."
    >
      <section className="content-grid">
        {plans.map((plan) => (
          <article key={plan.name} className="panel">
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
            <button type="button" className="primary-button">
              Choose {plan.name}
            </button>
          </article>
        ))}
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Need Help?</p>
            <h3>Upgrade process</h3>
          </div>
        </div>
        <p className="muted-copy">
          In a production version, this action would connect to subscription checkout or an
          admin approval flow. For now, this page shows the plan breakdown clearly for your demo.
        </p>
        <button type="button" className="secondary-button" onClick={() => navigate('/billing')}>
          Back to Billing
        </button>
      </section>
    </ShellLayout>
  )
}

export default UpgradeDetailsPage
