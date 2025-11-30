import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <h2 className="text-2xl font-semibold">About this project</h2>
      <p className="text-gray-600 dark:text-gray-300">
        This starter demonstrates a component-based architecture using React + TypeScript,
        styled with Tailwind CSS, with page transitions and micro-animations using Framer Motion.
      </p>
    </motion.div>
  )
}
