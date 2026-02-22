import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
   <>
     <nav className="fixed top-0 left-0 w-full bg-black shadow-lg z-50">
        <ul className="flex items-center justify-center space-x-6 font-bold text-white mb-8 mt-5">
          <li><Link to="/" className="hover:bg-blue-700 text-white hover:text-white px-6 py-2 rounded transition">Home</Link></li>
          <li><Link to="/about" className="hover:bg-blue-700 text-white hover:text-white px-6 py-2 rounded transition">About Me</Link></li>
          <li><Link to="/contact" className="hover:bg-blue-700 text-white hover:text-white px-6 py-2 rounded transition">Contact Me</Link></li>
          </ul>
          </nav>
   </>
  )
}

export default Navbar
