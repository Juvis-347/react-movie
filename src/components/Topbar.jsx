import '../css/Topbar.css'

function Topbar() {
  return (
    <header className="topbar">
      <input type="text" placeholder="Search..." />

      <div className="profile">
        <span>Admin</span>
      </div>
    </header>
  )
}

export default Topbar