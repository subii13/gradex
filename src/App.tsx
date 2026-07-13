import { useState } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { SummaryCard } from './components/dashboard/SummaryCard'
import { SubjectTable } from './components/dashboard/SubjectTable'
import { AddSubjectForm } from './components/dashboard/AddSubjectForm'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { calculateCGPA, calculateSGPA } from './lib/gradePoints'
import type { View, Semester, Subject } from './types/academic'
import { CGPATrendChart } from './components/dashboard/CGPATrendChart'
import { GradeDistributionChart } from './components/dashboard/GradeDistributionChart'
import { WhatIfCalculator } from './components/dashboard/WhatIfCalculator'
function App() {
  const [active, setActive] = useState<View>('dashboard')
  const [semesters, setSemesters] = useLocalStorage<Semester[]>(
    'gradex-semesters',
    []
  )
  const [selectedSemesterId, setSelectedSemesterId] = useState<string | null>(
    null
  )
  const { isDark, toggleTheme } = useTheme()

  const viewingSemester = selectedSemesterId
    ? semesters.find((s) => s.id === selectedSemesterId)
    : semesters[semesters.length - 1]

  const latestSemester = semesters[semesters.length - 1]
  const currentSGPA = latestSemester
    ? calculateSGPA(latestSemester.subjects)
    : 0
  const cgpa = calculateCGPA(semesters)
  const totalCredits = semesters
    .flatMap((s) => s.subjects)
    .reduce((sum, s) => sum + s.credits, 0)

  function handleAddSubject(subject: Subject) {
    if (!viewingSemester) return

    const updatedSemesters = semesters.map((semester) =>
      semester.id === viewingSemester.id
        ? { ...semester, subjects: [...semester.subjects, subject] }
        : semester
    )
    setSemesters(updatedSemesters)
  }

  function handleDeleteSubject(subjectId: string) {
    const updatedSemesters = semesters.map((semester) => ({
      ...semester,
      subjects: semester.subjects.filter((s) => s.id !== subjectId),
    }))
    setSemesters(updatedSemesters)
  }

  function handleNewSemester() {
    if (semesters.length >= 8) return

    const nextNumber = semesters.length + 1
    const newSemester = {
      id: crypto.randomUUID(),
      number: nextNumber,
      subjects: [],
    }
    setSemesters([...semesters, newSemester])
    setSelectedSemesterId(newSemester.id)
  }

  function handleDeleteSemester(semesterId: string) {
    const updatedSemesters = semesters
      .filter((s) => s.id !== semesterId)
      .map((s, index) => ({ ...s, number: index + 1 }))

    setSemesters(updatedSemesters)

    if (selectedSemesterId === semesterId) {
      setSelectedSemesterId(null)
    }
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
              <CGPATrendChart semesters={semesters} />
              <GradeDistributionChart semesters={semesters} />
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <div className="flex gap-2 flex-wrap">
                  {semesters.map((sem) => (
                    <div key={sem.id} className="flex items-center gap-1">
                      <button
                        onClick={() => setSelectedSemesterId(sem.id)}
                        className={`px-3 py-1 rounded-lg font-mono text-sm ${
                          viewingSemester?.id === sem.id
                            ? 'bg-paper-accent/20 dark:bg-blueprint-accent/20 text-paper-accent dark:text-blueprint-accent'
                            : 'text-paper-text/60 dark:text-blueprint-text/60 hover:bg-paper-grid/10 dark:hover:bg-blueprint-grid/10'
                        }`}
                      >
                        Sem {sem.number}
                      </button>
                      <button
                        onClick={() => handleDeleteSemester(sem.id)}
                        className="text-red-400/50 hover:text-red-400 text-xs px-1"
                        title={`Delete Semester ${sem.number}`}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  onClick={handleNewSemester}
                  disabled={semesters.length >= 8}
                  className="bg-paper-accent/20 dark:bg-blueprint-accent/20 text-paper-accent dark:text-blueprint-accent px-4 py-1.5 rounded-lg font-sans text-sm hover:bg-paper-accent/30 dark:hover:bg-blueprint-accent/30 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  + New Semester
                </button>
              </div>
              <AddSubjectForm onAdd={handleAddSubject} />
              <SubjectTable
                subjects={viewingSemester?.subjects ?? []}
                onDelete={handleDeleteSubject}
              />
                <AddSubjectForm onAdd={handleAddSubject} />
<SubjectTable
  subjects={viewingSemester?.subjects ?? []}
  onDelete={handleDeleteSubject}
/>
<WhatIfCalculator semesters={semesters} viewingSemester={viewingSemester} />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App