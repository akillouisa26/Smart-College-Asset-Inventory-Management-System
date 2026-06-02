import React from 'react'
import './Middle.css'

function Middle() {
  return (
    <div className="middle">
        <div className="status-box">
            <h2>Asset Status Overview</h2>

          <div class="status">
            <div class="status-top">
              <span>Available Assets</span>
              <span>59%</span>
            </div>

            <div class="bar">
              <div class="fill green"></div>
            </div>
          </div>

          <div class="status">
            <div class="status-top">
              <span>Issued Assets</span>
              <span>36%</span>
            </div>

            <div class="bar">
              <div class="fill blue"></div>
            </div>
          </div>

          <div class="status">
            <div class="status-top">
              <span>Damaged Assets</span>
              <span>5%</span>
            </div>

            <div class="bar">
              <div class="fill red"></div>
            </div>
          </div>
        </div>

    </div>
  )
}

export default Middle