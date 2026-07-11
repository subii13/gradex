import type { View } from '../../../types/academic'

interface SidebarProps {
  active: View
  onNavigate: (view: View) => void
}

const NAV_ITEMS: { id: View; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'semester', label: 'Semester' },
]

export function Sidebar({ active, onNavigate }: SidebarProps) {
  return (
    <aside className="w-64 bg-blueprint-bg border-r border-blueprint-grid/20 p-6 flex flex-col gap-2">
      <h1 className="text-2xl font-mono text-blueprint-text mb-6">GradeX</h1>

      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`text-left px-4 py-2 rounded-lg font-sans transition-colors ${
            active === item.id
              ? 'bg-blueprint-accent/20 text-blueprint-accent'
              : 'text-blueprint-text hover:bg-blueprint-grid/10'
          }`}
        >
          {item.label}
        </button>
      ))}
    </aside>
  )
}