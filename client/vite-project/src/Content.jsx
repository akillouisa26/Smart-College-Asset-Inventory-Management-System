import React from 'react'
import './Content.css'

function Content() {
  return (
    <div class="cards">
        <div class="card">
          <h3>Total Assets</h3>
          <h2>348</h2>
          <p>All assets in the system</p>
        </div>

        <div class="card">
          <h3>Issued Assets</h3>
          <h2>124</h2>
          <p>Assets currently issued</p>
        </div>

        <div class="card">
          <h3>Pending Requests</h3>
          <h2>12</h2>
          <p>Requests awaiting action</p>
        </div>

        <div class="card">
          <h3>Damaged Assets</h3>
          <h2>5</h2>
          <p>Asset needing attention</p>
        </div>
      </div>
       

  )
}

export default Content