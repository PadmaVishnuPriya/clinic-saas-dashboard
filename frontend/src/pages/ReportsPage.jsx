import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ShellLayout from '../components/ShellLayout'
import { useAuth } from '../context/AuthContext'

const reportSamples = {
  snapshot: {
    title: 'Clinic Activity Snapshot',
    description: 'Quick daily clinic summary.',
    purpose: 'Used to quickly check how busy the clinic is today and whether operations are normal.',
    usedBy: 'Owner, front desk, operations team',
    rows: [
      { field: 'Today appointments', value: '86', meaning: 'Total scheduled visits today' },
      { field: 'Walk-in patients', value: '11', meaning: 'Patients who came without prior booking' },
      { field: 'Doctor occupancy', value: '78%', meaning: 'How much doctor capacity is already used' },
    ],
  },
  patient: {
    title: 'Patient Report',
    description: 'Patient mix and repeat-visit summary.',
    purpose: 'Used to understand patient trends, repeat visits, and which departments see the most demand.',
    usedBy: 'Owner, patient coordinator, analyst',
    rows: [
      { field: 'Total patients this month', value: '428', meaning: 'Overall patient count for the month' },
      { field: 'Returning patients', value: '64%', meaning: 'Patients who revisited the clinic' },
      { field: 'Top department', value: 'Pediatrics', meaning: 'Department with highest patient volume' },
    ],
  },
  appointment: {
    title: 'Appointment Report',
    description: 'Scheduling and visit completion summary.',
    purpose: 'Used to understand cancellations, completed visits, and which doctors are handling the most appointments.',
    usedBy: 'Scheduling desk, clinic admin, operations manager',
    rows: [
      { field: 'Completed appointments', value: '312', meaning: 'Visits successfully completed' },
      { field: 'Cancelled appointments', value: '18', meaning: 'Booked visits that were cancelled' },
      { field: 'Top booked doctor', value: 'Dr. Anita Rao', meaning: 'Doctor with the highest booking count' },
    ],
  },
  revenue: {
    title: 'Revenue Trend Report',
    description: 'Monthly billing and earnings view.',
    purpose: 'Used to compare collections across months and see which departments generate the most revenue.',
    usedBy: 'Owner, finance manager, billing lead',
    rows: [
      { field: 'April revenue', value: '$18,420', meaning: 'Total revenue collected in April' },
      { field: 'Growth from March', value: '12%', meaning: 'Increase compared with last month' },
      { field: 'Top earning department', value: 'Cardiology', meaning: 'Department generating the most income' },
    ],
  },
  department: {
    title: 'Department Performance',
    description: 'Department demand and efficiency view.',
    purpose: 'Used to compare departments and decide where staffing or service improvements are needed.',
    usedBy: 'Department head, operations lead, owner',
    rows: [
      { field: 'Cardiology occupancy', value: '84%', meaning: 'Current usage of Cardiology capacity' },
      { field: 'Radiology growth', value: '9%', meaning: 'Demand increase for Radiology' },
      { field: 'Fastest service line', value: 'Pediatrics', meaning: 'Department with shortest wait time' },
    ],
  },
  multibranch: {
    title: 'Multi-Branch Analytics',
    description: 'Location-wise branch comparison.',
    purpose: 'Used to compare performance between branches in a hospital group.',
    usedBy: 'Regional admin, hospital director',
    rows: [
      { field: 'Central City visits', value: '1,240', meaning: 'Appointments handled by that branch' },
      { field: 'North branch utilization', value: '71%', meaning: 'Capacity used at the North branch' },
      { field: 'Best performing branch', value: 'Central City', meaning: 'Branch with strongest metrics' },
    ],
  },
  audit: {
    title: 'Audit Logs',
    description: 'Compliance and admin action summary.',
    purpose: 'Used to monitor sensitive changes such as role edits, billing updates, and protected access.',
    usedBy: 'Compliance lead, enterprise admin',
    rows: [
      { field: 'Role changes this week', value: '4', meaning: 'Staff role updates made recently' },
      { field: 'Billing edits reviewed', value: '2', meaning: 'Billing-related changes requiring review' },
      { field: 'Sensitive access alerts', value: '0', meaning: 'Potentially risky access events' },
    ],
  },
  integration: {
    title: 'Custom Integration Reports',
    description: 'Health of external system integrations.',
    purpose: 'Used to monitor whether lab, billing, or pharmacy systems are syncing correctly.',
    usedBy: 'IT admin, integration manager',
    rows: [
      { field: 'Lab sync success', value: '99.2%', meaning: 'Reliability of lab system data sync' },
      { field: 'Invoice sync delay', value: '4 min', meaning: 'Current delay in billing sync' },
      { field: 'Connected systems', value: '3', meaning: 'Outside systems integrated with this platform' },
    ],
  },
}

