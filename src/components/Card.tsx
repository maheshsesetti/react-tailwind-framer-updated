import React from 'react'
import { motion } from 'framer-motion'

type Props = {
  title: string
  description: string
}

export default function Card({ title, description }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="p-6 rounded-2xl shadow-md dark:shadow-none bg-white dark:bg-gray-800 border dark:border-gray-700"
    >
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </motion.div>
  )
}
