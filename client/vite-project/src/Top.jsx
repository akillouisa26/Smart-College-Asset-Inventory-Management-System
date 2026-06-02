import React from 'react'
import './Top.css'

function Top() {
  return (
    <div class="topbar">
        <div class="left-top">
          <i class="fa-solid fa-bars"></i>
        </div>

        <div class="right-top">
          <div class="search-box">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" placeholder="Search assets, users..." />
          </div>

          <div class="bell">
            <i class="fa-regular fa-bell"></i>
          </div>

          <button class="request-btn">Request 5</button>
        </div>
        
      </div>
      
  )
}

export default Top