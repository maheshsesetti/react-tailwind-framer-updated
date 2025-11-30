import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <div className="min-h-screen transition-colors duration-300">
      <Navbar />
      <main className="p-6 max-w-4xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
        </Routes>
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>
            Built with React, Tailwind CSS, React Router, Framer Motion & TypeScript.
          </p>
        </footer>
      </main>
    </div>
  )
}
