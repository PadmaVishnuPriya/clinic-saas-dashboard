import { useEffect, useState } from 'react'
import ShellLayout from '../components/ShellLayout'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const initialForm = {
  patientId: '',
  doctorName: '',
  department: 'Cardiology',
  status: 'scheduled',
  scheduledFor: '',
  consultFee: '',
}

function AppointmentsPage() {
  const { token } = useAuth()
  const [patients, setPatients] = useState([])
  const [appointments, setAppointments] = useState([])
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchData = async () => {
    try {
      const [patientsResponse, appointmentsResponse] = await Promise.all([
        api.get('/patients', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        api.get('/appointments', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ])

      setPatients(patientsResponse.data.patients || [])
      setAppointments(appointmentsResponse.data.appointments || [])
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to load appointments')
    }
  }

  useEffect(() => {
    fetchData()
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
        '/appointments',
        {
          ...form,
          patientId: Number(form.patientId),
          consultFee: Number(form.consultFee) || 0,
          scheduledFor: new Date(form.scheduledFor).toISOString(),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )
      setForm(initialForm)
      fetchData()
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Failed to create appointment')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <ShellLayout
      title="Appointments"
      subtitle="Schedule and track patient visits for the current tenant."
    >
      <section className="content-grid">
        <article className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Schedule Visit</p>
              <h3>Create a new appointment</h3>
            </div>
          </div>

          <form className="app-form" onSubmit={handleSubmit}>
            <label>
              Patient
              <select name="patientId" value={form.patientId} onChange={handleChange} required>
                <option value="">Select patient</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.fullName}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Doctor name
              <input name="doctorName" value={form.doctorName} onChange={handleChange} required />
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

            <label>
              Status
              <select name="status" value={form.status} onChange={handleChange}>
                <option>scheduled</option>
                <option>confirmed</option>
                <option>completed</option>
                <option>cancelled</option>
              </select>
            </label>

            <label>
              Scheduled for
              <input
                name="scheduledFor"
                type="datetime-local"
                value={form.scheduledFor}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Consult fee
              <input
                name="consultFee"
                type="number"
                value={form.consultFee}
                onChange={handleChange}
              />
            </label>

            {error ? <p className="form-error">{error}</p> : null}
            <button type="submit" className="primary-button" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Create appointment'}
            </button>
          </form>
        </article>

        <article className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Visit Queue</p>
              <h3>Upcoming and recent appointments</h3>
            </div>
          </div>

          <div className="tenant-table">
            <div className="table-row table-head appointments-row">
              <span>Patient</span>
              <span>Doctor</span>
              <span>Status</span>
              <span>Date</span>
            </div>
            {appointments.map((appointment) => (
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
        </article>
      </section>
    </ShellLayout>
  )
}

export default AppointmentsPage
