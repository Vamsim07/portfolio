import { motion } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = ["Home", "About", "Skills", "Projects", "Work Experience", "Contact"];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full bg-white shadow-md fixed top-0 left-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex justify-between items-center h-16">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-black">Adora</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          {navLinks.map((link) => (
            <li key={link} className="hover:text-black transition-colors cursor-pointer">
              {link}
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-md flex flex-col items-center space-y-4 py-4"
        >
          {navLinks.map((link) => (
            <li
              key={link}
              className="text-gray-700 font-medium hover:text-black cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </li>
          ))}
        </motion.ul>
      )}
    </motion.nav>
  );
}
