'use client'

import { useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useStore } from '@/lib/store'

export default function ThemeToggle() {
  const { darkMode, toggleDarkMode } = useStore()

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <button
      onClick={toggleDarkMode}
      className="w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark flex items-center justify-center hover:bg-accent hover:text-white transition-all"
      aria-label="Toggle theme"
    >
      {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  )
}