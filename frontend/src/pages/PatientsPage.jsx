import { useEffect, useState } from 'react'
import ShellLayout from '../components/ShellLayout'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const initialForm = {
  fullName: '',
  age: '',
  gender: 'Female',
  phone: '',
  department: 'Cardiology',
}

function PatientsPage() {
  const { token } = useAuth()
  const [patients, setPatients] = useState([])
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchPatients = async () => {
    try {
      const response = await api.get('/patients', {
        headers: { Authorization: `Bearer ${token}` },
      })
      setPatients(response.data.patients || [])
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to load patients')
    }
  }

  useEffect(() => {
    fetchPatients()
  }, [token])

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
      await api.post(
        '/patients',
        {
          ...form,
          age: Number(form.age) || 0,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )
      setForm(initialForm)
      fetchPatients()
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to create patient')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <ShellLayout
      title="Patient Registry"
      subtitle="Manage tenant-scoped patient records across your clinic."
    >
      <section className="content-grid">
        <article className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Add Patient</p>
              <h3>Create a new patient profile</h3>
            </div>
          </div>

          <form className="app-form" onSubmit={handleSubmit}>
            <label>
              Full name
              <input name="fullName" value={form.fullName} onChange={handleChange} required />
            </label>

            <label>
              Age
              <input name="age" type="number" value={form.age} onChange={handleChange} />
            </label>

            <label>
              Gender
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Phone
              <input name="phone" value={form.phone} onChange={handleChange} />
            </label>

            <label>
              Department
              <select name="department" value={form.department} onChange={handleChange}>
                <option>Cardiology</option>
                <option>Radiology</option>
                <option>Pediatrics</option>
                <option>Orthopedics</option>
              </select>
            </label>

            {error ? <p className="form-error">{error}</p> : null}
            <button type="submit" className="primary-button" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Add patient'}
            </button>
          </form>
        </article>

        <article className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Patient List</p>
              <h3>Current tenant patients</h3>
            </div>
          </div>

          <div className="tenant-table">
            <div className="table-row table-head patients-row">
              <span>Name</span>
              <span>Department</span>
              <span>Phone</span>
              <span>Last visit</span>
            </div>
            {patients.map((patient) => (
              <div key={patient.id} className="table-row patients-row">
                <span>{patient.fullName}</span>
                <span>{patient.department}</span>
                <span>{patient.phone}</span>
                <span>{new Date(patient.lastVisitAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </ShellLayout>
  )
}

export default PatientsPage
