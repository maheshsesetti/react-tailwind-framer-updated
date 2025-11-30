import React from 'react'
import Card from '../components/Card'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()
  return (
    <div className="space-y-6">
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold">Welcome to the demo app</h1>
        <p className="text-gray-600 dark:text-gray-300">React + TypeScript + Tailwind + Framer Motion + Router</p>
      </motion.header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card
          title="Component-based"
          description="A simple example of a reusable Card component animated with Framer Motion."
        />
        <Card
          title="TypeScript + Tailwind"
          description="Typed components and utility-first styling for fast UI building."
        />
      </div>

      <div className="flex gap-4">
        <Button label="Go To About" onClick={() => navigate('/about')} className="bg-blue-600 text-white" />
        <Button label="Alert" onClick={() => alert('Hello from Button!')} className="bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  )
}
