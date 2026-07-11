import { useState } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { SummaryCard } from './components/dashboard/SummaryCard'
import { SubjectTable } from './components/dashboard/SubjectTable'
import { useLocalStorage } from './hooks/useLocalStorage'
import { calculateCGPA, calculateSGPA } from './lib/gradePoints'
import type { View, Semester } from './types/academic'

function App() {
  const [active, setActive] = useState<View>('dashboard')
  const [semesters] = useLocalStorage<Semester[]>('gradex-semesters', [])

  const currentSemester = semesters[semesters.length - 1]
  const currentSGPA = currentSemester ? calculateSGPA(currentSemester.subjects) : 0
  const cgpa = calculateCGPA(semesters)
  const totalCredits = semesters
    .flatMap((s) => s.subjects)
    .reduce((sum, s) => sum + s.credits, 0)

  return (
    <div className="flex h-screen bg-blueprint-bg text-blueprint-text">
      <Sidebar active={active} onNavigate={setActive} />
      <main className="flex-1 p-8 overflow-y-auto">
        {active === 'dashboard' ? (
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-sans">Dashboard</h2>
            <div className="flex gap-4">
              <SummaryCard label="Current CGPA" value={cgpa} />
              <SummaryCard label="Current SGPA" value={currentSGPA} />
              <SummaryCard label="Credits Earned" value={totalCredits} />
            </div>
          </div>
        ) : (
          <SubjectTable subjects={currentSemester?.subjects ?? []} />
        )}
      </main>
    </div>
  )
}

export default App