import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import MobileNav from './MobileNav'

export default function Navbar() {
  const location = useLocation()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <nav className="bg-white dark:bg-gray-900 border-b dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">
          MyApp
        </Link>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/"
            className={`px-3 py-1 rounded ${location.pathname === '/' ? 'bg-gray-200 dark:bg-gray-800' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`px-3 py-1 rounded ${location.pathname === '/about' ? 'bg-gray-200 dark:bg-gray-800' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={`px-3 py-1 rounded ${location.pathname === '/contact' ? 'bg-gray-200 dark:bg-gray-800' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
          >
            Contact
          </Link>

          {mounted && <ThemeToggle />}
        </div>

        <div className="md:hidden flex items-center gap-2">
          {mounted && <ThemeToggle />}
          <MobileNav />
        </div>
      </div>
    </nav>
  )
}
