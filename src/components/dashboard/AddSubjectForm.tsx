import { useState } from 'react'
import type { Grade, Subject } from '../../types/academic'

interface AddSubjectFormProps {
  onAdd: (subject: Subject) => void
}

const GRADES: Grade[] = ['S', 'A+', 'A', 'B+', 'B', 'C', 'RA']

export function AddSubjectForm({ onAdd }: AddSubjectFormProps) {
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [credits, setCredits] = useState(3)
  const [grade, setGrade] = useState<Grade>('A')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!code || !name) return

    onAdd({
      id: crypto.randomUUID(),
      code,
      name,
      credits,
      grade,
    })

    setCode('')
    setName('')
    setCredits(3)
    setGrade('A')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 items-end mb-6 p-4 rounded-xl border border-blueprint-grid/20"
    >
      <div className="flex flex-col gap-1">
        <label className="text-xs text-blueprint-text/60 font-sans">Code</label>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="bg-transparent border border-blueprint-grid/30 rounded px-2 py-1 text-blueprint-text font-mono text-sm w-24"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-blueprint-text/60 font-sans">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-transparent border border-blueprint-grid/30 rounded px-2 py-1 text-blueprint-text font-sans text-sm w-48"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-blueprint-text/60 font-sans">Credits</label>
        <input
          type="number"
          min={1}
          max={6}
          value={credits}
          onChange={(e) => setCredits(Number(e.target.value))}
          className="bg-transparent border border-blueprint-grid/30 rounded px-2 py-1 text-blueprint-text font-mono text-sm w-16"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-blueprint-text/60 font-sans">Grade</label>
        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value as Grade)}
          className="bg-blueprint-bg border border-blueprint-grid/30 rounded px-2 py-1 text-blueprint-text font-mono text-sm"
        >
          {GRADES.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="bg-blueprint-accent/20 text-blueprint-accent px-4 py-1.5 rounded-lg font-sans text-sm hover:bg-blueprint-accent/30"
      >
        Add Subject
      </button>
    </form>
  )
}