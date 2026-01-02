import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {

  const navlinkStyle = ({isActive}) => isActive ? "text-blue-800 font-semibold" : "";

  return (
    <nav>
        <ul className='flex gap-4'>
          <li><NavLink to="/" className={navlinkStyle}>Home</NavLink></li>
          <li><NavLink to="/contact" className={navlinkStyle}>Contact</NavLink></li>
          <li><NavLink to="/about" className={navlinkStyle}>About</NavLink></li>
        </ul>

    </nav>
  )
}

export default Navbar