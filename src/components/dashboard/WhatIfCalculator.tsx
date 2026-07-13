import { useState } from 'react'
import type { Grade, Semester } from '../../types/academic'
import { calculateSGPA, calculateCGPA } from '../../lib/gradePoints'

interface WhatIfCalculatorProps {
  semesters: Semester[]
  viewingSemester: Semester | undefined
}

const GRADES: Grade[] = ['S', 'A+', 'A', 'B+', 'B', 'C', 'RA']

export function WhatIfCalculator({ semesters, viewingSemester }: WhatIfCalculatorProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState('')
  const [whatIfGrade, setWhatIfGrade] = useState<Grade>('S')

  if (!viewingSemester || viewingSemester.subjects.length === 0) {
    return (
      <div className="rounded-xl border border-paper-grid/20 dark:border-blueprint-grid/20 p-4">
        <h2 className="text-lg font-semibold font-sans text-paper-text dark:text-blueprint-text mb-2">
          What-If Calculator
        </h2>
        <p className="text-paper-text/60 dark:text-blueprint-text/60 font-sans text-sm">
          Add subjects to this semester to try what-if scenarios.
        </p>
      </div>
    )
  }

  // Build a hypothetical version of this semester with the selected subject's grade swapped
  const hypotheticalSubjects = viewingSemester.subjects.map((subject) =>
    subject.id === selectedSubjectId ? { ...subject, grade: whatIfGrade } : subject
  )

  const originalSGPA = calculateSGPA(viewingSemester.subjects)
  const newSGPA = calculateSGPA(hypotheticalSubjects)

  const hypotheticalSemesters = semesters.map((sem) =>
    sem.id === viewingSemester.id ? { ...sem, subjects: hypotheticalSubjects } : sem
  )
  const originalCGPA = calculateCGPA(semesters)
  const newCGPA = calculateCGPA(hypotheticalSemesters)

  const sgpaChange = newSGPA - originalSGPA
  const cgpaChange = newCGPA - originalCGPA

  return (
    <div className="rounded-xl border border-paper-grid/20 dark:border-blueprint-grid/20 p-4">
      <h2 className="text-lg font-semibold font-sans text-paper-text dark:text-blueprint-text mb-4">
        What-If Calculator
      </h2>
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-paper-text/60 dark:text-blueprint-text/60 font-sans">
            If I change
          </label>
          <select
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="bg-paper-bg dark:bg-blueprint-bg border border-paper-grid/30 dark:border-blueprint-grid/30 rounded px-2 py-1 text-paper-text dark:text-blueprint-text font-mono text-sm"
          >
            <option value="">Select subject...</option>
            {viewingSemester.subjects.map((s) => (
              <option key={s.id} value={s.id}>{s.code} — {s.name}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-paper-text/60 dark:text-blueprint-text/60 font-sans">
            grade to
          </label>
          <select
            value={whatIfGrade}
            onChange={(e) => setWhatIfGrade(e.target.value as Grade)}
            className="bg-paper-bg dark:bg-blueprint-bg border border-paper-grid/30 dark:border-blueprint-grid/30 rounded px-2 py-1 text-paper-text dark:text-blueprint-text font-mono text-sm"
          >
            {GRADES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>

        {selectedSubjectId && (
          <div className="flex gap-6 font-mono text-sm">
            <div>
              <span className="text-paper-text/60 dark:text-blueprint-text/60">SGPA </span>
              <span className="text-paper-accent dark:text-blueprint-accent">{newSGPA}</span>
              <span className={sgpaChange >= 0 ? 'text-green-400' : 'text-red-400'}>
                {' '}({sgpaChange >= 0 ? '+' : ''}{sgpaChange.toFixed(2)})
              </span>
            </div>
            <div>
              <span className="text-paper-text/60 dark:text-blueprint-text/60">CGPA </span>
              <span className="text-paper-accent dark:text-blueprint-accent">{newCGPA}</span>
              <span className={cgpaChange >= 0 ? 'text-green-400' : 'text-red-400'}>
                {' '}({cgpaChange >= 0 ? '+' : ''}{cgpaChange.toFixed(2)})
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}