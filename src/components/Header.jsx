import React, { useState } from 'react'
import { FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { NavLink } from 'react-router';
import { FaBagShopping } from "react-icons/fa6";



const NavData = [
  {path:"/", label: "Furniture"},
  {path: "/shop", label: "Shop"},
  {path: "/about", label: "About Us"},
  {path: "/contact", label: "Contact"},
]

const NavItems = ({toggleMenu}) => {
  const navlinkStyle = ({isActive}) => isActive ? "text-blue-800 font-semibold" : "";
  return (
    <nav>
      <ul className='flex flex-col md:flex-row items-center md:space-x-8 gap-8'>
        {
          NavData.map((item, index) => (
          <li key={index} onClick={toggleMenu}>
            <NavLink to={item.path} className={navlinkStyle}>{item.label}</NavLink>
          </li>
        ))
        }
      </ul>
    </nav>
  )
}

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = ()=> {
    setIsMenuOpen(prevState => !prevState);
  }
  return (
    <header className='bg-white shadow-md'>
        <div className='container mx-auto max-w-screen-2xl bg-amber-600 flex justify-between items-center px-4 py-6'>
          {/* Logo */}
          <div>
            <h1>Logo</h1>
          </div>

          {/* Desktop navigation */}
          <div className='hidden md:flex'>
            <NavItems />
          </div>

          {/* Cart */}
          <div className=''>
              <div className='hidden md:block cursor-pointer relative'>
              <FaBagShopping  className='text-xl'/>
              <sup className='absolute top-0 -right-3 text-white bg-red-600 w-5 h-5 rounded-full flex items-center justify-center text-xs'>0</sup>
              </div>
          </div>

          {/* Mobile toggle/Humbarger menu */}
          <div onClick={toggleMenu} className='md:hidden text-xl cursor-pointer hover:text-indigo-700 '>
            {
              isMenuOpen ? null : <FaBars />
            }
              
          </div>

          {/* Mobile menu / navigation */}
          <div className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-80 flex flex-col items-center justify-center space-y-8 text-white transition-transform duration-500 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden`}>
            <div className='absolute top-4 right-4 text-xl cursor-pointer' onClick={toggleMenu}>
              <FaTimes />
              </div>
            <NavItems toggleMenu={toggleMenu}/>
          </div>

        </div>
    </header>
  )
}

export default Header