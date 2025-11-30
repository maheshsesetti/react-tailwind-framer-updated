import React from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'

type FormData = {
  name: string
  email: string
  message: string
}

export default function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    // mock submit
    await new Promise(r => setTimeout(r, 700))
    alert('Message sent!\n' + JSON.stringify(data, null, 2))
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>

      {isSubmitSuccessful && <div className="p-3 bg-green-100 rounded">Thanks — we received your message.</div>}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4 max-w-xl">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input {...register('name', { required: 'Name is required' })} className="mt-1 w-full p-2 border rounded" />
          {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input {...register('email', { required: 'Email required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })} className="mt-1 w-full p-2 border rounded" />
          {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea {...register('message', { required: 'Message required' })} className="mt-1 w-full p-2 border rounded h-32" />
          {errors.message && <p className="text-sm text-red-600">{errors.message.message}</p>}
        </div>

        <div>
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-blue-600 text-white rounded">
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </form>
    </motion.div>
  )
}
