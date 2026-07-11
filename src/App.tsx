import { useState } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { SummaryCard } from './components/dashboard/SummaryCard'
import { SubjectTable } from './components/dashboard/SubjectTable'
import { AddSubjectForm } from './components/dashboard/AddSubjectForm'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { calculateCGPA, calculateSGPA } from './lib/gradePoints'
import type { View, Semester, Subject } from './types/academic'

function App() {
  const [active, setActive] = useState<View>('dashboard')
  const [semesters, setSemesters] = useLocalStorage<Semester[]>(
    'gradex-semesters',
    []
  )
  const { isDark, toggleTheme } = useTheme()

  const currentSemester = semesters[semesters.length - 1]
  const currentSGPA = currentSemester
    ? calculateSGPA(currentSemester.subjects)
    : 0
  const cgpa = calculateCGPA(semesters)
  const totalCredits = semesters
    .flatMap((s) => s.subjects)
    .reduce((sum, s) => sum + s.credits, 0)

  function handleAddSubject(subject: Subject) {
    if (semesters.length === 0) {
      setSemesters([
        { id: crypto.randomUUID(), number: 1, subjects: [subject] },
      ])
      return
    }
    const otherSemesters = semesters.slice(0, -1)
    const lastSemester = semesters[semesters.length - 1]
    const updatedLastSemester = {
      ...lastSemester,
      subjects: [...lastSemester.subjects, subject],
    }
    setSemesters([...otherSemesters, updatedLastSemester])
  }

  function handleDeleteSubject(subjectId: string) {
    const updatedSemesters = semesters.map((semester) => ({
      ...semester,
      subjects: semester.subjects.filter((s) => s.id !== subjectId),
    }))
    setSemesters(updatedSemesters)
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="flex h-screen bg-paper-bg dark:bg-blueprint-bg text-paper-text dark:text-blueprint-text">
        <Sidebar
          active={active}
          onNavigate={setActive}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />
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
            <div className="flex flex-col gap-4">
              <AddSubjectForm onAdd={handleAddSubject} />
              <SubjectTable
                subjects={currentSemester?.subjects ?? []}
                onDelete={handleDeleteSubject}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App