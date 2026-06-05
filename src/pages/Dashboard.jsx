import StatCard from '../components/StatCard'
import '../css/Dashboard.css'

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <div className="stats-grid">
        <StatCard title="Users" value="1,245" />
        <StatCard title="Sales" value="$9,430" />
        <StatCard title="Orders" value="320" />
        <StatCard title="Revenue" value="$24K" />
      </div>
    </div>
  )
}

export default Dashboard