import React from 'react'
import './navbar.css'

function navbar() {
  return (
    <>
      <navbar>
        <div className="logo">Sanjay.</div>
        <nav>
          <ul>
            <li><a>Home</a></li>
            <li><a>About</a></li>
            <li><a>Service</a></li>
            <li><a>Contact</a></li>
          </ul>
        </nav>
        <button className='btn'>Hire Me</button>
      </navbar>
    </>
  )
}

export default navbar
