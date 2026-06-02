import React from 'react'
import './Quickacsess.css'

function Quickacsess() {
  return (
     <div className="quick-box">
        <h2>Quick Access</h2>
        <div class="quick-grid">
            <div class="quick-card">
              <div>
                <h3>User Management</h3>
                <p>Manage users and roles</p>
              </div>
              <i class="fa-solid fa-angle-right"></i>
            </div>

            <div class="quick-card">
              <div>
                <h3>Departments</h3>
                <p>Manage departments</p>
              </div>
              <i class="fa-solid fa-angle-right"></i>
            </div>

            <div class="quick-card">
              <div>
                <h3>Asset Management</h3>
                <p>Add, update and track assets</p>
              </div>
              <i class="fa-solid fa-angle-right"></i>
            </div>

            <div class="quick-card">
              <div>
                <h3>Reports</h3>
                <p>View reports and analytics</p>
              </div>
              <i class="fa-solid fa-angle-right"></i>
            </div>
        </div>
     </div>
  )
}

export default Quickacsess