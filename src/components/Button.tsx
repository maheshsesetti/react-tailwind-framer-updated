import React from 'react'

type Props = {
  label: string
  onClick?: () => void
  className?: string
}

export default function Button({ label, onClick, className = '' }: Props) {
  return (
    <button
      onClick={onClick}
      className={'px-4 py-2 rounded-lg transition transform hover:-translate-y-0.5 ' + className}
    >
      {label}
    </button>
  )
}