function ReportCard({ report, badge, badgeClass, buttonLabel, onAction, locked }) {
  return (
    <article className={`report-card-simple ${locked ? 'premium-locked' : 'premium-open'}`}>
      <div className="report-card-top">
        <div>
          <p className="eyebrow">Report</p>
          <h3>{report.title}</h3>
        </div>
        <span className={`feature-badge ${badgeClass}`}>{badge}</span>
      </div>
      <p className="muted-copy">{report.description}</p>
      <div className="report-meta-list compact-meta-list">
        <span>Used by: {report.usedBy}</span>
      </div>
      <button
        type="button"
        className={locked ? 'primary-button' : 'secondary-button'}
        onClick={onAction}
      >
        {buttonLabel}
      </button>
    </article>
  )
}

function ReportsPage() {
  const navigate = useNavigate()
  const { tenant } = useAuth()
  const [selectedReport, setSelectedReport] = useState(null)

  const currentPlan = (tenant?.plan || 'starter').toLowerCase()
  const hasProAccess = currentPlan === 'pro' || currentPlan === 'enterprise'
  const hasEnterpriseAccess = currentPlan === 'enterprise'

  const advancedReports = useMemo(() => ['patient', 'appointment', 'revenue', 'department'], [])
  const enterpriseReports = useMemo(() => ['multibranch', 'audit', 'integration'], [])

  const activeReport = selectedReport ? reportSamples[selectedReport] : null

  return (
    <ShellLayout
      title="Reports Center"
      subtitle="Keep the page simple, then open a sample only when you want to understand a report better."
    >
      <section className="panel report-help-panel simple-help-panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">How this page works</p>
            <h3>Click a report only when you want to see its sample data</h3>
          </div>
          <span className="feature-badge included-badge">Simple View</span>
        </div>
        <div className="report-meta-list">
          <span>Short descriptions stay visible</span>
          <span>Sample data opens only on demand</span>
          <span>Locked plans still show upgrade paths</span>
        </div>
      </section>

      {activeReport ? (
        <section className="panel report-preview-panel report-preview-active">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Opened Example</p>
              <h3>{activeReport.title}</h3>
            </div>
            <button type="button" className="secondary-button" onClick={() => setSelectedReport(null)}>
              Close Example
            </button>
          </div>

          <div className="report-purpose-grid compact-purpose-grid">
            <article className="purpose-card">
              <h4>What is this report?</h4>
              <p>{activeReport.description}</p>
            </article>
            <article className="purpose-card">
              <h4>Purpose</h4>
              <p>{activeReport.purpose}</p>
            </article>
          </div>

          <div className="report-meta-list">
            <span>Used by: {activeReport.usedBy}</span>
          </div>

          <div className="tenant-table report-inline-table">
            <div className="table-row table-head report-example-row">
              <span>Field</span>
              <span>Example</span>
              <span>What it means</span>
            </div>
            {activeReport.rows.map((row) => (
              <div key={row.field} className="table-row report-example-row">
                <span>{row.field}</span>
                <span><strong>{row.value}</strong></span>
                <span>{row.meaning}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Included in all plans</p>
            <h3>Basic report</h3>
          </div>
        </div>
        <ReportCard
          report={reportSamples.snapshot}
          badge="Included"
          badgeClass="included-badge"
          buttonLabel="Show Example"
          onAction={() => setSelectedReport('snapshot')}
          locked={false}
        />
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Advanced Reports</p>
            <h3>Deeper clinic insights</h3>
          </div>
          <span className={`feature-badge ${hasProAccess ? 'included-badge' : 'locked-badge'}`}>
            {hasProAccess ? 'Included in Pro' : 'Pro Feature'}
          </span>
        </div>

        <section className="reports-grid two-column-grid">
          {advancedReports.map((key) => (
            <ReportCard
              key={key}
              report={reportSamples[key]}
              badge={hasProAccess ? 'Sample Available' : 'Pro Feature'}
              badgeClass={hasProAccess ? 'included-badge' : 'locked-badge'}
              buttonLabel={hasProAccess ? 'Show Example' : 'Upgrade to Pro'}
              onAction={() => (hasProAccess ? setSelectedReport(key) : navigate('/billing/upgrade'))}
              locked={!hasProAccess}
            />
          ))}
        </section>
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Enterprise Insights</p>
            <h3>Multi-branch and compliance reports</h3>
          </div>
          <span className={`feature-badge ${hasEnterpriseAccess ? 'included-badge' : 'locked-badge'}`}>
            {hasEnterpriseAccess ? 'Included in Enterprise' : 'Enterprise Only'}
          </span>
        </div>

        <section className="reports-grid two-column-grid">
          {enterpriseReports.map((key) => (
            <ReportCard
              key={key}
              report={reportSamples[key]}
              badge={hasEnterpriseAccess ? 'Sample Available' : 'Enterprise Only'}
              badgeClass={hasEnterpriseAccess ? 'included-badge' : 'locked-badge'}
              buttonLabel={hasEnterpriseAccess ? 'Show Example' : 'Upgrade to Enterprise'}
              onAction={() =>
                hasEnterpriseAccess ? setSelectedReport(key) : navigate('/billing/upgrade')
              }
              locked={!hasEnterpriseAccess}
            />
          ))}
        </section>
      </section>
    </ShellLayout>
  )
}

export default ReportsPage
