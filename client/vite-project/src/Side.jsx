import React from 'react'
import "./Side.css"

function Side() {
  return (
    <nav className="side-navbar">
      <div>
        <div class="logo">IMS</div>
        <div class="menu">
          <a>Dashboard</a>
          <a>Asset</a>
          <a>User</a>
          <a>Report</a>
        </div>
      </div>
      <div class="admin-box">
        <div class="admin-icon">
          <i class="fa-solid fa-user"></i>
        </div>

        <div class="admin-text">
          <h3>Admin</h3>
          <p>System Administrator</p>
        </div>
      </div>
    </nav>
  )
}

export default Side