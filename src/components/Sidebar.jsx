import { Link } from 'react-router-dom'
import '../css/Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">Admin Panel</h2>

      <nav>
        <Link to="/">Dashboard</Link>
        <Link to="/users">Users</Link>
        <Link to="/products">Products</Link>
        <Link to="/settings">Settings</Link>
      </nav>
    </aside>
  )
}

export default Sidebar