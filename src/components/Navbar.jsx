import React, { useState } from "react";
import "@fontsource/orbitron"; // default weight 400
import "@fontsource/orbitron/700.css"; // bold weight

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 w-full z-20 flex items-center justify-between px-6 h-26 shadow-sm" style={{ fontFamily: "Orbitron, sans-serif" }}>
      {/* Brand */}
      <div className="text-white font-bold text-2xl">CarBrand</div>

      {/* Hamburger button */}
      <div className="md:hidden">
        <button onClick={toggleMenu} className="text-white focus:outline-none">
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Desktop menu */}
      <ul className="hidden md:flex space-x-18 text-white font-medium text-lg">
        <li className="hover:text-gray-300 cursor-pointer">Home</li>
        <li className="hover:text-gray-300 cursor-pointer">About</li>
        <li className="hover:text-gray-300 cursor-pointer">T-Shirts</li>
        <li className="hover:text-gray-300 cursor-pointer">Upcoming</li>
        <li className="hover:text-gray-300 cursor-pointer">Contact</li>
      </ul>

      {/* Mobile menu */}
      {isOpen && (
        <ul className="absolute top-full left-0 w-full bg-black bg-opacity-50 text-white flex flex-col items-center space-y-4 py-4 md:hidden">
          <li className="hover:text-gray-300 cursor-pointer" onClick={toggleMenu}>Home</li>
          <li className="hover:text-gray-300 cursor-pointer" onClick={toggleMenu}>About</li>
          <li className="hover:text-gray-300 cursor-pointer" onClick={toggleMenu}>T-Shirts</li>
          <li className="hover:text-gray-300 cursor-pointer" onClick={toggleMenu}>Upcoming</li>
          <li className="hover:text-gray-300 cursor-pointer" onClick={toggleMenu}>Contact</li>
        </ul>
      )}
    </nav>
  );
}
