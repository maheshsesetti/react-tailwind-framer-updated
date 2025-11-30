import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  return (
    <div className="md:hidden">
      <button onClick={() => setOpen(o => !o)} className="p-2 rounded bg-gray-100 dark:bg-gray-700">
        {open ? 'Close' : 'Menu'}
      </button>

      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={open ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <nav className="flex flex-col gap-2 mt-2">
          <Link to="/" className="px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">Home</Link>
          <Link to="/about" className="px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">About</Link>
          <Link to="/contact" className="px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">Contact</Link>
        </nav>
      </motion.div>
    </div>
  )
}
