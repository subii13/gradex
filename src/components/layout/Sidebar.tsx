import { motion } from 'framer-motion'
import type { View } from '../../types/academic'

interface SidebarProps {
  active: View
  onNavigate: (view: View) => void
  isDark: boolean
  onToggleTheme: () => void
}

const NAV_ITEMS: { id: View; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'semester', label: 'Semester' },
]

export function Sidebar({ active, onNavigate, isDark, onToggleTheme }: SidebarProps) {
  return (
    <aside className="w-64 bg-paper-bg dark:bg-blueprint-bg border-r border-paper-grid/20 dark:border-blueprint-grid/20 p-6 flex flex-col gap-2">
      <h1 className="text-2xl font-mono text-paper-text dark:text-blueprint-text mb-6">
        GradeX
      </h1>

      {NAV_ITEMS.map((item) => (
        <motion.button
          key={item.id}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate(item.id)}
          className={`text-left px-4 py-2 rounded-lg font-sans transition-colors ${
            active === item.id
              ? 'bg-paper-accent/20 dark:bg-blueprint-accent/20 text-paper-accent dark:text-blueprint-accent'
              : 'text-paper-text dark:text-blueprint-text hover:bg-paper-grid/10 dark:hover:bg-blueprint-grid/10'
          }`}
        >
          {item.label}
        </motion.button>
      ))}

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onToggleTheme}
        className="mt-auto text-left px-4 py-2 rounded-lg font-sans text-sm text-paper-text/60 dark:text-blueprint-text/60 hover:bg-paper-grid/10 dark:hover:bg-blueprint-grid/10"
      >
        {isDark ? '☀ Light mode' : '🌙 Dark mode'}
      </motion.button>
    </aside>
  )
}