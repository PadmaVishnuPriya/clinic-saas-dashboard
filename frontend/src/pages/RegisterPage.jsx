import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function RegisterPage() {
  const { register } = useAuth()
  const [form, setForm] = useState({
    clinicName: '',
    fullName: '',
    email: '',
    password: '',
    plan: 'starter',
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await register(form)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Registration failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-brand">
        <p className="eyebrow text-on-dark">Start your SaaS</p>
        <h1>Create a secure clinic tenant in minutes.</h1>
        <p>
          This registration flow creates both the organization tenant and the
          first owner account for that clinic.
        </p>
      </section>

      <section className="auth-card">
        <div>
          <p className="eyebrow">Create tenant</p>
          <h2>Register your clinic</h2>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Clinic name
            <input
              name="clinicName"
              type="text"
              placeholder="Sunrise Clinic"
              value={form.clinicName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Full name
            <input
              name="fullName"
              type="text"
              placeholder="Priya Admin"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              placeholder="owner@clinic.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              placeholder="Choose a secure password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Subscription plan
            <select name="plan" value={form.plan} onChange={handleChange}>
              <option value="starter">Starter</option>
              <option value="pro">Pro</option>
              <option value="enterprise">Enterprise</option>
            </select>
          </label>

          {error ? <p className="form-error">{error}</p> : null}

          <button type="submit" className="primary-button full-width" disabled={isSubmitting}>
            {isSubmitting ? 'Creating tenant...' : 'Create account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </div>
  )
}

export default RegisterPage
